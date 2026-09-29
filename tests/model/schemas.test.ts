import { describe, it, expect } from 'vitest';
import {
  ArchitectureModelSchema, checkArchitectureIntegrity, emptyArchitecture, type ArchitectureModel,
} from '../../src/model/architecture.js';
import { AwsPlanSchema, checkPlanIntegrity, type AwsPlan } from '../../src/model/plan.js';
import { EstimateSchema, totalOf, type CostLine } from '../../src/model/estimate.js';
import { WorkloadModelV2Schema } from '../../src/model/workload.js';
import { makeConfidence } from '../../src/model/confidence.js';
import { makeEvidence, componentConfidence } from '../../src/model/evidence.js';
import { exact, range } from '../../src/model/quantity.js';

function validArchitecture(): ArchitectureModel {
  const evidence = makeEvidence({ component: 'database:postgres', kind: 'dep', file: 'package.json', method: 'manifest' });
  return {
    nodes: [
      { id: 'service:api', type: 'service', name: 'api', attrs: { framework: 'nestjs' }, confidence: makeConfidence(0.7), evidence: [] },
      { id: 'database:postgres', type: 'database', name: 'postgres', attrs: { engine: 'postgres' }, confidence: componentConfidence([evidence]), evidence: [evidence.id] },
    ],
    edges: [{ from: 'service:api', to: 'database:postgres', kind: 'sql', attrs: {} }],
    evidence: [evidence],
    coverage: { filesScanned: 10, filesSkipped: 2, parseFailures: 0 },
  };
}

describe('ArchitectureModel', () => {
  it('accepts a valid model and it is internally consistent', () => {
    const model = validArchitecture();
    expect(ArchitectureModelSchema.safeParse(model).success).toBe(true);
    expect(checkArchitectureIntegrity(model)).toEqual([]);
  });

  it('an empty architecture is valid', () => {
    expect(ArchitectureModelSchema.safeParse(emptyArchitecture()).success).toBe(true);
  });

  it('supports several databases / caches / queues as separate nodes', () => {
    const model = validArchitecture();
    model.nodes.push({ id: 'database:mongodb', type: 'database', name: 'mongodb', attrs: {}, confidence: makeConfidence(0.5), evidence: [] });
    model.nodes.push({ id: 'cache:redis', type: 'cache', name: 'redis', attrs: {}, confidence: makeConfidence(0.5), evidence: [] });
    expect(checkArchitectureIntegrity(model)).toEqual([]);
  });

  it('rejects unknown node types, and negative coverage', () => {
    const bad = validArchitecture() as unknown as { nodes: Array<{ type: string }>; coverage: { filesScanned: number } };
    bad.nodes[0].type = 'spaceship';
    expect(ArchitectureModelSchema.safeParse(bad).success).toBe(false);

    const negative = validArchitecture();
    negative.coverage.filesScanned = -1;
    expect(ArchitectureModelSchema.safeParse(negative).success).toBe(false);
  });

  it('flags duplicate nodes, dangling edges and unknown evidence references', () => {
    const model = validArchitecture();
    model.nodes.push({ ...model.nodes[0] });
    model.edges.push({ from: 'service:api', to: 'cache:missing', kind: 'cache', attrs: {} });
    model.edges.push({ from: 'ghost', to: 'database:postgres', kind: 'sql', attrs: {} });
    model.nodes[1].evidence.push('ev_doesnotexist');

    const problems = checkArchitectureIntegrity(model).join('\n');
    expect(problems).toMatch(/Duplicate node id "service:api"/);
    expect(problems).toMatch(/unknown target node/);
    expect(problems).toMatch(/unknown source node/);
    expect(problems).toMatch(/unknown evidence "ev_doesnotexist"/);
  });

  it('flags duplicate evidence ids', () => {
    const model = validArchitecture();
    model.evidence.push({ ...model.evidence[0] });
    expect(checkArchitectureIntegrity(model).join('\n')).toMatch(/Duplicate evidence id/);
  });

  it('node attributes may hold quantities (with provenance)', () => {
    const model = validArchitecture();
    model.nodes[0].attrs.routes = exact(42, 'routes', 'inferred');
    expect(ArchitectureModelSchema.safeParse(model).success).toBe(true);
  });
});

