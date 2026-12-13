import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BIN = path.join(ROOT, 'dist', 'bin.js');

let tmpCacheDir: string;

function cli(args: string[]) {
  const result = spawnSync(process.execPath, [BIN, ...args], {
    cwd: ROOT,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 30_000,
    env: {
      ...process.env,
      NO_COLOR: '1',
      FORCE_COLOR: '0',
      CLOUD_METER_CACHE_DIR: tmpCacheDir,
      CLOUD_METER_DEBUG: '',
    },
  });
  return { code: result.status, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

beforeAll(() => {
  tmpCacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cm-e2e-pricing-'));
});

afterAll(() => {
  fs.rmSync(tmpCacheDir, { recursive: true, force: true });
});

describe('cloud-meter pricing', () => {
  it('pricing status --json reports the offline shipped snapshot and its age', () => {
    const r = cli(['pricing', 'status', '--json']);
    expect(r.code).toBe(0);
    const out = JSON.parse(r.stdout);
    expect(out.activeSource).toBe('snapshot');
    expect(out.currency).toBe('USD');
    expect(out.regions).toContain('us-east-1');
    expect(out.services).toEqual(expect.arrayContaining(['fargate', 'alb', 'nat', 'rds', 's3', 'cloudwatch']));
    expect(out.lineCount).toBeGreaterThan(100);
  });

  it('pricing list filters by region and service', () => {
    const r = cli(['pricing', 'list', '--region', 'eu-central-1', '--service', 'fargate,alb', '--json']);
    expect(r.code).toBe(0);
    const out = JSON.parse(r.stdout);
    expect(out.lines.length).toBeGreaterThanOrEqual(4);
    expect(out.lines.every((l: { region: string; service: string }) =>
      l.region === 'eu-central-1' && (l.service === 'fargate' || l.service === 'alb')
    )).toBe(true);
  });

  it('pricing list exits 4 for a region missing from the catalog instead of falling back', () => {
    const r = cli(['pricing', 'list', '--region', 'me-central-1']);
    expect(r.code).toBe(4);
    expect(r.stderr).toMatch(/No pricing data is available for region "me-central-1"/);
  });

  it('pricing list exits 2 for an invalid service name', () => {
    const r = cli(['pricing', 'list', '--service', 'bogus']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Unknown pricing service/);
  });
});
