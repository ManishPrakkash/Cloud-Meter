import type { Confidence } from '../../model/confidence.js';

export type FreshnessStatus = 'ok' | 'warn' | 'stale';

export interface SnapshotFreshness {
  ageDays: number;
  status: FreshnessStatus;
  stale: boolean;
  pricingConfidence: Confidence;
  warning?: string;
}

export const FRESHNESS_WARN_DAYS = 30;
export const FRESHNESS_STALE_DAYS = 90;

const MS_PER_DAY = 86_400_000;

/**
 * Evaluates snapshot freshness relative to `now`.
 * Age <30d => ok (HIGH), 30..90d => warn (MEDIUM), >90d => stale (LOW).
 */
export function evaluateSnapshotAge(publicationDate: string, now: Date = new Date()): SnapshotFreshness {
  const parsedMs = Date.parse(publicationDate);
  if (!Number.isFinite(parsedMs)) {
    return {
      ageDays: Number.POSITIVE_INFINITY,
      status: 'stale',
      stale: true,
      pricingConfidence: {
        label: 'LOW',
        score: 0.4,
        reasons: [`Pricing publication date "${publicationDate}" is unreadable; treating snapshot as stale.`],
      },
      warning: `Pricing publication date "${publicationDate}" could not be parsed. Run \`cloud-meter pricing update\`.`,
    };
  }

  const ageDays = Math.max(0, Math.floor((now.getTime() - parsedMs) / MS_PER_DAY));

  if (ageDays > FRESHNESS_STALE_DAYS) {
    return {
      ageDays,
      status: 'stale',
      stale: true,
      pricingConfidence: {
        label: 'LOW',
        score: 0.4,
        reasons: [`Pricing snapshot is ${ageDays} days old (> ${FRESHNESS_STALE_DAYS} days).`],
      },
      warning: `Pricing snapshot is ${ageDays} days old (stale). Run \`cloud-meter pricing update\` to refresh AWS prices.`,
    };
  }

  if (ageDays >= FRESHNESS_WARN_DAYS) {
    return {
      ageDays,
      status: 'warn',
      stale: false,
      pricingConfidence: {
        label: 'MEDIUM',
        score: 0.7,
        reasons: [`Pricing snapshot is ${ageDays} days old (recommended refresh every ${FRESHNESS_WARN_DAYS} days).`],
      },
      warning: `Pricing snapshot is ${ageDays} days old. Consider running \`cloud-meter pricing update\`.`,
    };
  }

  return {
    ageDays,
    status: 'ok',
    stale: false,
    pricingConfidence: {
      label: 'HIGH',
      score: 0.9,
      reasons: [`Pricing snapshot is ${ageDays} day(s) old (< ${FRESHNESS_WARN_DAYS} days).`],
    },
  };
}
