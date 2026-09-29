import type { WorkloadModel } from '../types.js';
import type { PricingResult } from '../pricing/calculator.js';

export const ESTIMATE_EXCLUSIONS = [
  'load balancer',
  'NAT gateway',
  'storage and backups',
  'logging and monitoring',
  'data transfer',
];

export function printJsonEstimate(workload: WorkloadModel, pricingResult: PricingResult) {
  const warnings: string[] = [
    `Not included in this estimate: ${ESTIMATE_EXCLUSIONS.join(', ')}.`,
  ];
  if (pricingResult.isFallback) {
    warnings.push(`Prices for region '${workload.deploymentRegion}' are not available; us-east-1 prices were used as a stand-in.`);
  }

  const result = {
    workload,
    pricing: pricingResult,
    warnings,
  };

  // Log raw JSON directly to stdout
  console.log(JSON.stringify(result, null, 2));
}
