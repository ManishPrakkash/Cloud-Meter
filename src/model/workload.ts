import { z } from 'zod';
import { QuantitySchema } from './quantity.js';

export const WORKLOAD_SCHEMA = 'cm.workload';
export const WORKLOAD_VERSION = 2;

export const TRAFFIC_SHAPES = ['steady', 'business-hours', 'spiky'] as const;
export type TrafficShape = (typeof TRAFFIC_SHAPES)[number];

export const TIERS = ['development', 'production', 'high-availability', 'mission-critical'] as const;
export type Tier = (typeof TIERS)[number];

const Q = QuantitySchema.optional();

/**
 * What a developer knows (layer 1). Every field is optional: the estimator fills gaps with
 * defaults or code-inferred values, tagged with their source, instead of forcing an answer.
 */
export const WorkloadInputsSchema = z.object({
  mau: Q,
  dau: Q,
  /** DAU / MAU ratio, used when DAU is not given. */
  stickiness: Q,
  requestsPerUserPerDay: Q,
  /** Hours per day the traffic is spread over (business-hours shape). */
  activeHoursPerDay: Q,
  /** Share of a day's requests that arrive in the busiest hour. */
  peakHourShare: Q,
  /** Short-burst multiplier over the peak-hour rate. */
  burstFactor: Q,
  avgLatencyMs: Q,
  avgResponseKB: Q,
  /** Share of response bytes served by a CDN instead of the origin. */
  cdnOffloadShare: Q,
  readShare: Q,
  queriesPerRequest: Q,
  dbSizeGB: Q,
  dbGrowthGBPerMonth: Q,
  uploadsPerMonth: Q,
  avgUploadMB: Q,
  jobsPerMinute: Q,
  avgJobSeconds: Q,
});

/** Values derived from the inputs (layer 2). Formulas arrive with the traffic model. */
export const WorkloadDerivedSchema = z.record(z.string(), QuantitySchema);

export const WorkloadModelV2Schema = z.object({
  region: z.string().min(1),
  tier: z.enum(TIERS),
  trafficShape: z.enum(TRAFFIC_SHAPES),
  inputs: WorkloadInputsSchema,
  derived: WorkloadDerivedSchema.default({}),
});

export type WorkloadInputs = z.infer<typeof WorkloadInputsSchema>;
export type WorkloadModelV2 = z.infer<typeof WorkloadModelV2Schema>;

/** A recorded assumption: a value the user did not provide, with the reasoning behind the default. */
export const AssumptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  /** Name of the workload input this assumption fills. */
  subject: z.string().min(1),
  quantity: QuantitySchema,
});
export type Assumption = z.infer<typeof AssumptionSchema>;
