import { describe, it, expect } from 'vitest';
import { parseMau, parseRequestsPerUser, parseShape, parseTier } from '../../src/core/validate.js';
import { UsageError } from '../../src/errors.js';

describe('parseMau accepts human-friendly numbers', () => {
  it.each([['50k', 50_000], ['1.5m', 1_500_000], ['1b', 1_000_000_000], ['700,000', 700_000], ['50_000', 50_000], [' 12 ', 12]])('%j', (text, value) => {
    expect(parseMau(text)).toBe(value);
  });

  it.each([['1e6'], ['12abc'], ['-5'], ['0x10'], ['1.5'], ['0'], ['0k'], ['k'], ['3b1'], ['5B '.repeat(2)]])('still rejects %j', (text) => {
    expect(() => parseMau(text)).toThrow(UsageError);
  });

  it('rejects results above the supported maximum', () => {
    expect(() => parseMau('2b')).toThrow(/exceeds the supported maximum/);
    expect(() => parseMau('1b')).not.toThrow();
  });
});

describe('parseRequestsPerUser', () => {
  it.each([[30, 30], ['12.5', 12.5], ['2k', 2000], ['0.5', 0.5]])('%j', (raw, value) => {
    expect(parseRequestsPerUser(raw as number | string)).toBe(value);
  });
  it.each([['abc'], ['0'], ['-1'], ['1e3'], [''], [0], [-2], [NaN], [Infinity]])('rejects %j', (raw) => {
    expect(() => parseRequestsPerUser(raw as number | string)).toThrow(UsageError);
  });
});

describe('parseShape / parseTier', () => {
  it('are case- and space-tolerant', () => {
    expect(parseShape(' Business-Hours ')).toBe('business-hours');
    expect(parseTier('HIGH-AVAILABILITY')).toBe('high-availability');
  });
  it('reject anything else and list the allowed values in the hint', () => {
    const shapeError = (() => { try { parseShape('bursty'); } catch (e) { return e as UsageError; } })();
    const tierError = (() => { try { parseTier('gold'); } catch (e) { return e as UsageError; } })();
    expect(shapeError).toBeInstanceOf(UsageError);
    expect(shapeError!.hint).toMatch(/steady, business-hours, spiky/);
    expect(tierError!.hint).toMatch(/development, production, high-availability, mission-critical/);
  });

});
