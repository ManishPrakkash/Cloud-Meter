import { MAX_MAU } from '../core/validate.js';
import { UsageError } from '../errors.js';
import { type Quantity, relativeWidth } from '../model/quantity.js';
import type { WorkloadInputs } from '../model/workload.js';
import { LABELS, type InputKey } from './defaults.js';
import { formatGB, formatHumanNumber } from './numbers.js';

export interface Issue {
  level: 'error' | 'warning';
  field: string;
  message: string;
}

export interface ValidateOptions {
  /** Downgrade "implausibly large" errors to warnings. */
  allowExtreme?: boolean;
}

interface Rule {
  min?: number;
  max?: number;
  /** min is exclusive (value must be strictly greater) */
  minExclusive?: boolean;
}

const RULES: Partial<Record<InputKey, Rule>> = {
  mau: { min: 1, max: MAX_MAU },
  dau: { min: 1, max: MAX_MAU },
  stickiness: { min: 0, max: 1, minExclusive: true },
  requestsPerUserPerDay: { min: 0, minExclusive: true },
  activeHoursPerDay: { min: 1, max: 24 },
  peakHourShare: { min: 0, max: 1, minExclusive: true },
  burstFactor: { min: 1, max: 1000 },
  avgLatencyMs: { min: 0, max: 60_000, minExclusive: true },
  avgResponseKB: { min: 0, max: 1_000_000 },
  cdnOffloadShare: { min: 0, max: 1 },
  readShare: { min: 0, max: 1 },
  queriesPerRequest: { min: 0, max: 1000 },
  dbSizeGB: { min: 0, max: 10_000_000 },
  dbGrowthGBPerMonth: { min: 0, max: 10_000_000 },
  uploadsPerMonth: { min: 0 },
  avgUploadMB: { min: 0, max: 100_000 },
  jobsPerMinute: { min: 0 },
  avgJobSeconds: { min: 0, max: 86_400 },
};

const HARD_REQUESTS_PER_USER = 5_000;
const WARN_REQUESTS_PER_USER = 1_000;
const HARD_AVG_RPS = 50_000;
const WARN_AVG_RPS = 5_000;
const HARD_PEAK_RPS = 500_000;

function inRange(value: number, rule: Rule): boolean {
  if (rule.min !== undefined && (rule.minExclusive ? value <= rule.min : value < rule.min)) return false;
  if (rule.max !== undefined && value > rule.max) return false;
  return true;
}

function describe(rule: Rule): string {
  const lo = rule.min !== undefined ? `${rule.minExclusive ? '>' : '>='} ${formatHumanNumber(rule.min)}` : '';
  const hi = rule.max !== undefined ? `<= ${formatHumanNumber(rule.max)}` : '';
  return [lo, hi].filter(Boolean).join(' and ');
}

/**
 * Checks each provided input on its own and in combination with the others.
 * Inconsistent or impossible combinations are errors: they are never silently accepted.
 */
export function validateInputs(inputs: Partial<Record<InputKey, Quantity>>, opts: ValidateOptions = {}): Issue[] {
  const issues: Issue[] = [];
  const error = (field: string, message: string) => issues.push({ level: 'error', field, message });
  const warn = (field: string, message: string) => issues.push({ level: 'warning', field, message });

  for (const [key, q] of Object.entries(inputs) as Array<[InputKey, Quantity | undefined]>) {
    if (!q) continue;
    const rule = RULES[key];
    if (rule) {
      for (const [bound, value] of [['low', q.low], ['expected', q.expected], ['high', q.high]] as const) {
        if (!inRange(value, rule)) {
          error(key, `${LABELS[key]} must be ${describe(rule)} (${bound} value is ${formatHumanNumber(value)}).`);
          break;
        }
      }
    }
    if (q.source === 'user' && relativeWidth(q) > 8) {
      warn(key, `The range you gave for ${LABELS[key]} is very wide (${formatHumanNumber(q.low)} to ${formatHumanNumber(q.high)}); the estimate will be very uncertain.`);
    }
  }

  const { mau, dau, requestsPerUserPerDay: rpu, peakHourShare, activeHoursPerDay } = inputs;

  if (mau && dau && dau.expected > mau.expected) {
    error('dau', `Daily active users (${formatHumanNumber(dau.expected)}) cannot exceed monthly active users (${formatHumanNumber(mau.expected)}).`);
  }

  if (rpu) {
    if (rpu.expected > HARD_REQUESTS_PER_USER) {
      (opts.allowExtreme ? warn : error)('requestsPerUserPerDay', `${formatHumanNumber(rpu.expected)} requests per user per day is implausibly high (limit ${formatHumanNumber(HARD_REQUESTS_PER_USER)}). Check the unit, or pass --allow-extreme.`);
    } else if (rpu.expected > WARN_REQUESTS_PER_USER) {
      warn('requestsPerUserPerDay', `${formatHumanNumber(rpu.expected)} requests per user per day is very high; make sure this counts API calls, not page views.`);
    }
  }

  if (peakHourShare && activeHoursPerDay && peakHourShare.expected < 1 / activeHoursPerDay.expected) {
    error(
      'peakHourShare',
      `A busiest-hour share of ${(peakHourShare.expected * 100).toFixed(1)}% is below the average hour (${(100 / activeHoursPerDay.expected).toFixed(1)}% over ${activeHoursPerDay.expected} active hours): the peak cannot be lower than the average.`
    );
  }

  return issues;
}

/** Sanity checks on the derived traffic (request rates and volumes). */
export function validateDerived(derived: Record<string, Quantity>, opts: ValidateOptions = {}): Issue[] {
  const issues: Issue[] = [];
  const avg = derived.avgRps?.expected ?? 0;
  const peak = derived.peakRps?.expected ?? 0;
  const egress = derived.egressGBPerMonth?.expected ?? 0;

  if (avg > HARD_AVG_RPS || peak > HARD_PEAK_RPS) {
    issues.push({
      level: opts.allowExtreme ? 'warning' : 'error',
      field: 'traffic',
      message: `The inputs imply ${formatHumanNumber(avg)} requests/s on average and ${formatHumanNumber(peak)} at peak. That is beyond what this estimator models; check the numbers, or pass --allow-extreme.`,
    });
  } else if (avg > WARN_AVG_RPS) {
    issues.push({ level: 'warning', field: 'traffic', message: `The inputs imply ${formatHumanNumber(avg)} requests/s on average. Verify this is intended.` });
  }

  if (egress > 1e6) {
    issues.push({ level: 'warning', field: 'egress', message: `The inputs imply ${formatGB(egress)} per month leaving the origin; data transfer will dominate the bill.` });
  }
  return issues;
}

export function errorsOf(issues: Issue[]): Issue[] {
  return issues.filter((i) => i.level === 'error');
}

/** Throws a UsageError listing every error, so the user can fix all inputs in one go. */
export function assertNoErrors(issues: Issue[]): void {
  const errors = errorsOf(issues);
  if (errors.length === 0) return;
  throw new UsageError(
    errors.length === 1 ? errors[0].message : `Invalid workload inputs:\n  - ${errors.map((e) => e.message).join('\n  - ')}`,
    'Fix the value(s) above and run again.'
  );
}
