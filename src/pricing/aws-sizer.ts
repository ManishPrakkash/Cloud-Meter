import type { WorkloadModel } from '../types.js';

export interface SizedResource {
  type: 'compute' | 'database';
  sku: string;
  isSpikey: boolean;
}

function hasComputeNeed(topology: WorkloadModel['topology']): boolean {
  return topology.hasServerRuntime || topology.framework !== 'unknown';
}

function hasDatabaseNeed(topology: WorkloadModel['topology']): boolean {
  return topology.database !== 'unknown' && topology.database !== 'sqlite';
}

export function determineAWSTopology(workload: WorkloadModel): SizedResource[] {
  if (workload.sizingApproach === 'resource-based' && workload.explicitResources?.length) {
    return workload.explicitResources.map((resource) => ({
      type: resource.type,
      sku: resource.sku,
      isSpikey: workload.trafficPattern === 'spikey',
    }));
  }

  const resources: SizedResource[] = [];
  const { topology, monthlyActiveUsers, trafficPattern } = workload;
  const isHighTraffic = monthlyActiveUsers >= 10000;
  const isSpikey = trafficPattern === 'spikey';

  if (hasComputeNeed(topology)) {
    resources.push({
      type: 'compute',
      sku: isHighTraffic ? 'fargate-small' : 'fargate-micro',
      isSpikey,
    });
  }

  if (hasDatabaseNeed(topology)) {
    if (topology.database === 'mongodb') {
      resources.push({
        type: 'database',
        // DocumentDB has no micro tier; db.t4g.medium is its smallest supported burstable class.
        sku: 'docdb-t4g-medium',
        isSpikey,
      });
    } else {
      resources.push({
        type: 'database',
        sku: isHighTraffic ? 'rds-t4g-medium' : 'rds-t4g-micro',
        isSpikey,
      });
    }
  }

  return resources;
}
