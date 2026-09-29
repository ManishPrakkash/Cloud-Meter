import { describe, it, expect } from 'vitest';
import { complement, deriveTraffic, type TrafficInputs } from '../../src/workload/traffic.js';
import { exact, range } from '../../src/model/quantity.js';
import { formatGB, formatHumanNumber, parseHumanNumber } from '../../src/workload/numbers.js';

const base = (overrides: Partial<TrafficInputs> = {}): TrafficInputs => ({
  mau: exact(700_000, 'users/month', 'user'),
  stickiness: exact(0.25, 'fraction', 'default'),
  requestsPerUserPerDay: exact(50, 'requests/user/day', 'user'),
  activeHoursPerDay: exact(10, 'hours/day', 'default'),
  peakHourShare: exact(0.12, 'fraction', 'default'),
  burstFactor: exact(1.5, 'x', 'default'),
  avgLatencyMs: exact(80, 'ms', 'default'),
  avgResponseKB: exact(15, 'KB', 'default'),
  cdnOffloadShare: exact(0, 'fraction', 'default'),
  ...overrides,
});

describe('deriveTraffic: hand-calculated worked example (700k MAU, 50 req/user/day, business hours)', () => {
  const d = deriveTraffic(base());

  it('DAU = MAU x stickiness', () => expect(d.dau.expected).toBe(175_000));
  it('requests per day = DAU x requests per user', () => expect(d.requestsPerDay.expected).toBe(8_750_000));
  it('average rps spreads the day over the 10 active hours (36,000 s)', () => expect(d.avgRps.expected).toBeCloseTo(8_750_000 / 36_000, 6));
  it('peak rps = requests/day x peak-hour share / 3600', () => expect(d.peakRps.expected).toBeCloseTo((8_750_000 * 0.12) / 3600, 6));
  it('burst = peak x burst factor', () => expect(d.burstRps.expected).toBeCloseTo(((8_750_000 * 0.12) / 3600) * 1.5, 6));
  it("concurrency follows Little's law (peak x 0.08 s)", () => expect(d.concurrencyPeak.expected).toBeCloseTo(((8_750_000 * 0.12) / 3600) * 0.08, 6));
  it('egress = requests x 30 x 15 KB / 1e6', () => expect(d.egressGBPerMonth.expected).toBeCloseTo(3937.5, 6));

  it('peak is above average, and units are stated', () => {
    expect(d.peakRps.expected).toBeGreaterThan(d.avgRps.expected);
    expect(d.avgRps.unit).toBe('rps');
    expect(d.egressGBPerMonth.unit).toBe('GB/month');
  });
});

describe('deriveTraffic: variations', () => {
  it('uses DAU directly when given, ignoring stickiness', () => {
    const d = deriveTraffic(base({ dau: exact(50_000, 'users/day', 'user') }));
    expect(d.dau.expected).toBe(50_000);
    expect(d.dau.source).toBe('user');
    expect(d.requestsPerDay.expected).toBe(2_500_000);
  });

  it('a steady 24-hour day spreads requests over 86,400 s', () => {
    const d = deriveTraffic(base({ activeHoursPerDay: exact(24, 'hours/day', 'default') }));
    expect(d.avgRps.expected).toBeCloseTo(8_750_000 / 86_400, 6);
  });

  it('a CDN offload removes that share of origin egress', () => {
    const none = deriveTraffic(base()).egressGBPerMonth.expected;
    const most = deriveTraffic(base({ cdnOffloadShare: exact(0.9, 'fraction', 'user') })).egressGBPerMonth.expected;
    const all = deriveTraffic(base({ cdnOffloadShare: exact(1, 'fraction', 'user') })).egressGBPerMonth.expected;
    expect(most).toBeCloseTo(none * 0.1, 6);
    expect(all).toBe(0);
  });

  it('adds queries per second only when queries per request is known', () => {
    expect(deriveTraffic(base()).peakQueriesPerSecond).toBeUndefined();
    const d = deriveTraffic(base({ queriesPerRequest: exact(4, 'queries/request', 'user') }));
    expect(d.peakQueriesPerSecond.expected).toBeCloseTo(d.peakRps.expected * 4, 6);
  });

  it('propagates uncertainty: wider inputs give a wider output, ordered low <= expected <= high', () => {
    const d = deriveTraffic(base({
      requestsPerUserPerDay: range(20, 50, 80, 'requests/user/day', 'user'),
      peakHourShare: range(0.08, 0.12, 0.2, 'fraction', 'default'),
    }));
    expect(d.peakRps.low).toBeLessThan(d.peakRps.expected);
    expect(d.peakRps.high).toBeGreaterThan(d.peakRps.expected);
    expect(d.peakRps.low).toBeCloseTo((175_000 * 20 * 0.08) / 3600, 6);
    expect(d.peakRps.high).toBeCloseTo((175_000 * 80 * 0.2) / 3600, 6);
  });

  it("the result's source is the weakest source among its inputs", () => {
    expect(deriveTraffic(base()).peakRps.source).toBe('default');
    const allUser = deriveTraffic(base({
      stickiness: exact(0.25, 'fraction', 'user'), activeHoursPerDay: exact(10, 'hours/day', 'user'), peakHourShare: exact(0.12, 'fraction', 'user'),
      burstFactor: exact(1.5, 'x', 'user'), avgLatencyMs: exact(80, 'ms', 'user'), avgResponseKB: exact(15, 'KB', 'user'), cdnOffloadShare: exact(0, 'fraction', 'user'),
    }));
    expect(allUser.peakRps.source).toBe('user');
  });
});

