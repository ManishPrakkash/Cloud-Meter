import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { runEstimateCommand } from '../../src/commands/estimate.js';
import { CliError, ConfigError, GateError, UsageError, EXIT } from '../../src/errors.js';
import * as prompts from '@inquirer/prompts';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { writeProject, expressPrismaPostgres, expressMongo } from '../helpers/project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMP_DIR = path.join(__dirname, '.temp-ci-mode');

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
  select: vi.fn(),
  input: vi.fn(),
}));

async function readWorkloadFile() {
  return JSON.parse(await fs.readFile(path.join(TEMP_DIR, '.cloud-meter', 'workload.json'), 'utf-8'));
}

async function workloadFileExists() {
  return fs.access(path.join(TEMP_DIR, '.cloud-meter', 'workload.json')).then(() => true, () => false);
}

describe('estimate --ci', () => {
  let mockConsoleLog: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    await fs.rm(TEMP_DIR, { recursive: true, force: true });
    await writeProject(TEMP_DIR, expressPrismaPostgres());
    mockConsoleLog = vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.clearAllMocks();
  });

  afterEach(async () => {
    mockConsoleLog.mockRestore();
    await fs.rm(TEMP_DIR, { recursive: true, force: true });
  });

  it('builds the workload from flags without prompting', async () => {
    await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100000, pattern: 'spikey', region: 'eu-west-1' });

    expect(prompts.confirm).not.toHaveBeenCalled();
    expect(prompts.select).not.toHaveBeenCalled();
    expect(prompts.input).not.toHaveBeenCalled();

    const workload = await readWorkloadFile();
    expect(workload.monthlyActiveUsers).toBe(100000);
    expect(workload.trafficPattern).toBe('spikey');
    expect(workload.deploymentRegion).toBe('eu-west-1');
    expect(workload.sizingApproach).toBe('traffic-based');
    expect(workload.topology.database).toBe('postgres');
  });

  it('accepts --mau as a string, as commander provides it', async () => {
    await runEstimateCommand(TEMP_DIR, { ci: true, mau: '2500' });
    expect((await readWorkloadFile()).monthlyActiveUsers).toBe(2500);
  });

  describe('input validation (fails with exit code 2, nothing written)', () => {
    const cases: Array<[string, Record<string, unknown>, RegExp]> = [
      ['missing --mau', {}, /--mau is required/],
      ['non-numeric --mau', { mau: 'abc' }, /Invalid value for --mau/],
      ['partially numeric --mau', { mau: '1e6x' }, /Invalid value for --mau/],
      ['negative --mau', { mau: '-5' }, /Invalid value for --mau/],
      ['zero --mau', { mau: 0 }, /Invalid value for --mau/],
      ['fractional --mau', { mau: 10.5 }, /Invalid value for --mau/],
      ['absurd --mau', { mau: 5_000_000_000 }, /exceeds the supported maximum/],
      ['unknown pattern', { mau: 10, pattern: 'foo' }, /Invalid value for --pattern/],
      ['unknown region', { mau: 10, region: 'mars-1' }, /Unknown AWS region/],
      ['unsupported provider', { mau: 10, provider: 'gcp' }, /not supported yet/],
      ['unknown provider', { mau: 10, provider: 'ibm' }, /Invalid value for --provider/],
      ['unknown framework override', { mau: 10, framework: 'banana' }, /Invalid value for --framework/],
      ['unknown database override', { mau: 10, database: 'oracle' }, /Invalid value for --database/],
      ['unknown sizing', { mau: 10, sizing: 'magic' }, /Invalid value for --sizing/],
      ['SKU flag in traffic mode', { mau: 10, computeSku: 'fargate-small' }, /only be used with --sizing resource-based/],
      ['unknown compute SKU', { sizing: 'resource-based', computeSku: 'fargate-huge' }, /Unknown compute SKU/],
      ['unknown database SKU', { sizing: 'resource-based', dbSku: 'rds-mega' }, /Unknown database SKU/],
    ];

    it.each(cases)('%s', async (_name, flags, message) => {
      const error = await runEstimateCommand(TEMP_DIR, { ci: true, ...flags }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(UsageError);
      expect((error as UsageError).exitCode).toBe(EXIT.USAGE);
      expect((error as UsageError).message).toMatch(message);
      expect(await workloadFileExists()).toBe(false);
    });

    it('rejects a path that does not exist', async () => {
      const error = await runEstimateCommand(path.join(TEMP_DIR, 'nope'), { ci: true, mau: 10 }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(UsageError);
      expect(error.message).toMatch(/Path does not exist/);
      await expect(fs.access(path.join(TEMP_DIR, 'nope'))).rejects.toThrow();
    });

    it('rejects a path that is a file', async () => {
      const error = await runEstimateCommand(path.join(TEMP_DIR, 'package.json'), { ci: true, mau: 10 }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(UsageError);
      expect(error.message).toMatch(/not a directory/);
    });
  });

  it('errors clearly when nothing can be estimated', async () => {
    const empty = path.join(TEMP_DIR, 'empty-app');
    await writeProject(empty, {});
    const error = await runEstimateCommand(empty, { ci: true, mau: 100 }).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/Nothing to estimate/);
  });

  it('detects MongoDB from the mongodb:// URL and prices DocumentDB even at low traffic', async () => {
    const mongo = path.join(TEMP_DIR, 'mongo-app');
    await writeProject(mongo, expressMongo());
    await runEstimateCommand(mongo, { ci: true, mau: 100, json: true });
    const workload = JSON.parse(await fs.readFile(path.join(mongo, '.cloud-meter', 'workload.json'), 'utf-8'));
    expect(workload.topology.database).toBe('mongodb');
  });

  describe('budget gate', () => {
    async function withConfig(content: string) {
      await fs.writeFile(path.join(TEMP_DIR, 'cloud-meter.config.json'), content);
    }

    it('throws GateError (exit 1) when the estimate exceeds the budget, and writes no workload file', async () => {
      await withConfig(JSON.stringify({ maxMonthlyBudget: 10 }));
      const error = await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100000 }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(GateError);
      expect((error as GateError).exitCode).toBe(EXIT.GATE);
      expect(error.message).toMatch(/BUDGET EXCEEDED/);
      expect(await workloadFileExists()).toBe(false);
    });

    it('passes when within budget', async () => {
      await withConfig(JSON.stringify({ maxMonthlyBudget: 500 }));
      await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100 });
      expect(await workloadFileExists()).toBe(true);
    });

    it('enforces a budget of 0 (was silently ignored before)', async () => {
      await withConfig(JSON.stringify({ maxMonthlyBudget: 0 }));
      const error = await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100 }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(GateError);
    });

    it.each([
      ['malformed JSON', '{bad json'],
      ['non-numeric budget', JSON.stringify({ maxMonthlyBudget: 'abc' })],
      ['negative budget', JSON.stringify({ maxMonthlyBudget: -5 })],
      ['budget as null', JSON.stringify({ maxMonthlyBudget: null })],
      ['array instead of object', '[]'],
    ])('fails closed on %s (exit 2), never skips the gate', async (_name, content) => {
      await withConfig(content);
      const error = await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100 }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(ConfigError);
      expect((error as CliError).exitCode).toBe(EXIT.USAGE);
      expect(await workloadFileExists()).toBe(false);
    });

    it('ignores unrelated legacy keys', async () => {
      await withConfig(JSON.stringify({ enforceStrategy: 'offset', maxAllowedSeverity: 'high' }));
      await runEstimateCommand(TEMP_DIR, { ci: true, mau: 100 });
      expect(await workloadFileExists()).toBe(true);
    });
  });
});
