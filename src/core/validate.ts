import fs from 'node:fs';
import path from 'node:path';
import { UsageError } from '../errors.js';
import { AWS_PRICING_CATALOG } from '../pricing/catalog.js';
import { TIERS, TRAFFIC_SHAPES, type Tier, type TrafficShape } from '../model/workload.js';
import type { ExplicitResourceSpec, SizingApproach, TopologyResult } from '../types.js';
import { parseHumanNumber } from '../workload/numbers.js';

export const FRAMEWORKS: readonly TopologyResult['framework'][] = ['express', 'nextjs', 'nestjs', 'fastify', 'koa', 'hono', 'unknown'];
export const ORMS: readonly TopologyResult['orm'][] = ['prisma', 'drizzle', 'kysely', 'typeorm', 'sequelize', 'mongoose', 'none'];
export const DATABASES: readonly TopologyResult['database'][] = ['postgres', 'mysql', 'mongodb', 'sqlite', 'unknown'];
export const PATTERNS = ['steady', 'spikey'] as const;
export const SIZING_APPROACHES: readonly SizingApproach[] = ['traffic-based', 'resource-based'];

/** Commercial AWS regions accepted as deployment targets. */
export const KNOWN_REGIONS: ReadonlySet<string> = new Set([
  'us-east-1', 'us-east-2', 'us-west-1', 'us-west-2',
  'ca-central-1', 'ca-west-1', 'sa-east-1', 'mx-central-1',
  'eu-west-1', 'eu-west-2', 'eu-west-3', 'eu-central-1', 'eu-central-2',
  'eu-north-1', 'eu-south-1', 'eu-south-2',
  'ap-south-1', 'ap-south-2', 'ap-southeast-1', 'ap-southeast-2', 'ap-southeast-3',
  'ap-southeast-4', 'ap-southeast-5', 'ap-northeast-1', 'ap-northeast-2', 'ap-northeast-3', 'ap-east-1',
  'me-south-1', 'me-central-1', 'il-central-1', 'af-south-1',
]);

export const MAX_MAU = 1_000_000_000;

function oneOf<T extends string>(flag: string, value: string, allowed: readonly T[]): T {
  const normalized = value.trim().toLowerCase();
  if (!(allowed as readonly string[]).includes(normalized)) {
    throw new UsageError(
      `Invalid value for ${flag}: "${value}".`,
      `Allowed values: ${allowed.join(', ')}`
    );
  }
  return normalized as T;
}

export function parseMau(raw: number | string | undefined, flag = '--mau'): number {
  if (raw === undefined || raw === '') {
    throw new UsageError(`${flag} is required.`, 'Provide a positive whole number, e.g. --mau 50000 or --mau 50k');
  }

  const value = typeof raw === 'number' ? raw : parseHumanNumber(raw);
  if (value === undefined) {
    throw new UsageError(`Invalid value for ${flag}: "${raw}".`, 'Provide a positive whole number, e.g. --mau 50000 or --mau 50k');
  }
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 1) {
    throw new UsageError(`Invalid value for ${flag}: "${raw}".`, 'Monthly active users must be a whole number of at least 1.');
  }
  if (value > MAX_MAU) {
    throw new UsageError(
      `${flag} ${value.toLocaleString('en-US')} exceeds the supported maximum of ${MAX_MAU.toLocaleString('en-US')}.`,
      'Extreme scale needs a detailed capacity model; this estimator does not cover it.'
    );
  }
  return value;
}

/** Requests per active user per day: a positive number (fractions allowed, e.g. 0.5 for occasional users). */
export function parseRequestsPerUser(raw: number | string, flag = '--requests-per-user'): number {
  const value = typeof raw === 'number' ? raw : parseHumanNumber(raw);
  if (value === undefined || !Number.isFinite(value) || value <= 0) {
    throw new UsageError(`Invalid value for ${flag}: "${raw}".`, 'Provide a positive number, e.g. --requests-per-user 50');
  }
  return value;
}

export function parseShape(raw: string): TrafficShape {
  return oneOf('--shape', raw, TRAFFIC_SHAPES);
}

export function parseTier(raw: string): Tier {
  return oneOf('--tier', raw, TIERS);
}

export function parsePattern(raw: string | undefined): 'steady' | 'spikey' {
  if (raw === undefined) return 'steady';
  return oneOf('--pattern', raw, PATTERNS);
}

export function parseRegion(raw: string | undefined): string {
  const region = (raw ?? 'us-east-1').trim().toLowerCase();
  if (!KNOWN_REGIONS.has(region)) {
    throw new UsageError(
      `Unknown AWS region: "${raw}".`,
      'Use a valid AWS region id such as us-east-1 or eu-central-1.'
    );
  }
  return region;
}

export function parseSizing(raw: string | undefined): SizingApproach {
  if (raw === undefined) return 'traffic-based';
  return oneOf('--sizing', raw, SIZING_APPROACHES);
}

export function parseProvider(raw: string | undefined): 'aws' {
  if (raw === undefined) return 'aws';
  const provider = oneOf('--provider', raw, ['aws', 'gcp', 'azure'] as const);
  if (provider !== 'aws') {
    throw new UsageError(
      `Provider "${provider}" is not supported yet.`,
      'Only AWS estimation is implemented. Omit --provider or use --provider aws.'
    );
  }
  return provider;
}

export function parseFramework(raw: string): TopologyResult['framework'] {
  return oneOf('--framework', raw, FRAMEWORKS);
}

export function parseOrm(raw: string): TopologyResult['orm'] {
  return oneOf('--orm', raw, ORMS);
}

export function parseDatabase(raw: string): TopologyResult['database'] {
  return oneOf('--database', raw, DATABASES);
}

export function knownSkus(type: ExplicitResourceSpec['type']): string[] {
  const catalog = AWS_PRICING_CATALOG['us-east-1'];
  return Object.values(catalog).filter((p) => p.serviceType === type).map((p) => p.sku);
}

export function parseSku(flag: string, raw: string, type: ExplicitResourceSpec['type']): string {
  const sku = raw.trim().toLowerCase();
  const valid = knownSkus(type);
  if (!valid.includes(sku)) {
    throw new UsageError(`Unknown ${type} SKU for ${flag}: "${raw}".`, `Allowed values: ${valid.join(', ')}`);
  }
  return sku;
}

export function parseHeadroom(raw: string | undefined, fallback = 20): number {
  if (raw === undefined) return fallback;
  const text = raw.trim();
  if (!/^\d+(\.\d+)?$/.test(text)) {
    throw new UsageError(`Invalid --headroom value: "${raw}".`, 'Provide a number between 0 and 500, e.g. --headroom 20');
  }
  const value = Number(text);
  if (value > 500) {
    throw new UsageError(`--headroom ${value} is out of range.`, 'Provide a number between 0 and 500.');
  }
  return value;
}

/** Resolves and verifies that the analysis target is an existing directory. */
export function resolveProjectDir(targetPath: string): string {
  const absolute = path.resolve(process.cwd(), targetPath);
  let stat: fs.Stats;
  try {
    stat = fs.statSync(absolute);
  } catch {
    throw new UsageError(`Path does not exist: ${absolute}`, 'Pass the root folder of your backend project.');
  }
  if (!stat.isDirectory()) {
    throw new UsageError(`Path is not a directory: ${absolute}`, 'Pass the root folder of your backend project.');
  }
  return absolute;
}
