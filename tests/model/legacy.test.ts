import { describe, it, expect } from 'vitest';
import { migrateLegacyWorkload } from '../../src/model/legacy.js';
import { ArchitectureModelSchema, checkArchitectureIntegrity } from '../../src/model/architecture.js';
import { WorkloadModelV2Schema } from '../../src/model/workload.js';
import type { WorkloadModel } from '../../src/types.js';

function legacy(overrides: Partial<WorkloadModel> = {}, topology: Partial<WorkloadModel['topology']> = {}): WorkloadModel {
  return {
    topology: { framework: 'express', orm: 'prisma', database: 'postgres', confidenceScore: 100, hasServerRuntime: true, ...topology },
    isTopologyOverridden: false,
    sizingApproach: 'traffic-based',
    monthlyActiveUsers: 50000,
    trafficPattern: 'steady',
    deploymentRegion: 'us-east-1',
    cloudProvider: 'aws',
    ...overrides,
  };
}

describe('migrateLegacyWorkload (v1 -> v2)', () => {
  it('produces valid, consistent V2 models', () => {
    const { architecture, workload } = migrateLegacyWorkload(legacy());
    expect(ArchitectureModelSchema.safeParse(architecture).success).toBe(true);
    expect(checkArchitectureIntegrity(architecture)).toEqual([]);
    expect(WorkloadModelV2Schema.safeParse(workload).success).toBe(true);
  });

  it('maps the app and database to nodes joined by a SQL edge', () => {
    const { architecture } = migrateLegacyWorkload(legacy());
    expect(architecture.nodes.map((n) => n.id)).toEqual(['service:app', 'database:postgres']);
    expect(architecture.edges).toEqual([{ from: 'service:app', to: 'database:postgres', kind: 'sql', attrs: {} }]);
    expect(architecture.nodes[0].attrs).toMatchObject({ framework: 'express', orm: 'prisma' });
  });

  it('records where the information came from, without claiming certainty', () => {
    const { architecture } = migrateLegacyWorkload(legacy());
    expect(architecture.evidence.every((e) => e.method === 'legacy' && e.file === '.cloud-meter/workload.json')).toBe(true);
    expect(architecture.nodes.every((n) => n.confidence.score < 0.95)).toBe(true);
  });

  it('treats user-corrected topologies as user evidence', () => {
    const { architecture } = migrateLegacyWorkload(legacy({ isTopologyOverridden: true }));
    expect(architecture.evidence.every((e) => e.method === 'user')).toBe(true);
    expect(architecture.nodes[0].confidence.label).toBe('HIGH');
  });

  it('carries MAU as a user-provided quantity and maps spikey -> spiky', () => {
    const { workload } = migrateLegacyWorkload(legacy({ trafficPattern: 'spikey' }));
    expect(workload.trafficShape).toBe('spiky');
    expect(workload.inputs.mau).toMatchObject({ expected: 50000, low: 50000, high: 50000, source: 'user', unit: 'users/month' });
    expect(workload.region).toBe('us-east-1');
  });

  it('does not invent MAU for resource-based workloads, and keeps the explicit SKUs', () => {
    const explicit = [{ type: 'compute' as const, sku: 'fargate-small' }];
    const result = migrateLegacyWorkload(legacy({ sizingApproach: 'resource-based', monthlyActiveUsers: 0, explicitResources: explicit }));
    expect(result.workload.inputs.mau).toBeUndefined();
    expect(result.explicitResources).toEqual(explicit);
  });

  it('an app without a database has no database node and no edge', () => {
    const { architecture } = migrateLegacyWorkload(legacy({}, { database: 'unknown' }));
    expect(architecture.nodes.map((n) => n.type)).toEqual(['service']);
    expect(architecture.edges).toEqual([]);
  });

  it('a database-only workload has no service node and no edge', () => {
    const { architecture } = migrateLegacyWorkload(legacy({}, { framework: 'unknown', hasServerRuntime: false }));
    expect(architecture.nodes.map((n) => n.type)).toEqual(['database']);
    expect(architecture.edges).toEqual([]);
  });

  it('an empty workload yields an empty (but valid) architecture', () => {
    const { architecture } = migrateLegacyWorkload(legacy({}, { framework: 'unknown', database: 'unknown', hasServerRuntime: false }));
    expect(architecture.nodes).toEqual([]);
    expect(ArchitectureModelSchema.safeParse(architecture).success).toBe(true);
  });

  it('does not mutate its input', () => {
    const input = legacy();
    const snapshot = JSON.stringify(input);
    migrateLegacyWorkload(input);
    expect(JSON.stringify(input)).toBe(snapshot);
  });
});
