import { ec2Catalog, EC2InstanceSpec } from './data/ec2-catalog.js';

export interface EC2LookupOptions {
  region?: string;
  architecture?: 'x86_64' | 'arm64';
  purchaseOption?: 'on-demand';
}

export function findCheapestMatchingEC2(
  requiredVCPU: number,
  requiredRAMGiB: number,
  options?: EC2LookupOptions
): EC2InstanceSpec | null {
  const region = options?.region || 'us-east-1';
  const purchaseOption = options?.purchaseOption || 'on-demand';

  // 1. Filter Compatible Instances
  const compatible = ec2Catalog.filter(instance => {
    // Check Compute and Memory
    if (instance.vCPU < requiredVCPU) return false;
    if (instance.memoryGiB < requiredRAMGiB) return false;

    // Check Region
    if (instance.region !== region) return false;

    // Check Pricing/Purchase Option
    if (instance.pricing.purchaseOption !== purchaseOption) return false;

    // Check Architecture constraint
    if (options?.architecture) {
      // e.g., if we require arm64, the instance architecture list must include arm64
      if (!instance.architecture.includes(options.architecture)) {
        return false;
      }
    }

    return true;
  });

  if (compatible.length === 0) {
    return null;
  }

  // 2. Sort by Cost (Hourly USD)
  // We slice to avoid mutating the original array, though filter already returns a new array
  const sorted = compatible.sort((a, b) => a.pricing.hourlyUSD - b.pricing.hourlyUSD);

  // 3. Return the cheapest
  return sorted[0];
}
