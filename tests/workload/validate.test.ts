import { describe, it, expect } from 'vitest';
import { assertNoErrors, errorsOf, validateDerived, validateInputs } from '../../src/workload/validate.js';
import { exact, range } from '../../src/model/quantity.js';
import { UsageError } from '../../src/errors.js';

const user = (value: number, unit = 'x') => exact(value, unit, 'user');
const fields = (issues: Array<{ field: string }>) => issues.map((i) => i.field);

describe('validateInputs: single values', () => {
  it('accepts a sensible set of inputs with no issues', () => {
    expect(validateInputs({
      mau: user(50_000), requestsPerUserPerDay: user(30), peakHourShare: user(0.12), activeHoursPerDay: user(10),
      burstFactor: user(1.5), avgLatencyMs: user(80), avgResponseKB: user(15), stickiness: user(0.25),
    })).toEqual([]);
  });

  it.each([
    ['mau', 0], ['mau', -5], ['mau', 5_000_000_000],
    ['stickiness', 0], ['stickiness', 1.5], ['requestsPerUserPerDay', 0], ['requestsPerUserPerDay', -1],
    ['activeHoursPerDay', 0], ['activeHoursPerDay', 25], ['peakHourShare', 0], ['peakHourShare', 1.2],
    ['burstFactor', 0.5], ['avgLatencyMs', 0], ['avgLatencyMs', 100_000], ['cdnOffloadShare', -0.1], ['cdnOffloadShare', 1.1],
    ['readShare', 2], ['queriesPerRequest', -1], ['dbSizeGB', -1], ['jobsPerMinute', -3],
  ] as const)('rejects %s = %s', (key, value) => {
    const issues = validateInputs({ [key]: user(value) });
    expect(errorsOf(issues).map((i) => i.field)).toEqual([key]);
  });

  it('checks the low and high bounds of a range, not only the expected value', () => {
    const issues = validateInputs({ cdnOffloadShare: range(0.2, 0.5, 1.4, 'fraction', 'user') });
    expect(errorsOf(issues)).toHaveLength(1);
    expect(errorsOf(issues)[0].message).toMatch(/high value is 1\.4/);
  });
});

describe('validateInputs: combinations', () => {
  it('DAU cannot exceed MAU', () => {
    const issues = validateInputs({ mau: user(1000), dau: user(5000) });
    expect(errorsOf(issues)[0].message).toMatch(/cannot exceed monthly active users/);
  });

  it('the busiest hour cannot be quieter than the average hour', () => {
    // 10 active hours -> the average hour carries 10%; a 5% "peak" is impossible
    const issues = validateInputs({ activeHoursPerDay: user(10), peakHourShare: user(0.05) });
    expect(errorsOf(issues)[0].message).toMatch(/peak cannot be lower than the average/);
    expect(validateInputs({ activeHoursPerDay: user(10), peakHourShare: user(0.1) })).toEqual([]);
  });

  it('flags very high request counts: warning above 1,000, error above 5,000', () => {
    expect(validateInputs({ requestsPerUserPerDay: user(2000) }).map((i) => i.level)).toEqual(['warning']);
    expect(validateInputs({ requestsPerUserPerDay: user(6000) }).map((i) => i.level)).toEqual(['error']);
    expect(validateInputs({ requestsPerUserPerDay: user(6000) }, { allowExtreme: true }).map((i) => i.level)).toEqual(['warning']);
  });

  it('warns about a user-provided range that is extremely wide', () => {
    const issues = validateInputs({ mau: range(1_000, 10_000, 1_000_000, 'users/month', 'user') });
    expect(issues.map((i) => i.level)).toEqual(['warning']);
    expect(validateInputs({ mau: range(1_000, 10_000, 1_000_000, 'users/month', 'default') })).toEqual([]); // defaults may be wide
  });

  it('reports every problem at once', () => {
    const issues = validateInputs({ mau: user(0), stickiness: user(2), avgLatencyMs: user(-1) });
    expect(fields(errorsOf(issues)).sort()).toEqual(['avgLatencyMs', 'mau', 'stickiness']);
  });
});

describe('validateDerived', () => {
  const q = (value: number) => exact(value, 'rps', 'user');
  it('accepts normal traffic', () => expect(validateDerived({ avgRps: q(100), peakRps: q(500), egressGBPerMonth: q(1000) })).toEqual([]));
  it('warns on high average traffic', () => expect(validateDerived({ avgRps: q(6000), peakRps: q(9000) }).map((i) => i.level)).toEqual(['warning']));
  it('errors on implausible traffic unless allowed', () => {
    expect(validateDerived({ avgRps: q(60_000), peakRps: q(90_000) })[0].level).toBe('error');
    expect(validateDerived({ avgRps: q(100), peakRps: q(600_000) })[0].level).toBe('error');
    expect(validateDerived({ avgRps: q(60_000), peakRps: q(90_000) }, { allowExtreme: true })[0].level).toBe('warning');
  });
  it('warns when data transfer would dominate the bill', () => {
    expect(validateDerived({ avgRps: q(1), peakRps: q(2), egressGBPerMonth: q(2e6) })[0].message).toMatch(/PB/);
  });
});

describe('assertNoErrors', () => {
  it('passes with only warnings', () => {
    expect(() => assertNoErrors([{ level: 'warning', field: 'x', message: 'careful' }])).not.toThrow();
  });
  it('throws a UsageError with exit code 2 listing every error', () => {
    try {
      assertNoErrors([{ level: 'error', field: 'a', message: 'first problem' }, { level: 'error', field: 'b', message: 'second problem' }]);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(UsageError);
      expect((e as UsageError).exitCode).toBe(2);
      expect((e as UsageError).message).toContain('first problem');
      expect((e as UsageError).message).toContain('second problem');
    }
  });
  it('a single error is reported as is', () => {
    expect(() => assertNoErrors([{ level: 'error', field: 'a', message: 'only one' }])).toThrow(/^only one$/);
  });
});