describe('AwsPlan', () => {
  const plan = (): AwsPlan => ({
    scenario: 'balanced',
    region: 'us-east-1',
    resources: [
      { id: 'db', kind: 'database.rds', awsService: 'RDS', config: { engine: 'postgres', class: 'db.t4g.medium' }, dependsOn: [], rationale: 'r' },
      {
        id: 'app', kind: 'compute.fargate', awsService: 'ECS', config: { vcpu: 1, memoryGB: 2 }, dependsOn: ['db'], rationale: 'r',
        count: { min: exact(2, 'tasks', 'default'), typical: range(3, 4, 6, 'tasks', 'inferred'), peak: range(8, 12, 20, 'tasks', 'inferred') },
      },
    ],
  });

  it('accepts a valid plan with min/typical/peak counts', () => {
    expect(AwsPlanSchema.safeParse(plan()).success).toBe(true);
    expect(checkPlanIntegrity(plan())).toEqual([]);
  });

  it('flags duplicate ids and dangling dependencies', () => {
    const p = plan();
    p.resources.push({ ...p.resources[0] });
    p.resources[1].dependsOn.push('nope');
    const problems = checkPlanIntegrity(p).join('\n');
    expect(problems).toMatch(/Duplicate resource id "db"/);
    expect(problems).toMatch(/unknown resource "nope"/);
  });
});

describe('Estimate', () => {
  const line = (id: string, low: number, expected: number, high: number): CostLine => ({
    resourceId: id, dimension: 'vCPU-hours', usage: exact(730, 'hours', 'default'), unitPriceUSD: 0.04,
    usd: range(low, expected, high, 'USD/month', 'inferred'), formulaId: 'fargate.vcpu.v1',
  });

  it('totals lines and keeps the uncertainty (bounds add up)', () => {
    const total = totalOf([line('a', 10, 20, 40), line('b', 1, 2, 3)]);
    expect([total.low, total.expected, total.high]).toEqual([11, 22, 43]);
  });

  it('an estimate with no lines totals zero', () => {
    expect(totalOf([]).expected).toBe(0);
  });

  it('validates a complete estimate and rejects a non-USD currency', () => {
    const lines = [line('a', 1, 2, 3)];
    const conf = makeConfidence(0.6);
    const estimate = {
      scenario: 'balanced', lines, total: totalOf(lines),
      pricing: { source: 'snapshot', snapshotId: '2026-09-01', region: 'us-east-1', currency: 'USD' as const, stale: false },
      confidence: { architecture: conf, workload: conf, mapping: conf, pricing: conf, overall: conf },
    };
    expect(EstimateSchema.safeParse(estimate).success).toBe(true);
    expect(EstimateSchema.safeParse({ ...estimate, pricing: { ...estimate.pricing, currency: 'EUR' } }).success).toBe(false);
  });

  it('rejects negative unit prices', () => {
    const bad = { ...line('a', 1, 2, 3), unitPriceUSD: -1 };
    expect(EstimateSchema.shape.lines.element.safeParse(bad).success).toBe(false);
  });
});

describe('WorkloadModelV2', () => {
  it('accepts a workload with only the fields the user knows', () => {
    const result = WorkloadModelV2Schema.safeParse({
      region: 'us-east-1', tier: 'production', trafficShape: 'business-hours',
      inputs: { mau: exact(700_000, 'users/month', 'user') },
    });
    expect(result.success).toBe(true);
  });

  it('rejects unknown tiers and shapes', () => {
    const base = { region: 'us-east-1', inputs: {} };
    expect(WorkloadModelV2Schema.safeParse({ ...base, tier: 'gold', trafficShape: 'steady' }).success).toBe(false);
    expect(WorkloadModelV2Schema.safeParse({ ...base, tier: 'production', trafficShape: 'random' }).success).toBe(false);
  });

  it('rejects an input quantity whose bounds are out of order', () => {
    const result = WorkloadModelV2Schema.safeParse({
      region: 'us-east-1', tier: 'production', trafficShape: 'steady',
      inputs: { mau: { low: 5, expected: 1, high: 3, unit: 'users/month', source: 'user' } },
    });
    expect(result.success).toBe(false);
  });
});
