import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeProject, expressPrismaPostgres, expressOnly, expressMongo } from '../helpers/project.js';

/**
 * End-to-end tests: run the real CLI entry point as a child process (non-TTY stdin, like CI)
 * and assert on exit codes, stdout and stderr. These cover the failure modes users actually hit.
 */

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BIN = path.join(ROOT, 'src', 'bin.ts');

interface CliResult {
  code: number | null;
  stdout: string;
  stderr: string;
}

function cli(args: string[], extraEnv: Record<string, string> = {}): CliResult {
  const result = spawnSync(process.execPath, ['--import', 'tsx', BIN, ...args], {
    cwd: ROOT,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 90_000,
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '0', CLOUD_METER_DEBUG: '', GEMINI_API_KEY: '', ...extraEnv },
  });
  return { code: result.status, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

const STACK_TRACE = /\n\s+at .+\(.+:\d+:\d+\)/;

let base: string;
let pgApp: string;
let plainApp: string;
let mongoApp: string;
let emptyApp: string;

async function project(name: string, options: Parameters<typeof writeProject>[1]) {
  const dir = path.join(base, name);
  await writeProject(dir, options);
  return dir;
}

beforeAll(async () => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-meter-e2e-'));
  pgApp = await project('pg-app', expressPrismaPostgres());
  plainApp = await project('plain-app', expressOnly());
  mongoApp = await project('mongo-app', expressMongo());
  emptyApp = await project('empty-app', {});
});

