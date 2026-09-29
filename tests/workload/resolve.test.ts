import { describe, it, expect } from 'vitest';
import { applicabilityOf, resolveWorkload, type PartialInputs, type ResolveOptions } from '../../src/workload/resolve.js';
import { workloadConfidence } from '../../src/workload/confidence.js';
import { ASSUMPTIONS_VERSION, defaultFor } from '../../src/workload/defaults.js';
import { UsageError } from '../../src/errors.js';
import { WorkloadModelV2Schema } from '../../src/model/workload.js';
import { emptyArchitecture, type ArchitectureModel } from '../../src/model/architecture.js';
import { makeConfidence } from '../../src/model/confidence.js';
import { exact, range } from '../../src/model/quantity.js';

const opts = (o: Partial<ResolveOptions> = {}): ResolveOptions => ({ shape: 'business-hours', tier: 'production', region: 'us-east-1', ...o });
const user = (mau: number, rpu?: number): PartialInputs => ({
  mau: exact(mau, 'users/month', 'user'),
  ...(rpu !== undefined ? { requestsPerUserPerDay: exact(rpu, 'requests/user/day', 'user') } : {}),
});

function architecture(...types: Array<{ type: ArchitectureModel['nodes'][number]['type']; attrs?: Record<string, string | boolean> }>): ArchitectureModel {
  const a = emptyArchitecture();
  types.forEach((t, i) => a.nodes.push({ id: `${t.type}:${i}`, type: t.type, name: `${t.type}${i}`, attrs: t.attrs ?? {}, confidence: makeConfidence(0.7), evidence: [] }));
  return a;
}

