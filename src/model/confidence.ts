import { z } from 'zod';

export const CONFIDENCE_LABELS = ['HIGH', 'MEDIUM', 'LOW', 'UNKNOWN'] as const;
export type ConfidenceLabel = (typeof CONFIDENCE_LABELS)[number];

/** A score of 1.0 is never reported: static analysis cannot be certain. */
export const MAX_SCORE = 0.95;

export const ConfidenceSchema = z.object({
  label: z.enum(CONFIDENCE_LABELS),
  /** 0..0.95. Shown in JSON only; the terminal shows the label. */
  score: z.number().min(0).max(MAX_SCORE),
  reasons: z.array(z.string()),
});

export type Confidence = z.infer<typeof ConfidenceSchema>;

export const THRESHOLDS = { HIGH: 0.85, MEDIUM: 0.6, LOW: 0.3 } as const;

export function labelFromScore(score: number): ConfidenceLabel {
  if (score >= THRESHOLDS.HIGH) return 'HIGH';
  if (score >= THRESHOLDS.MEDIUM) return 'MEDIUM';
  if (score >= THRESHOLDS.LOW) return 'LOW';
  return 'UNKNOWN';
}

export function clampScore(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.min(MAX_SCORE, Math.max(0, score));
}

export function makeConfidence(score: number, reasons: string[] = []): Confidence {
  const clamped = clampScore(score);
  return { label: labelFromScore(clamped), score: Math.round(clamped * 1000) / 1000, reasons };
}

/** Combines independent supporting strengths: 1 - product(1 - s). Order-independent, never above MAX_SCORE. */
export function noisyOr(strengths: number[]): number {
  const remaining = strengths.reduce((acc, s) => acc * (1 - Math.min(1, Math.max(0, s))), 1);
  return clampScore(1 - remaining);
}

/**
 * The overall trust in a result is limited by its weakest input ("garbage in, garbage out"),
 * not by an average that would let strong parts hide a weak one.
 */
export function weakestLink(parts: Record<string, Confidence>): Confidence {
  const entries = Object.entries(parts);
  if (entries.length === 0) return makeConfidence(0, ['No confidence inputs were provided.']);

  const [weakestName, weakest] = entries.reduce((lowest, current) => (current[1].score < lowest[1].score ? current : lowest));
  return makeConfidence(weakest.score, [`Limited by ${weakestName} confidence (${weakest.label}).`]);
}
