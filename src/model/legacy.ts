import type { WorkloadModel } from '../types.js';
import { type ArchitectureModel, type ArchitectureNode, emptyArchitecture } from './architecture.js';
import { type Evidence, componentConfidence, makeEvidence } from './evidence.js';
import { exact } from './quantity.js';
import type { WorkloadModelV2 } from './workload.js';

export interface MigratedWorkload {
  architecture: ArchitectureModel;
  workload: WorkloadModelV2;
  /** Explicit SKUs chosen with `--sizing resource-based`; consumed by the plan builder later. */
  explicitResources: NonNullable<WorkloadModel['explicitResources']>;
}

const LEGACY_FILE = '.cloud-meter/workload.json';

/**
 * Converts the v1 workload profile (three enums + MAU) into the V2 Architecture and Workload models.
 * Nothing is invented: only what the v1 file states becomes a node or a `user`-sourced quantity, and
 * the evidence records say the information came from the legacy file.
 */
export function migrateLegacyWorkload(legacy: WorkloadModel): MigratedWorkload {
  const architecture = emptyArchitecture();
  const method = legacy.isTopologyOverridden ? 'user' : 'legacy';

  const addNode = (node: Omit<ArchitectureNode, 'confidence' | 'evidence'>, evidence: Evidence): void => {
    architecture.evidence.push(evidence);
    architecture.nodes.push({ ...node, confidence: componentConfidence([evidence]), evidence: [evidence.id] });
  };

  const { framework, orm, database, hasServerRuntime } = legacy.topology;

  if (hasServerRuntime || framework !== 'unknown') {
    addNode(
      {
        id: 'service:app',
        type: 'service',
        name: framework === 'unknown' ? 'app' : framework,
        attrs: { framework, orm },
      },
      makeEvidence({
        component: 'service:app',
        kind: 'legacy-topology',
        file: LEGACY_FILE,
        method,
        note: `framework=${framework}, orm=${orm}`,
      })
    );
  }

  if (database !== 'unknown') {
    addNode(
      { id: `database:${database}`, type: 'database', name: database, attrs: { engine: database } },
      makeEvidence({
        component: `database:${database}`,
        kind: 'legacy-topology',
        file: LEGACY_FILE,
        method,
        note: `database=${database}`,
      })
    );
    if (architecture.nodes.some((n) => n.id === 'service:app')) {
      architecture.edges.push({ from: 'service:app', to: `database:${database}`, kind: 'sql', attrs: {} });
    }
  }

  const workload: WorkloadModelV2 = {
    region: legacy.deploymentRegion,
    // v1 had no availability notion; "production" matches what its Terraform assumed (two AZs, NAT).
    tier: 'production',
    trafficShape: legacy.trafficPattern === 'spikey' ? 'spiky' : 'steady',
    inputs: {},
    derived: {},
  };

  if (legacy.sizingApproach === 'traffic-based' && legacy.monthlyActiveUsers > 0) {
    workload.inputs.mau = exact(legacy.monthlyActiveUsers, 'users/month', 'user');
  }

  return { architecture, workload, explicitResources: legacy.explicitResources ?? [] };
}
