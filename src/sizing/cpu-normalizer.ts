export interface CpuNormalizationResult {
  observedPercent: number;
  observedCores: number;
  requiredCoresWithHeadroom: number;
  recommendedMinimumVCPU: number;
}

/**
 * Normalizes raw process CPU percentage into cloud vCPU requirements.
 * Note: 'pidusage' reports CPU as a percentage of a single core. 
 * e.g., 200% = 2 full cores utilized.
 * 
 * @param observedCpuPercent - Raw percentage from pidusage (e.g., 150 for 1.5 cores)
 * @param headroomPercent - Safety margin percentage (e.g., 20 for 20% headroom)
 */
export function normalizeProcessCpu(observedCpuPercent: number, headroomPercent: number = 20): CpuNormalizationResult {
  const observedCores = observedCpuPercent / 100;
  
  // Apply safety buffer multiplier
  const multiplier = 1 + (headroomPercent / 100);
  const requiredCoresWithHeadroom = observedCores * multiplier;

  // Cloud providers typically provide vCPUs in integers (1, 2, 4, etc.)
  // We round up to the nearest integer for the minimum required vCPUs
  const recommendedMinimumVCPU = Math.max(1, Math.ceil(requiredCoresWithHeadroom));

  return {
    observedPercent: observedCpuPercent,
    observedCores,
    requiredCoresWithHeadroom,
    recommendedMinimumVCPU
  };
}
