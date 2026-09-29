import { describe, it, expect } from 'vitest';
import { parseMau, parsePattern, parseRegion, parseHeadroom, parseProvider } from '../../src/core/validate.js';
import { parseWorkload } from '../../src/core/workload-io.js';
import { UsageError } from '../../src/errors.js';

describe('parseMau', () => {
  it.each([[10, 10], ['10', 10], [' 2500 ', 2500], ['1,000,000', 1_000_000], ['50_000', 50_000], [1_000_000_000, 1_000_000_000]])(
    'accepts %j', (input, expected) => expect(parseMau(input as number | string)).toBe(expected)
  );

  it.each([[undefined], [''], ['abc'], ['1e6'], ['12abc'], ['-5'], [0], [-1], [1.5], [NaN], [Infinity], [1_000_000_001], ['0x10']])(
    'rejects %j', (input) => expect(() => parseMau(input as number | string | undefined)).toThrow(UsageError)
  );
});

describe('parsePattern / parseRegion / parseProvider / parseHeadroom', () => {
  it('defaults', () => {
    expect(parsePattern(undefined)).toBe('steady');
    expect(parseRegion(undefined)).toBe('us-east-1');
    expect(parseProvider(undefined)).toBe('aws');
    expect(parseHeadroom(undefined)).toBe(20);
  });

  it('is case/space tolerant', () => {
    expect(parsePattern(' Spikey ')).toBe('spikey');
    expect(parseRegion(' EU-West-1 ')).toBe('eu-west-1');
  });

  it('rejects invalid values', () => {
    expect(() => parsePattern('bursty')).toThrow(UsageError);
    expect(() => parseRegion('us-east-9')).toThrow(UsageError);
    expect(() => parseRegion('us-east-1"; rm -rf /')).toThrow(UsageError);
    expect(() => parseProvider('gcp')).toThrow(/not supported yet/);
    expect(() => parseHeadroom('-1')).toThrow(UsageError);
    expect(() => parseHeadroom('9999')).toThrow(UsageError);
    expect(() => parseHeadroom('abc')).toThrow(UsageError);
  });
});

describe('parseWorkload (untrusted file input)', () => {
  const valid = {
    topology: { framework: 'express', orm: 'none', database: 'postgres', confidenceScore: 50, hasServerRuntime: true },
    isTopologyOverridden: false,
    sizingApproach: 'traffic-based',
    monthlyActiveUsers: 100,
    trafficPattern: 'steady',
    deploymentRegion: 'us-east-1',
    cloudProvider: 'aws',
  };

  it('accepts a valid workload', () => {
    expect(parseWorkload(valid).topology.database).toBe('postgres');
  });

  it.each([
    ['null', null],
    ['array', []],
    ['missing topology', { ...valid, topology: undefined }],
    ['bad enum', { ...valid, topology: { ...valid.topology, database: 'oracle' } }],
    ['negative users', { ...valid, monthlyActiveUsers: -1 }],
    ['string users', { ...valid, monthlyActiveUsers: '100' }],
    ['bad pattern', { ...valid, trafficPattern: 'wild' }],
    ['injection region', { ...valid, deploymentRegion: 'us-east-1"\n}' }],
    ['bad resources', { ...valid, explicitResources: 'x' }],
    ['bad sku', { ...valid, explicitResources: [{ type: 'compute', sku: 'rds-t4g-micro' }] }],
  ])('rejects %s', (_name, data) => {
    expect(() => parseWorkload(data)).toThrow(UsageError);
  });
});
