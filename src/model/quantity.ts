import { z } from 'zod';

/**
 * Where a number came from. Ordered from strongest to weakest evidence.
 * The weakest source among a calculation's inputs is the source of its result.
 */
export const SOURCES = ['measured', 'user', 'inferred', 'default'] as const;
export type Source = (typeof SOURCES)[number];

const SOURCE_RANK: Record<Source, number> = { measured: 0, user: 1, inferred: 2, default: 3 };

/** Returns the weaker (less trustworthy) of two sources. */
export function weakerSource(a: Source, b: Source): Source {
  return SOURCE_RANK[a] >= SOURCE_RANK[b] ? a : b;
}

/**
 * A number with its uncertainty and provenance.
 * Every workload, sizing and cost value in the V2 model is a Quantity, so the chain
 * "evidence -> assumption -> calculation -> price" can be traced for any output.
 */
export const QuantitySchema = z
  .object({
    low: z.number().finite(),
    expected: z.number().finite(),
    high: z.number().finite(),
    unit: z.string().min(1),
    source: z.enum(SOURCES),
    /** Evidence ids that support this value. */
    evidence: z.array(z.string()).optional(),
    /** Assumption id (human-readable text lives in the assumptions list). */
    assumption: z.string().optional(),
  })
  .refine((q) => q.low <= q.expected && q.expected <= q.high, {
    message: 'Quantity must satisfy low <= expected <= high',
  });

export type Quantity = z.infer<typeof QuantitySchema>;

export interface QuantityMeta {
  evidence?: string[];
  assumption?: string;
}

export class QuantityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'QuantityError';
  }
}

function build(low: number, expected: number, high: number, unit: string, source: Source, meta?: QuantityMeta): Quantity {
  if (![low, expected, high].every(Number.isFinite)) {
    throw new QuantityError(`Quantity values must be finite (got ${low}, ${expected}, ${high}) [${unit}]`);
  }
  if (!(low <= expected && expected <= high)) {
    throw new QuantityError(`Quantity requires low <= expected <= high (got ${low}, ${expected}, ${high}) [${unit}]`);
  }
  const q: Quantity = { low, expected, high, unit, source };
  if (meta?.evidence && meta.evidence.length > 0) q.evidence = [...new Set(meta.evidence)].sort();
  if (meta?.assumption) q.assumption = meta.assumption;
  return q;
}

/** A value with no uncertainty. */
export function exact(value: number, unit: string, source: Source, meta?: QuantityMeta): Quantity {
  return build(value, value, value, unit, source, meta);
}

/** A three-point estimate. */
export function range(low: number, expected: number, high: number, unit: string, source: Source, meta?: QuantityMeta): Quantity {
  return build(low, expected, high, unit, source, meta);
}

function mergeMeta(a: Quantity, b: Quantity): QuantityMeta {
  return {
    evidence: [...(a.evidence ?? []), ...(b.evidence ?? [])],
    assumption: a.assumption && b.assumption && a.assumption !== b.assumption
      ? `${a.assumption}+${b.assumption}`
      : (a.assumption ?? b.assumption),
  };
}

function requireUnit(a: Quantity, b: Quantity, op: string): void {
  if (a.unit !== b.unit) {
    throw new QuantityError(`Cannot ${op} quantities with different units: "${a.unit}" and "${b.unit}"`);
  }
}

function requireNonNegative(q: Quantity, op: string): void {
  if (q.low < 0) throw new QuantityError(`${op} requires non-negative quantities (got low=${q.low} [${q.unit}])`);
}

/** Sum of two quantities in the same unit. Bounds add (worst cases coincide). */
export function add(a: Quantity, b: Quantity): Quantity {
  requireUnit(a, b, 'add');
  return build(a.low + b.low, a.expected + b.expected, a.high + b.high, a.unit, weakerSource(a.source, b.source), mergeMeta(a, b));
}

export function sum(items: Quantity[], unit: string, source: Source = 'measured'): Quantity {
  if (items.length === 0) return exact(0, unit, source);
  return items.slice(1).reduce((acc, q) => add(acc, q), items[0]);
}

/** Multiplies two non-negative quantities. Interval multiplication is monotone for non-negative inputs. */
export function mul(a: Quantity, b: Quantity, unit: string): Quantity {
  requireNonNegative(a, 'mul');
  requireNonNegative(b, 'mul');
  return build(a.low * b.low, a.expected * b.expected, a.high * b.high, unit, weakerSource(a.source, b.source), mergeMeta(a, b));
}

/** Multiplies by an exact non-negative constant. */
export function scale(a: Quantity, factor: number, unit = a.unit): Quantity {
  if (!Number.isFinite(factor) || factor < 0) throw new QuantityError(`scale factor must be a finite, non-negative number (got ${factor})`);
  requireNonNegative(a, 'scale');
  return build(a.low * factor, a.expected * factor, a.high * factor, unit, a.source, { evidence: a.evidence, assumption: a.assumption });
}

/**
 * Divides a non-negative quantity by a strictly positive one.
 * The result's low bound uses the divisor's high bound and vice versa (widest valid interval).
 */
export function div(a: Quantity, b: Quantity, unit: string): Quantity {
  requireNonNegative(a, 'div');
  if (!(b.low > 0)) throw new QuantityError(`div requires a strictly positive divisor (got low=${b.low} [${b.unit}])`);
  return build(a.low / b.high, a.expected / b.expected, a.high / b.low, unit, weakerSource(a.source, b.source), mergeMeta(a, b));
}

/** Applies a non-decreasing function (e.g. Math.ceil, a step function) to all three points. */
export function mapMonotone(a: Quantity, fn: (value: number) => number, unit = a.unit): Quantity {
  const low = fn(a.low);
  const expected = fn(a.expected);
  const high = fn(a.high);
  if (!(low <= expected && expected <= high)) {
    throw new QuantityError('mapMonotone requires a non-decreasing function');
  }
  return build(low, expected, high, unit, a.source, { evidence: a.evidence, assumption: a.assumption });
}

/** Point-wise maximum of two quantities in the same unit. */
export function max(a: Quantity, b: Quantity): Quantity {
  requireUnit(a, b, 'max');
  return build(
    Math.max(a.low, b.low), Math.max(a.expected, b.expected), Math.max(a.high, b.high),
    a.unit, weakerSource(a.source, b.source), mergeMeta(a, b)
  );
}

/** Point-wise minimum of two quantities in the same unit. */
export function min(a: Quantity, b: Quantity): Quantity {
  requireUnit(a, b, 'min');
  return build(
    Math.min(a.low, b.low), Math.min(a.expected, b.expected), Math.min(a.high, b.high),
    a.unit, weakerSource(a.source, b.source), mergeMeta(a, b)
  );
}

/** Relative width of the uncertainty band: (high - low) / expected. 0 for exact values. */
export function relativeWidth(q: Quantity): number {
  if (q.high === q.low) return 0;
  const base = Math.abs(q.expected);
  return base === 0 ? Infinity : (q.high - q.low) / base;
}

export function isExact(q: Quantity): boolean {
  return q.low === q.expected && q.expected === q.high;
}

/** Human-readable form: "486 rps (310-820)" or "50 req" for exact values. */
export function formatQuantity(q: Quantity, digits = 1): string {
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(digits));
  return isExact(q)
    ? `${fmt(q.expected)} ${q.unit}`
    : `${fmt(q.expected)} ${q.unit} (${fmt(q.low)}-${fmt(q.high)})`;
}
