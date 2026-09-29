import { z } from 'zod';
import { ConfidenceSchema } from './confidence.js';
import { QuantitySchema, type Quantity, add } from './quantity.js';

export const ESTIMATE_SCHEMA = 'cm.estimate';
export const ESTIMATE_VERSION = 2;

/** One priced dimension of one resource, e.g. "Fargate vCPU-hours" or "ALB LCU-hours". */
export const CostLineSchema = z.object({
  resourceId: z.string().min(1),
  dimension: z.string().min(1),
  /** How much of the dimension is consumed per month. */
  usage: QuantitySchema,
  unitPriceUSD: z.number().min(0),
  usd: QuantitySchema,
  /** Identifies the exact price-list entry used, so the number can be audited. */
  priceRef: z.string().optional(),
  /** Identifies the formula used, so the derivation can be audited. */
  formulaId: z.string().min(1),
});

export const PricingInfoSchema = z.object({
  source: z.string().min(1),
  snapshotId: z.string().min(1),
  publicationDate: z.string().optional(),
  fetchedAt: z.string().optional(),
  region: z.string().min(1),
  currency: z.literal('USD'),
  stale: z.boolean().default(false),
});

export const EstimateSchema = z.object({
  scenario: z.string().min(1),
  lines: z.array(CostLineSchema),
  total: QuantitySchema,
  pricing: PricingInfoSchema,
  confidence: z.object({
    architecture: ConfidenceSchema,
    workload: ConfidenceSchema,
    mapping: ConfidenceSchema,
    pricing: ConfidenceSchema,
    overall: ConfidenceSchema,
  }),
});

export type CostLine = z.infer<typeof CostLineSchema>;
export type PricingInfo = z.infer<typeof PricingInfoSchema>;
export type Estimate = z.infer<typeof EstimateSchema>;

/** Total of all cost lines. Uncertainty adds up: the total's low/high are sums of the lines' low/high. */
export function totalOf(lines: CostLine[]): Quantity {
  const usd = lines.map((l) => l.usd);
  if (usd.length === 0) return { low: 0, expected: 0, high: 0, unit: 'USD/month', source: 'measured' };
  return usd.slice(1).reduce((acc, q) => add(acc, q), usd[0]);
}
