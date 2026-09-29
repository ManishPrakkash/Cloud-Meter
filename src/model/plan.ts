import { z } from 'zod';
import { ConfidenceSchema } from './confidence.js';
import { QuantitySchema } from './quantity.js';

export const PLAN_SCHEMA = 'cm.plan';
export const PLAN_VERSION = 1;

/**
 * The single artifact shared by estimation and Terraform generation.
 * If the estimate says 2 tasks, the Terraform is generated from the same resource and creates 2 tasks.
 */
export const ResourceSchema = z.object({
  id: z.string().min(1),
  /** Cloud-Meter's resource kind, e.g. "compute.fargate", "database.rds", "network.alb". */
  kind: z.string().min(1),
  awsService: z.string().min(1),
  /** Sizing decisions: shape, engine, class, storage, AZ count, etc. */
  config: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), QuantitySchema])).default({}),
  /** How many of it: min/typical/peak (e.g. tasks). */
  count: z.object({ min: QuantitySchema, typical: QuantitySchema, peak: QuantitySchema }).optional(),
  /** Architecture node this resource serves. */
  fromNode: z.string().optional(),
  dependsOn: z.array(z.string()).default([]),
  rationale: z.string().default(''),
  confidence: ConfidenceSchema.optional(),
});

export const AwsPlanSchema = z.object({
  scenario: z.string().min(1),
  region: z.string().min(1),
  resources: z.array(ResourceSchema),
});

export type PlanResource = z.infer<typeof ResourceSchema>;
export type AwsPlan = z.infer<typeof AwsPlanSchema>;

export function checkPlanIntegrity(plan: AwsPlan): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const resource of plan.resources) {
    if (ids.has(resource.id)) problems.push(`Duplicate resource id "${resource.id}".`);
    ids.add(resource.id);
  }
  for (const resource of plan.resources) {
    for (const dep of resource.dependsOn) {
      if (!ids.has(dep)) problems.push(`Resource "${resource.id}" depends on unknown resource "${dep}".`);
    }
  }
  return problems;
}
