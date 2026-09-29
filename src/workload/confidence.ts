import { type Confidence, makeConfidence } from '../model/confidence.js';
import type { Source } from '../model/quantity.js';
import { type Quantity } from '../model/quantity.js';
import { LABELS, type InputKey } from './defaults.js';

/** Which optional parts of the architecture make some inputs relevant. */
export interface Applicability {
  database: boolean;
  uploads: boolean;
  worker: boolean;
  businessHours: boolean;
}

/**
 * Interim importance of each input to the total cost. These weights will be replaced by measured
 * cost elasticities once scenario/sensitivity analysis exists; until then they encode the ordering
 * that is obvious from the formulas (users and requests per user dominate everything downstream).
 */
export const INPUT_WEIGHTS: Record<InputKey, number> = {
  mau: 0.3,
  dau: 0.15,
  stickiness: 0.07,
  requestsPerUserPerDay: 0.25,
  activeHoursPerDay: 0.02,
  peakHourShare: 0.15,
  burstFactor: 0.03,
  avgLatencyMs: 0.02,
  avgResponseKB: 0.08,
  cdnOffloadShare: 0.03,
  readShare: 0.02,
  queriesPerRequest: 0.05,
  dbSizeGB: 0.05,
  dbGrowthGBPerMonth: 0.02,
  uploadsPerMonth: 0.03,
  avgUploadMB: 0.02,
  jobsPerMinute: 0.03,
  avgJobSeconds: 0.02,
};

/** How much a value of each provenance is worth. */
export const SOURCE_TRUST: Record<Source, number> = { measured: 1, user: 0.8, inferred: 0.4, default: 0.1 };

function relevant(key: InputKey, inputs: Partial<Record<InputKey, Quantity>>, a: Applicability): boolean {
  switch (key) {
    case 'dau': return inputs.dau !== undefined;
    case 'stickiness': return inputs.dau === undefined;
    case 'activeHoursPerDay': return a.businessHours;
    case 'readShare': case 'queriesPerRequest': case 'dbSizeGB': case 'dbGrowthGBPerMonth': return a.database;
    case 'uploadsPerMonth': case 'avgUploadMB': return a.uploads;
    case 'jobsPerMinute': case 'avgJobSeconds': return a.worker;
    default: return true;
  }
}

/**
 * How well the load is known: the importance-weighted average of how each input was obtained.
 * An unknown low-impact input barely matters; an unknown user count or request rate does.
 */
export function workloadConfidence(inputs: Partial<Record<InputKey, Quantity>>, applicability: Applicability): Confidence {
  let weightSum = 0;
  let total = 0;
  const defaulted: Array<{ key: InputKey; weight: number }> = [];

  for (const key of Object.keys(INPUT_WEIGHTS) as InputKey[]) {
    if (!relevant(key, inputs, applicability)) continue;
    const q = inputs[key];
    const weight = INPUT_WEIGHTS[key];
    weightSum += weight;
    const source: Source = q?.source ?? 'default';
    total += weight * SOURCE_TRUST[source];
    if (source === 'default') defaulted.push({ key, weight });
  }

  const score = weightSum === 0 ? 0 : total / weightSum;
  const reasons: string[] = [];
  if (defaulted.length > 0) {
    const top = defaulted.sort((a, b) => b.weight - a.weight).slice(0, 3);
    reasons.push(`Defaults are used for: ${top.map((d) => `${LABELS[d.key]} (${Math.round((d.weight / weightSum) * 100)}% of the weight)`).join(', ')}${defaulted.length > 3 ? ', and others' : ''}.`);
  }
  if (score < 0.6) reasons.push('Static analysis cannot know real traffic; provide your numbers or run the runtime analysis to raise this.');
  return makeConfidence(score, reasons);
}
