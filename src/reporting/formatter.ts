import type { WorkloadModel } from '../types.js';
import type { PricingResult } from '../pricing/calculator.js';
import { ASSUMPTIONS_VERSION } from '../workload/defaults.js';
import type { ResolvedWorkload } from '../workload/resolve.js';

export const ESTIMATE_EXCLUSIONS = [
  'load balancer',
  'NAT gateway',
  'storage and backups',
  'logging and monitoring',
  'data transfer',
];

export function printJsonEstimate(workload: WorkloadModel, pricingResult: PricingResult, resolved?: ResolvedWorkload) {
  const warnings: string[] = [
    `Not included in this estimate: ${ESTIMATE_EXCLUSIONS.join(', ')}.`,
    'Sizing still uses simple user-count tiers; the workload model below is not yet used to size resources.',
  ];
  if (pricingResult.isFallback) {
    warnings.push(`Prices for region '${workload.deploymentRegion}' are not available; us-east-1 prices were used as a stand-in.`);
  }
  for (const issue of resolved?.issues ?? []) warnings.push(issue.message);

  const result = {
    workload,
    pricing: pricingResult,
    ...(resolved
      ? {
          workloadModel: {
            model: resolved.model,
            assumptions: resolved.assumptions,
            assumptionsVersion: ASSUMPTIONS_VERSION,
            confidence: resolved.confidence,
            sanity: resolved.sanity,
          },
        }
      : {}),
    warnings,
  };

  // Log raw JSON directly to stdout
  console.log(JSON.stringify(result, null, 2));
}
