import { describe, it, expect } from 'vitest';
import { normalizeProcessCpu } from '../../src/sizing/cpu-normalizer.js';

describe('CPU Normalizer', () => {
  it('should convert 150% CPU to 1.5 cores', () => {
    const res = normalizeProcessCpu(150, 0); // No headroom
    expect(res.observedPercent).toBe(150);
    expect(res.observedCores).toBe(1.5);
    expect(res.requiredCoresWithHeadroom).toBe(1.5);
    expect(res.recommendedMinimumVCPU).toBe(2);
  });

  it('should apply safety headroom correctly', () => {
    const res = normalizeProcessCpu(100, 20); // 1 core, 20% headroom
    expect(res.observedCores).toBe(1);
    expect(res.requiredCoresWithHeadroom).toBe(1.2);
    expect(res.recommendedMinimumVCPU).toBe(2);
  });

  it('should always recommend at least 1 vCPU', () => {
    const res = normalizeProcessCpu(10, 0); // 0.1 cores
    expect(res.requiredCoresWithHeadroom).toBe(0.1);
    expect(res.recommendedMinimumVCPU).toBe(1);
  });

  it('should correctly round up for exact integers if headroom pushes it over', () => {
    const res = normalizeProcessCpu(200, 10); // 2 cores, 10% headroom = 2.2 -> 3
    expect(res.requiredCoresWithHeadroom).toBe(2.2);
    expect(res.recommendedMinimumVCPU).toBe(3);
  });
});
