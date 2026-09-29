import fs from 'node:fs/promises';
import { z } from 'zod';
import { KNOWN_REGIONS } from '../core/validate.js';
import { UsageError } from '../errors.js';
import { type Quantity, QuantityError, exact, range } from '../model/quantity.js';
import { TIERS, TRAFFIC_SHAPES, type Tier, type TrafficShape, WorkloadInputsSchema } from '../model/workload.js';
import { formatIssues } from '../persist/store.js';
import { type InputKey, UNITS } from './defaults.js';

const MAX_FILE_BYTES = 256 * 1024;

const Scalar = z.number().finite();
const Triple = z.object({ low: z.number().finite(), expected: z.number().finite(), high: z.number().finite() }).strict();
const Value = z.union([Scalar, Triple]);

const INPUT_KEYS = Object.keys(WorkloadInputsSchema.shape) as InputKey[];

const FileSchema = z
  .object({
    region: z.string().optional(),
    tier: z.enum(TIERS).optional(),
    shape: z.enum(TRAFFIC_SHAPES).optional(),
    inputs: z.object(Object.fromEntries(INPUT_KEYS.map((k) => [k, Value.optional()]))).strict().default({}),
  })
  .strict();

export interface WorkloadFile {
  region?: string;
  tier?: Tier;
  shape?: TrafficShape;
  inputs: Partial<Record<InputKey, Quantity>>;
}

/**
 * Expert mode: a JSON file holding the workload.
 *
 *   { "region": "eu-central-1", "tier": "production", "shape": "business-hours",
 *     "inputs": { "mau": 700000, "requestsPerUserPerDay": { "low": 20, "expected": 50, "high": 80 } } }
 *
 * Every input is a number or a low/expected/high range. Unknown keys are rejected (a typo must never
 * silently fall back to a default).
 */
export async function loadWorkloadFile(file: string): Promise<WorkloadFile> {
  let raw: string;
  try {
    const stat = await fs.stat(file);
    if (!stat.isFile()) throw new UsageError(`Workload file is not a file: ${file}`);
    if (stat.size > MAX_FILE_BYTES) throw new UsageError(`Workload file is too large (${stat.size} bytes; limit ${MAX_FILE_BYTES}).`);
    raw = await fs.readFile(file, 'utf-8');
  } catch (error) {
    if (error instanceof UsageError) throw error;
    throw new UsageError(`Cannot read workload file: ${file}`, (error as Error).message);
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (error) {
    throw new UsageError(`Workload file is not valid JSON: ${file}`, (error as Error).message);
  }

  const parsed = FileSchema.safeParse(json);
  if (!parsed.success) {
    throw new UsageError(`Invalid workload file ${file}: ${formatIssues(parsed.error)}`, `Allowed inputs: ${INPUT_KEYS.join(', ')}`);
  }

  const { region, tier, shape } = parsed.data;
  if (region !== undefined && !KNOWN_REGIONS.has(region.toLowerCase())) {
    throw new UsageError(`Invalid workload file ${file}: unknown AWS region "${region}".`);
  }

  const inputs: Partial<Record<InputKey, Quantity>> = {};
  for (const [key, value] of Object.entries(parsed.data.inputs) as Array<[InputKey, number | z.infer<typeof Triple> | undefined]>) {
    if (value === undefined) continue;
    try {
      inputs[key] = typeof value === 'number'
        ? exact(value, UNITS[key], 'user')
        : range(value.low, value.expected, value.high, UNITS[key], 'user');
    } catch (error) {
      if (error instanceof QuantityError) throw new UsageError(`Invalid workload file ${file}: "${key}": ${error.message}`);
      throw error;
    }
  }

  return { region: region?.toLowerCase(), tier, shape, inputs };
}