afterAll(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('global', () => {
  it('prints the version and exits 0', () => {
    const r = cli(['--version']);
    expect(r.code).toBe(0);
    expect(r.stdout.trim()).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('prints help and exits 0', () => {
    const r = cli(['--help']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('estimate');
    expect(r.stdout).toContain('generate');
    expect(r.stdout).toContain('analyze');
  });

  it('shows the custom cloud banner on the default startup screen', () => {
    const r = cli([]);
    expect(r.stdout).toContain('⣀⣠⣤⣤⣄⡀');
    expect(r.stdout).toContain('Welcome to Cloud-Meter!');
    expect(r.stdout).not.toContain('_.-^^---');

    const artRows = r.stdout.split(/\r?\n/).filter((line) => line.startsWith('│') && /[\u2801-\u28ff]/.test(line));
    expect(artRows.length).toBeGreaterThan(10);
    expect(new Set(artRows.map((line) => line.lastIndexOf('│'))).size).toBe(1);
  });

  it('exits 2 for an unknown command', () => {
    const r = cli(['bogus']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/unknown command/i);
  });
});

describe('estimate', () => {
  it('estimates a Postgres app (exit 0) and saves the workload', () => {
    const r = cli(['estimate', pgApp, '--ci', '--mau', '50000', '--pattern', 'spikey']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('AWS Cost Estimate');
    expect(r.stdout).toMatch(/TOTAL/);
    expect(r.stdout).toMatch(/NOT included/);
    expect(fs.existsSync(path.join(pgApp, '.cloud-meter', 'workload.json'))).toBe(true);
  });

  it('--json prints a single valid JSON document on stdout, logs go to stderr', () => {
    const r = cli(['estimate', pgApp, '--ci', '--mau', '500', '--json']);
    expect(r.code).toBe(0);
    const parsed = JSON.parse(r.stdout);
    expect(parsed.pricing.totalMonthlyCost).toBeGreaterThan(0);
    expect(parsed.workload.topology.database).toBe('postgres');
    expect(parsed.warnings.join(' ')).toMatch(/Not included/);
  });

  it('estimates an app without a database (compute only)', () => {
    const r = cli(['estimate', plainApp, '--ci', '--mau', '500', '--json']);
    expect(r.code).toBe(0);
    expect(JSON.parse(r.stdout).pricing.items).toHaveLength(1);
  });

  it('detects MongoDB and prices DocumentDB', () => {
    const r = cli(['estimate', mongoApp, '--ci', '--mau', '50', '--json']);
    expect(r.code).toBe(0);
    const items = JSON.parse(r.stdout).pricing.items.map((i: { description: string }) => i.description).join(' ');
    expect(items).toMatch(/DocumentDB/);
  });

  it.each([
    [['--mau', 'abc'], /Invalid value for --mau/],
    [['--mau', '-5'], /Invalid value for --mau/],
    [['--mau', '0'], /Invalid value for --mau/],
    [['--mau', '1e6x'], /Invalid value for --mau/],
    [[], /--mau is required/],
    [['--mau', '10', '--pattern', 'foo'], /Invalid value for --pattern/],
    [['--mau', '10', '--region', 'mars-1'], /Unknown AWS region/],
    [['--mau', '10', '--provider', 'gcp'], /not supported yet/],
    [['--mau', '10', '--framework', 'banana'], /Invalid value for --framework/],
    [['--sizing', 'resource-based', '--compute-sku', 'fargate-huge'], /Unknown compute SKU/],
  ])('rejects bad input %j with exit 2, a clear message and no stack trace', (flags, message) => {
    const r = cli(['estimate', pgApp, '--ci', ...(flags as string[])]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(message as RegExp);
    expect(r.stderr).not.toMatch(STACK_TRACE);
  });

  it('exits 2 for a path that does not exist and creates nothing', () => {
    const missing = path.join(base, 'does-not-exist');
    const r = cli(['estimate', missing, '--ci', '--mau', '10']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Path does not exist/);
    expect(fs.existsSync(missing)).toBe(false);
  });

  it('exits 2 when nothing can be estimated', () => {
    const r = cli(['estimate', emptyApp, '--ci', '--mau', '10']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Nothing to estimate/);
  });

  describe('budget gate', () => {
    function withBudget(name: string, config: string) {
      const dir = path.join(base, name);
      fs.cpSync(pgApp, dir, { recursive: true });
      fs.rmSync(path.join(dir, '.cloud-meter'), { recursive: true, force: true });
      fs.writeFileSync(path.join(dir, 'cloud-meter.config.json'), config);
      return dir;
    }

    it('exits 1 when the estimate exceeds the budget', () => {
      const dir = withBudget('budget-low', '{"maxMonthlyBudget": 10}');
      const r = cli(['estimate', dir, '--ci', '--mau', '500']);
      expect(r.code).toBe(1);
      expect(r.stderr).toMatch(/BUDGET EXCEEDED/);
      expect(fs.existsSync(path.join(dir, '.cloud-meter', 'workload.json'))).toBe(false);
    });

    it('exits 0 when within budget', () => {
      const dir = withBudget('budget-ok', '{"maxMonthlyBudget": 1000}');
      expect(cli(['estimate', dir, '--ci', '--mau', '500']).code).toBe(0);
    });

    it.each([
      ['zero budget still gates', '{"maxMonthlyBudget": 0}', 1],
      ['non-numeric budget fails closed', '{"maxMonthlyBudget": "abc"}', 2],
      ['malformed config fails closed', '{bad', 2],
    ])('%s', (name, config, expected) => {
      const dir = withBudget(`budget-${name.replace(/\W+/g, '-')}`, config);
      const r = cli(['estimate', dir, '--ci', '--mau', '500']);
      expect(r.code).toBe(expected);
    });
  });
});

describe('generate', () => {
  it('exits 2 and asks for estimate first when there is no workload profile', () => {
    const r = cli(['generate', emptyApp]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/cloud-meter estimate/);
  });

  it('generates Terraform for a Postgres app, then refuses to overwrite without --force in a non-TTY shell', () => {
    const dir = path.join(base, 'gen-pg');
    fs.cpSync(pgApp, dir, { recursive: true });
    expect(cli(['estimate', dir, '--ci', '--mau', '500']).code).toBe(0);

    const first = cli(['generate', dir]);
    expect(first.code).toBe(0);
    const out = path.join(dir, 'cloud-meter-out', 'terraform');
    expect(fs.readdirSync(out).sort()).toEqual(['compute-fargate.tf', 'db-rds.tf', 'network.tf', 'outputs.tf', 'provider.tf', 'security.tf']);

    const second = cli(['generate', dir]);
    expect(second.code).toBe(2);
    expect(second.stderr).toMatch(/--force/);

    const forced = cli(['generate', dir, '--force']);
    expect(forced.code).toBe(0);
  });

  it('generates Terraform for an app WITHOUT a database', () => {
    const dir = path.join(base, 'gen-plain');
    fs.cpSync(plainApp, dir, { recursive: true });
    expect(cli(['estimate', dir, '--ci', '--mau', '500']).code).toBe(0);

    const r = cli(['generate', dir]);
    expect(r.code).toBe(0);
    const files = fs.readdirSync(path.join(dir, 'cloud-meter-out', 'terraform'));
    expect(files).toContain('compute-fargate.tf');
    expect(files).not.toContain('db-rds.tf');
  });

  it('generates a DocumentDB cluster for MongoDB', () => {
    const dir = path.join(base, 'gen-mongo');
    fs.cpSync(mongoApp, dir, { recursive: true });
    expect(cli(['estimate', dir, '--ci', '--mau', '50']).code).toBe(0);
    expect(cli(['generate', dir]).code).toBe(0);
    const files = fs.readdirSync(path.join(dir, 'cloud-meter-out', 'terraform'));
    expect(files).toContain('db-docdb.tf');
    expect(files).not.toContain('db-rds.tf');
  });

  it('rejects a tampered workload file (exit 2) and leaves no output behind', () => {
    const dir = path.join(base, 'gen-tampered');
    fs.cpSync(pgApp, dir, { recursive: true });
    expect(cli(['estimate', dir, '--ci', '--mau', '500']).code).toBe(0);

    const file = path.join(dir, '.cloud-meter', 'workload.json');
    const workload = JSON.parse(fs.readFileSync(file, 'utf-8'));
    workload.deploymentRegion = 'us-east-1"\n  access_key="AKIAXXXX';
    fs.writeFileSync(file, JSON.stringify(workload));

    const r = cli(['generate', dir]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Invalid workload file/);
    expect(fs.existsSync(path.join(dir, 'cloud-meter-out'))).toBe(false);
  });
});

describe('analyze', () => {
  it('rejects remote hosts (exit 2)', () => {
    const r = cli(['analyze', 'http://example.com']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Only local targets/);
  });

  it('rejects an invalid URL (exit 2)', () => {
    const r = cli(['analyze', '::::']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Invalid target URL/);
  });

  it('rejects a bad --headroom (exit 2)', () => {
    const r = cli(['analyze', 'http://localhost:3999', '--headroom', 'abc', '--pid', '1']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Invalid --headroom/);
  });

  it('rejects a bad --pid (exit 2)', () => {
    const r = cli(['analyze', 'http://localhost:3999', '--pid', 'abc']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Invalid --pid/);
  });

  it('exits 2 with a helpful message when nothing listens on the port', () => {
    const r = cli(['analyze', 'http://localhost:1']);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Could not find the process listening on port 1/);
    expect(r.stderr).toMatch(/--pid/);
  });

  it('does NOT report success or write a report when the PID does not exist', () => {
    const report = path.join(ROOT, '.cloud-meter', 'runtime-report.json');
    const before = fs.existsSync(report) ? fs.statSync(report).mtimeMs : null;

    const r = cli(['analyze', 'http://localhost:3999', '--pid', '99999999']);

    expect(r.code).not.toBe(0);
    expect(r.stderr).toMatch(/Could not start monitoring process 99999999/);
    expect(r.stdout).not.toMatch(/Success|saved to|COMPLETE/i);
    const after = fs.existsSync(report) ? fs.statSync(report).mtimeMs : null;
    expect(after).toBe(before);
  });
});
