import { z } from 'zod';
import { ConfidenceSchema } from '../model/confidence.js';
import { AssumptionSchema, WorkloadModelV2Schema } from '../model/workload.js';
import type { ArtifactDef } from '../persist/store.js';

/** What `estimate` saves next to the legacy workload.json: the full V2 workload with its assumptions. */
export const ResolvedWorkloadFileSchema = z.object({
  model: WorkloadModelV2Schema,
  assumptions: z.array(AssumptionSchema),
  /** Version of the default-assumption table used, so old estimates stay explainable. */
  assumptionsVersion: z.number().int().min(1),
  confidence: ConfidenceSchema,
  sanity: z.string(),
});

export type ResolvedWorkloadFile = z.infer<typeof ResolvedWorkloadFileSchema>;

export const WORKLOAD_V2_DEF: ArtifactDef<ResolvedWorkloadFile> = {
  name: 'cm.workload',
  version: 2,
  kind: 'artifact',
  schema: ResolvedWorkloadFileSchema,
};
