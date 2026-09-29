import { describe, it, expect } from 'vitest';
import {
  QuantityError, QuantitySchema, add, div, exact, formatQuantity, isExact, mapMonotone, max, min, mul,
  range, relativeWidth, scale, sum, weakerSource, type Quantity,
} from '../../src/model/quantity.js';

/** Small deterministic PRNG so property tests are reproducible. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomQuantity(rand: () => number, unit: string, { positive = false } = {}): Quantity {
  const sorted = [rand() * 1000, rand() * 1000, rand() * 1000].sort((a, b) => a - b);
  const [low, expected, high] = positive ? sorted.map((v, i) => v + 0.001 * (i + 1)) : sorted;
  return range(low, expected, high, unit, (['measured', 'user', 'inferred', 'default'] as const)[Math.floor(rand() * 4)]);
}

describe('constructors', () => {
  it('exact() has no uncertainty', () => {
    const q = exact(5, 'rps', 'user');
    expect([q.low, q.expected, q.high]).toEqual([5, 5, 5]);
    expect(isExact(q)).toBe(true);
    expect(relativeWidth(q)).toBe(0);
  });

  it('range() keeps the three points', () => {
    const q = range(1, 2, 4, 'rps', 'inferred', { assumption: 'a1' });
    expect(q).toMatchObject({ low: 1, expected: 2, high: 4, source: 'inferred', assumption: 'a1' });
    expect(relativeWidth(q)).toBe(1.5);
  });

  it.each([
    [3, 2, 1], [1, 5, 4], [2, 1, 3], [NaN, 1, 2], [0, Infinity, Infinity],
  ])('rejects invalid ordering / non-finite values (%j)', (low, expected, high) => {
    expect(() => range(low, expected, high, 'x', 'user')).toThrow(QuantityError);
  });

  it('de-duplicates and sorts evidence ids', () => {
    expect(exact(1, 'x', 'user', { evidence: ['b', 'a', 'b'] }).evidence).toEqual(['a', 'b']);
  });

  it('is validated by the zod schema (used when reading files)', () => {
    expect(QuantitySchema.safeParse(range(1, 2, 3, 'x', 'user')).success).toBe(true);
    expect(QuantitySchema.safeParse({ low: 3, expected: 2, high: 1, unit: 'x', source: 'user' }).success).toBe(false);
    expect(QuantitySchema.safeParse({ low: 1, expected: 2, high: 3, unit: 'x', source: 'guess' }).success).toBe(false);
    expect(QuantitySchema.safeParse({ low: 1, expected: 2, high: 3, unit: '', source: 'user' }).success).toBe(false);
  });
});

describe('arithmetic', () => {
  it('adds bounds point-wise and requires equal units', () => {
    const q = add(range(1, 2, 3, 'usd', 'user'), range(10, 20, 30, 'usd', 'default'));
    expect([q.low, q.expected, q.high]).toEqual([11, 22, 33]);
    expect(q.source).toBe('default'); // weakest source wins
    expect(() => add(exact(1, 'usd', 'user'), exact(1, 'rps', 'user'))).toThrow(/different units/);
  });

  it('sums a list, and an empty list is zero', () => {
    expect(sum([exact(1, 'u', 'user'), exact(2, 'u', 'user'), exact(3, 'u', 'user')], 'u').expected).toBe(6);
    expect(sum([], 'u').expected).toBe(0);
  });

  it('multiplies non-negative quantities and rejects negatives', () => {
    const q = mul(range(1, 2, 3, 'a', 'user'), range(2, 3, 4, 'b', 'inferred'), 'c');
    expect([q.low, q.expected, q.high]).toEqual([2, 6, 12]);
    expect(q.source).toBe('inferred');
    expect(() => mul(range(-1, 0, 1, 'a', 'user'), exact(1, 'b', 'user'), 'c')).toThrow(/non-negative/);
  });

  it('scales by a non-negative constant only', () => {
    expect(scale(range(1, 2, 3, 'x', 'user'), 2).high).toBe(6);
    expect(() => scale(exact(1, 'x', 'user'), -1)).toThrow(QuantityError);
    expect(() => scale(exact(1, 'x', 'user'), NaN)).toThrow(QuantityError);
  });

  it('divides using the widest valid interval and rejects a non-positive divisor', () => {
    const q = div(range(10, 20, 30, 'req', 'user'), range(1, 2, 5, 'task', 'user'), 'req/task');
    expect(q.low).toBe(2); // 10 / 5
    expect(q.expected).toBe(10);
    expect(q.high).toBe(30); // 30 / 1
    expect(() => div(exact(1, 'a', 'user'), range(0, 1, 2, 'b', 'user'), 'c')).toThrow(/strictly positive/);
    expect(() => div(exact(1, 'a', 'user'), exact(0, 'b', 'user'), 'c')).toThrow(QuantityError);
  });

  it('applies monotone functions (ceil) to all three points and rejects decreasing ones', () => {
    const q = mapMonotone(range(1.2, 2.5, 3.1, 'tasks', 'inferred'), Math.ceil);
    expect([q.low, q.expected, q.high]).toEqual([2, 3, 4]);
    expect(() => mapMonotone(range(1, 2, 3, 'x', 'user'), (v) => -v)).toThrow(/non-decreasing/);
  });

  it('takes point-wise max and min', () => {
    const a = range(1, 5, 9, 'x', 'user');
    const b = range(2, 4, 12, 'x', 'user');
    expect(max(a, b)).toMatchObject({ low: 2, expected: 5, high: 12 });
    expect(min(a, b)).toMatchObject({ low: 1, expected: 4, high: 9 });
  });

  it('relativeWidth is Infinity for a non-exact quantity centred on zero', () => {
    expect(relativeWidth(range(-1, 0, 1, 'x', 'user'))).toBe(Infinity);
  });
});

describe('weakerSource', () => {
  it.each([
    ['measured', 'user', 'user'], ['user', 'inferred', 'inferred'], ['inferred', 'default', 'default'],
    ['default', 'measured', 'default'], ['user', 'user', 'user'],
  ] as const)('%s vs %s -> %s', (a, b, expected) => {
    expect(weakerSource(a, b)).toBe(expected);
    expect(weakerSource(b, a)).toBe(expected);
  });
});

describe('formatQuantity', () => {
  it('prints exact values plainly and ranges with bounds', () => {
    expect(formatQuantity(exact(50, 'req', 'user'))).toBe('50 req');
    expect(formatQuantity(range(310, 486, 820, 'rps', 'inferred'))).toBe('486 rps (310-820)');
    expect(formatQuantity(range(1.25, 2.5, 3.75, 'x', 'user'))).toBe('2.5 x (1.3-3.8)');
  });
});

describe('properties (seeded random, 500 cases each)', () => {
  const N = 500;

  it('every operation preserves low <= expected <= high', () => {
    const rand = mulberry32(1);
    for (let i = 0; i < N; i++) {
      const a = randomQuantity(rand, 'u');
      const b = randomQuantity(rand, 'u');
      const p = randomQuantity(rand, 'p', { positive: true });
      for (const q of [add(a, b), mul(a, b, 'u2'), scale(a, rand() * 10), div(a, p, 'u/p'), max(a, b), min(a, b), mapMonotone(a, Math.ceil)]) {
        expect(q.low).toBeLessThanOrEqual(q.expected);
        expect(q.expected).toBeLessThanOrEqual(q.high);
        expect(QuantitySchema.safeParse(q).success).toBe(true);
      }
    }
  });

  it('add and max are commutative', () => {
    const rand = mulberry32(2);
    for (let i = 0; i < N; i++) {
      const a = randomQuantity(rand, 'u');
      const b = randomQuantity(rand, 'u');
      expect(add(a, b)).toEqual(add(b, a));
      expect(max(a, b)).toEqual(max(b, a));
    }
  });

  it('interval division then multiplication encloses the original (soundness)', () => {
    const rand = mulberry32(3);
    for (let i = 0; i < N; i++) {
      const a = randomQuantity(rand, 'a');
      const b = randomQuantity(rand, 'b', { positive: true });
      const roundTrip = mul(div(a, b, 'a/b'), b, 'a');
      expect(roundTrip.low).toBeLessThanOrEqual(a.low + 1e-9);
      expect(roundTrip.high).toBeGreaterThanOrEqual(a.high - 1e-9);
      expect(roundTrip.expected).toBeCloseTo(a.expected, 6);
    }
  });

  it('multiplication is monotone: growing an input never shrinks the result', () => {
    const rand = mulberry32(4);
    for (let i = 0; i < N; i++) {
      const a = randomQuantity(rand, 'a');
      const bigger = range(a.low, a.expected + 1, a.high + 2, 'a', a.source);
      const b = randomQuantity(rand, 'b');
      const before = mul(a, b, 'c');
      const after = mul(bigger, b, 'c');
      expect(after.expected).toBeGreaterThanOrEqual(before.expected);
      expect(after.high).toBeGreaterThanOrEqual(before.high);
    }
  });

  it('sum equals folding add, and total uncertainty is the sum of the parts', () => {
    const rand = mulberry32(5);
    for (let i = 0; i < 100; i++) {
      const items = Array.from({ length: 1 + Math.floor(rand() * 6) }, () => randomQuantity(rand, 'usd'));
      const total = sum(items, 'usd');
      expect(total.expected).toBeCloseTo(items.reduce((s, q) => s + q.expected, 0), 6);
      expect(total.low).toBeCloseTo(items.reduce((s, q) => s + q.low, 0), 6);
      expect(total.high).toBeCloseTo(items.reduce((s, q) => s + q.high, 0), 6);
    }
  });
});