describe('deriveTraffic: properties', () => {
  const peak = (o: Partial<TrafficInputs>) => deriveTraffic(base(o)).peakRps.expected;

  it('more users, more requests per user, or a higher peak share never lower the peak', () => {
    let previous = 0;
    for (const mau of [100, 1_000, 10_000, 100_000, 1_000_000]) {
      const value = peak({ mau: exact(mau, 'users/month', 'user') });
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
    previous = 0;
    for (const rpu of [1, 5, 20, 100, 1000]) {
      const value = peak({ requestsPerUserPerDay: exact(rpu, 'requests/user/day', 'user') });
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
    previous = 0;
    for (const share of [0.05, 0.1, 0.2, 0.5, 1]) {
      const value = peak({ peakHourShare: exact(share, 'fraction', 'user') });
      expect(value).toBeGreaterThanOrEqual(previous);
      previous = value;
    }
  });

  it('peak rps scales exactly linearly with MAU', () => {
    expect(peak({ mau: exact(1_400_000, 'users/month', 'user') })).toBeCloseTo(peak({}) * 2, 6);
  });

  it('never produces NaN or negative values for valid inputs', () => {
    for (const mau of [1, 7, 999, 1e6, 1e9]) {
      for (const rpu of [0.5, 1, 30, 4999]) {
        const d = deriveTraffic(base({ mau: exact(mau, 'users/month', 'user'), requestsPerUserPerDay: exact(rpu, 'requests/user/day', 'user') }));
        for (const q of Object.values(d)) {
          expect(Number.isFinite(q.expected)).toBe(true);
          expect(q.low).toBeGreaterThanOrEqual(0);
          expect(q.low).toBeLessThanOrEqual(q.expected);
          expect(q.expected).toBeLessThanOrEqual(q.high);
        }
      }
    }
  });
});

describe('complement', () => {
  it('reverses a range', () => {
    const c = complement(range(0.1, 0.3, 0.6, 'fraction', 'user'));
    expect([c.low, c.expected, c.high]).toEqual([0.4, 0.7, 0.9]);
  });
});

describe('numbers', () => {
  it.each([['700000', 700000], ['700,000', 700000], ['700k', 700000], ['1.5m', 1_500_000], ['2B', 2e9], [' 12 ', 12], ['0.5', 0.5], ['1_000', 1000]])(
    'parses %j', (text, value) => expect(parseHumanNumber(text)).toBe(value)
  );
  it.each([[''], ['abc'], ['1e6'], ['12x'], ['-5'], ['k'], ['1.2.3'], ['NaN'], ['Infinity']])('rejects %j', (text) =>
    expect(parseHumanNumber(text)).toBeUndefined()
  );
  it.each([[999, '999'], [12_400, '12.4k'], [700_000, '700k'], [1_500_000, '1.5M'], [2_000_000_000, '2B'], [0, '0'], [0.5, '0.5']])(
    'formats %s -> %s', (value, text) => expect(formatHumanNumber(value)).toBe(text)
  );
  it.each([[0.5, '0.5 GB'], [850, '850 GB'], [3937.5, '3.9 TB'], [2_500_000, '2.5 PB']])('formats %s GB -> %s', (gb, text) => expect(formatGB(gb)).toBe(text));
});
