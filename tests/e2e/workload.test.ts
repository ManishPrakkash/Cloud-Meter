import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeProject, expressPrismaPostgres } from '../helpers/project.js';
import { readArtifact } from '../../src/persist/store.js';
import { WORKLOAD_V2_DEF } from '../../src/workload/store.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BIN = path.join(ROOT, 'src', 'bin.ts');
const STACK_TRACE = /\n\s+at .+\(.+:\d+:\d+\)/;

function cli(args: string[]) {
  const result = spawnSync(process.execPath, ['--import', 'tsx', BIN, ...args], {
    cwd: ROOT,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 90_000,
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0', CLOUD_METER_DEBUG: '', GEMINI_API_KEY: '' },
  });
  return { code: result.status, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

let base: string;
let seq = 0;

/** A fresh copy of the sample project so each test starts without any saved state. */
function freshProject(): string {
  const dir = path.join(base, `app-${seq++}`);
  fs.cpSync(path.join(base, 'template'), dir, { recursive: true });
  return dir;
}

beforeAll(async () => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-meter-e2e-workload-'));
  await writeProject(path.join(base, 'template'), expressPrismaPostgres());
});

afterAll(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('estimate: workload model output', () => {
  it('--json contains the workload model, derived traffic, assumptions and confidence', () => {
    const dir = freshProject();
    const r = cli(['estimate', dir, '--ci', '--mau', '700k', '--requests-per-user', '50', '--json']);
    expect(r.code).toBe(0);

    const out = JSON.parse(r.stdout);
    const wm = out.workloadModel;
    expect(wm.model.inputs.mau).toMatchObject({ expected: 700_000, source: 'user' });
    expect(wm.model.derived.peakRps.expected).toBeCloseTo(291.67, 1); // hand-calculated in the unit tests
    expect(wm.model.derived.avgRps.expected).toBeCloseTo(243.06, 1);
    expect(wm.confidence.label).toBe('LOW');
    expect(wm.assumptions.length).toBeGreaterThan(5);
    expect(wm.assumptions.every((a: { quantity: { source: string } }) => a.quantity.source === 'default')).toBe(true);
    expect(wm.assumptionsVersion).toBeGreaterThanOrEqual(1);
    expect(out.warnings.join(' ')).toMatch(/Sizing still uses simple user-count tiers/);
    expect(out.workload.monthlyActiveUsers).toBe(700_000); // legacy model unchanged
  });

  it('the terminal output shows the traffic in plain terms, the assumptions, and an honest confidence', () => {
    const dir = freshProject();
    const r = cli(['estimate', dir, '--ci', '--mau', '50k', '--requests-per-user', '30']);
    expect(r.code).toBe(0);
    expect(r.stdout).toMatch(/50k MAU x 30 requests\/user\/day => avg .* rps, peak .* rps/);
    expect(r.stdout).toContain('Workload confidence: LOW');
    expect(r.stdout).toMatch(/Assumptions \(\d+ values not provided, defaults used\)/);
    expect(r.stdout).toMatch(/share of daily traffic in the busiest hour: 12%/);
    expect(r.stdout).toMatch(/does not size resources yet/);
  });

  it('saves the workload with its provenance next to the legacy file, and it reads back', async () => {
    const dir = freshProject();
    expect(cli(['estimate', dir, '--ci', '--mau', '50k', '--requests-per-user', '30', '--shape', 'spiky', '--tier', 'high-availability', '--region', 'eu-central-1']).code).toBe(0);

    expect(fs.existsSync(path.join(dir, '.cloud-meter', 'workload.json'))).toBe(true);
    const v2 = await readArtifact(WORKLOAD_V2_DEF, path.join(dir, '.cloud-meter', 'workload.v2.json'));
    expect(v2.status).toBe('ok');
    if (v2.status !== 'ok') return;
    expect(v2.data.model).toMatchObject({ region: 'eu-central-1', tier: 'high-availability', trafficShape: 'spiky' });
    expect(v2.data.assumptions.length).toBeGreaterThan(0);
    expect(v2.data.confidence.score).toBeLessThanOrEqual(0.95);
  });

  it('`generate` still works from the legacy file that estimate writes', () => {
    const dir = freshProject();
    expect(cli(['estimate', dir, '--ci', '--mau', '50k']).code).toBe(0);
    expect(cli(['generate', dir]).code).toBe(0);
  });

  it('a higher request rate raises the derived load (and only the load: the price is still the simple tier)', () => {
    const peak = (rpu: string) => JSON.parse(cli(['estimate', freshProject(), '--ci', '--mau', '50k', '--requests-per-user', rpu, '--json']).stdout).workloadModel.model.derived.peakRps.expected;
    expect(peak('60') / peak('30')).toBeCloseTo(2, 6);
  });
});

describe('estimate: the expanded flags', () => {
  it.each([
    ['--shape', 'spiky'], ['--shape', 'business-hours'], ['--tier', 'development'], ['--tier', 'mission-critical'],
  ])('accepts %s %s', (flag, value) => {
    expect(cli(['estimate', freshProject(), '--ci', '--mau', '1000', flag, value, '--json']).code).toBe(0);
  });

  it.each([
    [['--requests-per-user', 'abc'], /Invalid value for --requests-per-user/],
    [['--requests-per-user', '0'], /Invalid value for --requests-per-user/],
    [['--requests-per-user', '-3'], /Invalid value for --requests-per-user/],
    [['--shape', 'bursty'], /Invalid value for --shape/],
    [['--tier', 'gold'], /Invalid value for --tier/],
    [['--pattern', 'steady', '--shape', 'spiky'], /conflicts with --shape/],
    [['--requests-per-user', '9000'], /implausibly high/],
    [['--workload', '/definitely/not/here.json'], /Cannot read workload file/],
  ])('rejects %j with exit 2, a clear message, no stack trace and no files written', (flags, message) => {
    const dir = freshProject();
    const r = cli(['estimate', dir, '--ci', '--mau', '1000', ...(flags as string[])]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(message as RegExp);
    expect(r.stderr).not.toMatch(STACK_TRACE);
    expect(fs.existsSync(path.join(dir, '.cloud-meter', 'workload.json'))).toBe(false);
    expect(fs.existsSync(path.join(dir, '.cloud-meter', 'workload.v2.json'))).toBe(false);
  });

  it('--allow-extreme turns "implausibly high" into a warning', () => {
    const r = cli(['estimate', freshProject(), '--ci', '--mau', '1000', '--requests-per-user', '9000', '--allow-extreme', '--json']);
    expect(r.code).toBe(0);
    expect(JSON.parse(r.stdout).warnings.join(' ')).toMatch(/implausibly high/);
  });

  it('--infer runs with no inputs at all, and says the confidence is low', () => {
    const r = cli(['estimate', freshProject(), '--ci', '--infer', '--json']);
    expect(r.code).toBe(0);
    const wm = JSON.parse(r.stdout).workloadModel;
    expect(wm.model.inputs.mau.source).toBe('default');
    expect(wm.confidence.score).toBeLessThan(0.3);
  });

  it('--infer --json works cleanly without --ci and does not pollute stdout', () => {
    const r = cli(['estimate', freshProject(), '--infer', '--json']);
    expect(r.code).toBe(0);
    const wm = JSON.parse(r.stdout).workloadModel;
    expect(wm.model.inputs.mau.source).toBe('default');
  });

  it('--workload works without --ci or prompts', () => {
    const dir = freshProject();
    const file = path.join(dir, 'expert-no-ci.json');
    fs.writeFileSync(file, JSON.stringify({ inputs: { mau: 25_000 } }));
    const r = cli(['estimate', dir, '--workload', file]);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('AWS Cost Estimate');
  });

  it('still requires --mau in CI when nothing else provides it', () => {
    const r = cli(['estimate', freshProject(), '--ci']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/--mau is required/);
    expect(r.stderr).toMatch(/--infer/);
  });

  it('accepts human-friendly numbers for --mau', () => {
    const r = cli(['estimate', freshProject(), '--ci', '--mau', '1.5m', '--json']);
    expect(r.code).toBe(0);
    expect(JSON.parse(r.stdout).workload.monthlyActiveUsers).toBe(1_500_000);
  });
});

describe('estimate --workload (Expert mode)', () => {
  const writeWorkload = (dir: string, content: object | string) => {
    const file = path.join(dir, 'expert.json');
    fs.writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content));
    return file;
  };

  it('reads values and ranges from a file and carries the ranges into the derived traffic', () => {
    const dir = freshProject();
    const file = writeWorkload(dir, {
      region: 'eu-west-1', tier: 'high-availability', shape: 'business-hours',
      inputs: { mau: 700_000, requestsPerUserPerDay: { low: 20, expected: 50, high: 80 }, peakHourShare: { low: 0.1, expected: 0.14, high: 0.2 }, cdnOffloadShare: 0.5 },
    });
    const r = cli(['estimate', dir, '--ci', '--workload', file, '--json']);
    expect(r.code).toBe(0);
    const wm = JSON.parse(r.stdout).workloadModel;
    expect(wm.model.region).toBe('eu-west-1');
    expect(wm.model.derived.peakRps.expected).toBeCloseTo((175_000 * 50 * 0.14) / 3600, 6);
    expect(wm.model.derived.peakRps.low).toBeLessThan(wm.model.derived.peakRps.high);
    expect(wm.assumptions.map((a: { subject: string }) => a.subject)).not.toContain('peakHourShare');
    expect(wm.model.derived.egressGBPerMonth.expected).toBeCloseTo((175_000 * 50 * 30 * 15) / 1e6 * 0.5, 4);
  });

  it.each([
    ['unknown key (typo)', { inputs: { maus: 5 } }, /Unrecognized key/i],
    ['unordered range', { inputs: { mau: { low: 9, expected: 5, high: 10 } } }, /"mau"/],
    ['DAU above MAU', { inputs: { mau: 100, dau: 500 } }, /cannot exceed monthly active users/],
    ['peak hour below the average hour', { inputs: { mau: 1000, activeHoursPerDay: 10, peakHourShare: 0.02 } }, /peak cannot be lower than the average/],
    ['not JSON', '{oops', /not valid JSON/],
  ])('rejects a file with %s (exit 2)', (_name, content, message) => {
    const dir = freshProject();
    const r = cli(['estimate', dir, '--ci', '--workload', writeWorkload(dir, content)]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(message as RegExp);
    expect(r.stderr).not.toMatch(STACK_TRACE);
  });
});
