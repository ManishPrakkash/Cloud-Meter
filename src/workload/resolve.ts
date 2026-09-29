import { UsageError } from '../errors.js';
import type { ArchitectureModel } from '../model/architecture.js';
import type { Confidence } from '../model/confidence.js';
import { QuantityError, type Quantity, isExact } from '../model/quantity.js';
import {
  type Assumption, type Tier, type TrafficShape, type WorkloadModelV2, WorkloadModelV2Schema,
} from '../model/workload.js';
import { type Applicability, workloadConfidence } from './confidence.js';
import { type InputKey, defaultFor } from './defaults.js';
import { formatGB, formatHumanNumber } from './numbers.js';
import { deriveTraffic } from './traffic.js';
import { type Issue, assertNoErrors, validateDerived, validateInputs } from './validate.js';

export type PartialInputs = Partial<Record<InputKey, Quantity>>;

export interface ResolveOptions {
  shape: TrafficShape;
  tier: Tier;
  region: string;
  /** Values the user provided (source "user"). Highest priority. */
  user?: PartialInputs;
  /** Values inferred from the code (source "inferred"). Used when the user gave nothing. */
  inferred?: PartialInputs;
  architecture?: ArchitectureModel;
  /** Corrections to what the scan implied (e.g. the user says there is a database the scan did not find). */
  applicability?: Partial<Applicability>;
  /** Downgrade "implausibly large" errors to warnings. */
  allowExtreme?: boolean;
}

export interface ResolvedWorkload {
  model: WorkloadModelV2;
  /** One entry per value that had to be defaulted, with the reasoning. */
  assumptions: Assumption[];
  /** Warnings only: errors abort resolution. */
  issues: Issue[];
  confidence: Confidence;
  applicability: Applicability;
  /** One-line "what do these inputs mean" summary, always shown so unit mistakes are visible. */
  sanity: string;
}

export function applicabilityOf(architecture: ArchitectureModel | undefined, shape: TrafficShape): Applicability {
  const nodes = architecture?.nodes ?? [];
  return {
    database: nodes.some((n) => n.type === 'database'),
    uploads: nodes.some((n) => n.type === 'object-store' || n.attrs.uploads === true),
    worker: nodes.some((n) => n.type === 'worker' || n.type === 'scheduler'),
    businessHours: shape === 'business-hours',
  };
}

function neededKeys(inputs: PartialInputs, a: Applicability): InputKey[] {
  const keys: InputKey[] = ['mau'];
  if (inputs.dau === undefined) keys.push('stickiness');
  keys.push('requestsPerUserPerDay', 'activeHoursPerDay', 'peakHourShare', 'burstFactor', 'avgLatencyMs', 'avgResponseKB', 'cdnOffloadShare');
  if (a.database) keys.push('readShare', 'queriesPerRequest', 'dbSizeGB', 'dbGrowthGBPerMonth');
  if (a.uploads) keys.push('uploadsPerMonth', 'avgUploadMB');
  if (a.worker) keys.push('jobsPerMinute', 'avgJobSeconds');
  return keys;
}

const fmt = (q: Quantity, digits = 0): string => {
  const one = (n: number) => (digits > 0 ? Number(n.toFixed(digits)).toString() : formatHumanNumber(n));
  return isExact(q) ? one(q.expected) : `${one(q.expected)} (${one(q.low)}-${one(q.high)})`;
};

/**
 * Builds the complete workload model: user values first, then code-inferred values, then documented
 * defaults for everything else (each recorded as an assumption). Impossible or inconsistent
 * combinations are rejected here with all problems listed at once.
 */
export function resolveWorkload(options: ResolveOptions): ResolvedWorkload {
  const applicability: Applicability = { ...applicabilityOf(options.architecture, options.shape), ...options.applicability };
  const inputs: PartialInputs = { ...options.inferred, ...options.user };
  const assumptions: Assumption[] = [];

  for (const key of neededKeys(inputs, applicability)) {
    if (inputs[key] !== undefined) continue;
    const fallback = defaultFor(key, { shape: options.shape, mau: inputs.mau });
    if (!fallback) continue;
    const id = `asm_${key}`;
    const quantity: Quantity = { ...fallback.quantity, assumption: id };
    inputs[key] = quantity;
    assumptions.push({ id, subject: key, text: fallback.text, quantity });
  }

  const issues: Issue[] = validateInputs(inputs, { allowExtreme: options.allowExtreme });
  assertNoErrors(issues);

  let derived: Record<string, Quantity>;
  try {
    derived = deriveTraffic({
      mau: inputs.mau!,
      dau: inputs.dau,
      stickiness: inputs.stickiness ?? inputs.dau!, // unused when dau is given
      requestsPerUserPerDay: inputs.requestsPerUserPerDay!,
      activeHoursPerDay: inputs.activeHoursPerDay!,
      peakHourShare: inputs.peakHourShare!,
      burstFactor: inputs.burstFactor!,
      avgLatencyMs: inputs.avgLatencyMs!,
      avgResponseKB: inputs.avgResponseKB!,
      cdnOffloadShare: inputs.cdnOffloadShare!,
      queriesPerRequest: inputs.queriesPerRequest,
    });
  } catch (error) {
    if (error instanceof QuantityError) {
      throw new UsageError(`The workload inputs cannot be combined: ${error.message}`, 'Check the units and ranges of the values you provided.');
    }
    throw error;
  }

  issues.push(...validateDerived(derived, { allowExtreme: options.allowExtreme }));
  assertNoErrors(issues);

  const model = WorkloadModelV2Schema.parse({
    region: options.region,
    tier: options.tier,
    trafficShape: options.shape,
    inputs,
    derived,
  });

  const sanity =
    `${fmt(inputs.mau!)} MAU x ${fmt(inputs.requestsPerUserPerDay!)} requests/user/day => ` +
    `avg ${fmt(derived.avgRps)} rps, peak ${fmt(derived.peakRps)} rps (bursts to ${fmt(derived.burstRps)}), ` +
    `about ${formatGB(derived.egressGBPerMonth.expected)}/month out of the origin`;

  return {
    model,
    assumptions,
    issues: issues.filter((i) => i.level === 'warning'),
    confidence: workloadConfidence(inputs, applicability),
    applicability,
    sanity,
  };
}
