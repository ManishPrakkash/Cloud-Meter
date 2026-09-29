import { describe, it, expect, vi } from 'vitest';
import { findCheapestMatchingEC2 } from '../../src/pricing/ec2-lookup.js';

// Mock the catalog to have a deterministic test environment
vi.mock('../../src/pricing/data/ec2-catalog.js', () => ({
  ec2Catalog: [
    {
      provider: 'aws',
      instanceType: 't4g.micro',
      instanceFamily: 't4g',
      vCPU: 2,
      memoryGiB: 1,
      architecture: ['arm64'],
      region: 'us-east-1',
      pricing: { purchaseOption: 'on-demand', hourlyUSD: 0.0084 }
    },
    {
      provider: 'aws',
      instanceType: 't3.micro',
      instanceFamily: 't3',
      vCPU: 2,
      memoryGiB: 1,
      architecture: ['x86_64'],
      region: 'us-east-1',
      pricing: { purchaseOption: 'on-demand', hourlyUSD: 0.0104 }
    },
    {
      provider: 'aws',
      instanceType: 't3.small',
      instanceFamily: 't3',
      vCPU: 2,
      memoryGiB: 2,
      architecture: ['x86_64'],
      region: 'us-east-1',
      pricing: { purchaseOption: 'on-demand', hourlyUSD: 0.0208 }
    },
    {
      provider: 'aws',
      instanceType: 'c6g.large',
      instanceFamily: 'c6g',
      vCPU: 2,
      memoryGiB: 4,
      architecture: ['arm64'],
      region: 'us-east-1',
      pricing: { purchaseOption: 'on-demand', hourlyUSD: 0.068 }
    }
  ]
}));

describe('EC2 Lookup Engine', () => {
  it('should find the cheapest compatible instance', () => {
    // Requires 1 vCPU, 0.5 GiB RAM
    const rec = findCheapestMatchingEC2(1, 0.5);
    expect(rec).not.toBeNull();
    expect(rec?.instanceType).toBe('t4g.micro'); // cheapest overall
  });

  it('should respect RAM requirements', () => {
    // Requires 1.5 GiB RAM
    const rec = findCheapestMatchingEC2(1, 1.5);
    expect(rec).not.toBeNull();
    expect(rec?.instanceType).toBe('t3.small'); // Needs at least 2 GiB
  });

  it('should respect architecture constraints', () => {
    // Force x86_64
    const rec = findCheapestMatchingEC2(1, 0.5, { architecture: 'x86_64' });
    expect(rec).not.toBeNull();
    expect(rec?.instanceType).toBe('t3.micro');
  });

  it('should return null if no instance matches', () => {
    const rec = findCheapestMatchingEC2(100, 500);
    expect(rec).toBeNull();
  });
});