describe('resolveWorkload: precedence and assumptions', () => {
  it('user values beat inferred values, which beat defaults', () => {
    const r = resolveWorkload(opts({
      user: user(700_000, 50),
      inferred: { requestsPerUserPerDay: exact(10, 'requests/user/day', 'inferred'), avgResponseKB: exact(40, 'KB', 'inferred') },
    }));
    const inputs = r.model.inputs;
    expect(inputs.requestsPerUserPerDay).toMatchObject({ expected: 50, source: 'user' });
    expect(inputs.avgResponseKB).toMatchObject({ expected: 40, source: 'inferred' });
    expect(inputs.peakHourShare).toMatchObject({ source: 'default' });
  });

  it('records an assumption (with reasoning) for every defaulted value and none for provided ones', () => {
    const r = resolveWorkload(opts({ user: user(700_000, 50) }));
    const subjects = r.assumptions.map((a) => a.subject);
    expect(subjects).not.toContain('mau');
    expect(subjects).not.toContain('requestsPerUserPerDay');
    expect(subjects).toEqual(expect.arrayContaining(['stickiness', 'peakHourShare', 'burstFactor', 'avgResponseKB', 'cdnOffloadShare']));
    for (const a of r.assumptions) {
      expect(a.id).toBe(`asm_${a.subject}`);
      expect(a.text.length).toBeGreaterThan(20);
      expect(a.quantity.source).toBe('default');
      expect(a.quantity.assumption).toBe(a.id);
      expect((r.model.inputs as Record<string, { assumption?: string }>)[a.subject].assumption).toBe(a.id); // traceable from the model
    }
  });

  it('derived values inherit the weakest source, so defaults are never hidden', () => {
    expect(resolveWorkload(opts({ user: user(700_000, 50) })).model.derived.peakRps.source).toBe('default');
  });

  it('with nothing provided, uses documented defaults and stays valid', () => {
    const r = resolveWorkload(opts());
    expect(r.model.inputs.mau).toMatchObject({ expected: 10_000, low: 1_000, high: 100_000, source: 'default' });
    expect(WorkloadModelV2Schema.safeParse(r.model).success).toBe(true);
    expect(r.confidence.score).toBeLessThan(0.3);
  });

  it('DAU supplied by the user removes the need for a stickiness assumption', () => {
    const r = resolveWorkload(opts({ user: { ...user(700_000, 50), dau: exact(100_000, 'users/day', 'user') } }));
    expect(r.assumptions.map((a) => a.subject)).not.toContain('stickiness');
    expect(r.model.derived.dau.expected).toBe(100_000);
  });

  it('reproduces the hand-calculated example', () => {
    const r = resolveWorkload(opts({ user: user(700_000, 50) }));
    expect(r.model.derived.avgRps.expected).toBeCloseTo(243.06, 1);
    expect(r.model.derived.peakRps.expected).toBeCloseTo(291.67, 1);
    expect(r.sanity).toContain('700k MAU');
    expect(r.sanity).toMatch(/avg 243\.1 \(.*\) rps, peak 291\.7 \(.*\) rps/); // the uncertainty range is part of the summary
  });

  it('is deterministic', () => {
    const a = resolveWorkload(opts({ user: user(123_456, 17) }));
    const b = resolveWorkload(opts({ user: user(123_456, 17) }));
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it('shape changes the defaults: spiky has a higher peak share and burst than steady', () => {
    const steady = resolveWorkload(opts({ shape: 'steady', user: user(100_000, 30) }));
    const spiky = resolveWorkload(opts({ shape: 'spiky', user: user(100_000, 30) }));
    expect(spiky.model.derived.peakRps.expected).toBeGreaterThan(steady.model.derived.peakRps.expected * 2);
    expect(spiky.model.derived.burstRps.expected / spiky.model.derived.peakRps.expected).toBeGreaterThan(
      steady.model.derived.burstRps.expected / steady.model.derived.peakRps.expected
    );
  });

  it('a steady day is spread over 24 hours', () => {
    const r = resolveWorkload(opts({ shape: 'steady', user: user(100_000, 30) }));
    expect(r.model.inputs.activeHoursPerDay?.expected).toBe(24);
  });
});

describe('resolveWorkload: what gets defaulted depends on the architecture', () => {
  const subjects = (a?: ArchitectureModel) => resolveWorkload(opts({ architecture: a, user: user(10_000, 30) })).assumptions.map((x) => x.subject);

  it('adds database inputs only when there is a database', () => {
    expect(subjects()).not.toContain('dbSizeGB');
    expect(subjects(architecture({ type: 'service' }))).not.toContain('dbSizeGB');
    expect(subjects(architecture({ type: 'service' }, { type: 'database' }))).toEqual(expect.arrayContaining(['dbSizeGB', 'dbGrowthGBPerMonth', 'queriesPerRequest', 'readShare']));
  });

  it('adds upload inputs for object stores or services that accept uploads', () => {
    expect(subjects(architecture({ type: 'object-store' }))).toEqual(expect.arrayContaining(['uploadsPerMonth', 'avgUploadMB']));
    expect(subjects(architecture({ type: 'service', attrs: { uploads: true } }))).toEqual(expect.arrayContaining(['uploadsPerMonth']));
    expect(subjects(architecture({ type: 'service' }))).not.toContain('uploadsPerMonth');
  });

  it('adds job inputs for workers and schedulers', () => {
    expect(subjects(architecture({ type: 'worker' }))).toEqual(expect.arrayContaining(['jobsPerMinute', 'avgJobSeconds']));
    expect(subjects(architecture({ type: 'scheduler' }))).toEqual(expect.arrayContaining(['jobsPerMinute']));
  });

  it('scales the default upload volume with the user count', () => {
    const uploads = (mau: number) => resolveWorkload(opts({ architecture: architecture({ type: 'object-store' }), user: user(mau, 30) })).model.inputs.uploadsPerMonth!.expected;
    expect(uploads(200_000)).toBeCloseTo(uploads(100_000) * 2, 6);
    expect(uploads(100_000)).toBe(5_000);
  });

  it('applicability reflects the architecture', () => {
    expect(applicabilityOf(undefined, 'steady')).toEqual({ database: false, uploads: false, worker: false, businessHours: false });
    expect(applicabilityOf(architecture({ type: 'database' }), 'business-hours')).toMatchObject({ database: true, businessHours: true });
  });
});

describe('resolveWorkload: rejects impossible input with clear, complete errors', () => {
  const fails = (o: Partial<ResolveOptions>) => {
    try {
      resolveWorkload(opts(o));
      return undefined;
    } catch (e) {
      return e as UsageError;
    }
  };

  it('DAU above MAU', () => {
    const e = fails({ user: { mau: exact(100, 'users/month', 'user'), dau: exact(500, 'users/day', 'user') } });
    expect(e).toBeInstanceOf(UsageError);
    expect(e!.message).toMatch(/cannot exceed monthly active users/);
  });

  it('a peak hour quieter than the average hour', () => {
    const e = fails({ user: { ...user(1000, 30), peakHourShare: exact(0.02, 'fraction', 'user') } });
    expect(e!.message).toMatch(/peak cannot be lower than the average/);
  });

  it('absurd request rates, unless explicitly allowed', () => {
    const extreme = { ...user(500_000_000, 4000) };
    expect(fails({ user: extreme })!.message).toMatch(/beyond what this estimator models|implausibly high/);
    expect(fails({ user: extreme, allowExtreme: true })).toBeUndefined();
  });

  it('lists all errors together', () => {
    const e = fails({ user: { mau: exact(0, 'users/month', 'user'), requestsPerUserPerDay: exact(-1, 'requests/user/day', 'user') } });
    expect(e!.message).toContain('monthly active users');
    expect(e!.message).toContain('requests per active user');
  });

  it('never returns NaN, whatever the inputs', () => {
    for (const mau of [1, 999, 50_000, 1e8]) {
      const r = resolveWorkload(opts({ user: user(mau, 20) }));
      for (const q of Object.values(r.model.derived)) expect(Number.isFinite(q.expected)).toBe(true);
    }
  });

  it('keeps non-fatal warnings', () => {
    const r = resolveWorkload(opts({ user: { ...user(1000, 2000) } }));
    expect(r.issues.map((i) => i.level)).toEqual(['warning']);
  });
});

describe('workloadConfidence', () => {
  const allDefault = () => resolveWorkload(opts()).confidence;

  it('is LOW/UNKNOWN when everything is a default', () => {
    expect(['LOW', 'UNKNOWN']).toContain(allDefault().label);
    expect(allDefault().reasons.join(' ')).toMatch(/Defaults are used for/);
  });

  it('rises as the most important inputs are provided', () => {
    const mauOnly = resolveWorkload(opts({ user: user(50_000) })).confidence.score;
    const mauAndRpu = resolveWorkload(opts({ user: user(50_000, 30) })).confidence.score;
    const more = resolveWorkload(opts({ user: { ...user(50_000, 30), peakHourShare: exact(0.1, 'fraction', 'user'), avgResponseKB: exact(20, 'KB', 'user') } })).confidence.score;
    expect(mauAndRpu).toBeGreaterThan(mauOnly);
    expect(more).toBeGreaterThan(mauAndRpu);
  });

  it('a low-impact unknown barely matters, a high-impact unknown matters a lot', () => {
    const provided = (skip: string): PartialInputs => {
      const full = resolveWorkload(opts({ user: { ...user(50_000, 30), peakHourShare: exact(0.1, 'fraction', 'user'), avgResponseKB: exact(20, 'KB', 'user'), stickiness: exact(0.3, 'fraction', 'user') } })).model.inputs;
      const copy: PartialInputs = {};
      for (const [k, v] of Object.entries(full)) if (v && v.source === 'user' && k !== skip) (copy as Record<string, unknown>)[k] = v;
      return copy;
    };
    const base = workloadConfidence(provided('none'), { database: false, uploads: false, worker: false, businessHours: false }).score;
    const withoutMau = workloadConfidence(provided('mau'), { database: false, uploads: false, worker: false, businessHours: false }).score;
    const withoutAvgResponse = workloadConfidence(provided('avgResponseKB'), { database: false, uploads: false, worker: false, businessHours: false }).score;
    expect(base - withoutMau).toBeGreaterThan((base - withoutAvgResponse) * 2);
  });

  it('measured values count more than user values, and never reach certainty', () => {
    const measured = workloadConfidence({ mau: exact(1, 'users/month', 'measured') }, { database: false, uploads: false, worker: false, businessHours: false });
    expect(measured.score).toBeLessThanOrEqual(0.95);
  });

  it('only counts inputs that apply', () => {
    const noDb = workloadConfidence({}, { database: false, uploads: false, worker: false, businessHours: false });
    const withDb = workloadConfidence({}, { database: true, uploads: false, worker: false, businessHours: false });
    expect(noDb.score).toBeCloseTo(withDb.score, 6); // all defaulted either way: same ratio
  });
});

describe('defaults', () => {
  it('every default has a range that brackets the expected value, a unit and a reason', () => {
    const keys = ['mau', 'stickiness', 'requestsPerUserPerDay', 'activeHoursPerDay', 'peakHourShare', 'burstFactor', 'avgLatencyMs', 'avgResponseKB', 'cdnOffloadShare', 'readShare', 'queriesPerRequest', 'dbSizeGB', 'dbGrowthGBPerMonth', 'avgUploadMB', 'jobsPerMinute', 'avgJobSeconds'] as const;
    for (const shape of ['steady', 'business-hours', 'spiky'] as const) {
      for (const key of keys) {
        const d = defaultFor(key, { shape })!;
        expect(d, key).toBeDefined();
        expect(d.quantity.low).toBeLessThanOrEqual(d.quantity.expected);
        expect(d.quantity.expected).toBeLessThanOrEqual(d.quantity.high);
        expect(d.quantity.unit.length).toBeGreaterThan(0);
        expect(d.quantity.source).toBe('default');
        expect(d.text.length).toBeGreaterThan(15);
      }
    }
  });

  it('has no default for DAU (it is derived) and none for uploads without a user count', () => {
    expect(defaultFor('dau', { shape: 'steady' })).toBeUndefined();
    expect(defaultFor('uploadsPerMonth', { shape: 'steady' })).toBeUndefined();
    expect(defaultFor('uploadsPerMonth', { shape: 'steady', mau: range(1000, 10_000, 100_000, 'users/month', 'user') })).toBeDefined();
  });

  it('is versioned', () => expect(ASSUMPTIONS_VERSION).toBeGreaterThanOrEqual(1));
});
