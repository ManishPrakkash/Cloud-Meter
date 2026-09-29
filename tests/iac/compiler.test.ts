import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { IaCCompiler } from '../../src/iac/compiler.js';
import fs from 'fs-extra';
import path from 'node:path';
import { fileURLToPath } from 'url';
import type { WorkloadModel } from '../../src/types.js';
import * as prompts from '@inquirer/prompts';
import { runGenerateCommand } from '../../src/commands/generate.js';
import { UsageError } from '../../src/errors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMP_DIR = path.join(__dirname, '.temp-iac');
const TEMPLATES = path.resolve(__dirname, '../../src/iac/templates');

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
}));

function workload(overrides: Partial<WorkloadModel['topology']> = {}, extra: Partial<WorkloadModel> = {}): WorkloadModel {
  return {
    topology: {
      framework: 'express',
      orm: 'prisma',
      database: 'postgres',
      confidenceScore: 100,
      hasServerRuntime: true,
      ...overrides,
    },
    isTopologyOverridden: false,
    sizingApproach: 'traffic-based',
    monthlyActiveUsers: 5000,
    trafficPattern: 'steady',
    deploymentRegion: 'us-east-1',
    cloudProvider: 'aws',
    ...extra,
  };
}

async function read(dir: string, file: string) {
  return fs.readFile(path.join(dir, file), 'utf-8');
}

function setTty(value: boolean) {
  Object.defineProperty(process.stdin, 'isTTY', { value, configurable: true });
  Object.defineProperty(process.stdout, 'isTTY', { value, configurable: true });
}

describe('IaC Compiler', () => {
  const compiler = new IaCCompiler(TEMPLATES);
  const outDir = path.join(TEMP_DIR, 'out');

  beforeEach(async () => {
    await fs.remove(TEMP_DIR);
    await fs.ensureDir(TEMP_DIR);
    vi.clearAllMocks();
  });

  afterEach(async () => {
    await fs.remove(TEMP_DIR);
  });

  it('compiles the Fargate + RDS (Postgres) stack', async () => {
    await compiler.compile(workload(), outDir);

    const files = await fs.readdir(outDir);
    expect(files.sort()).toEqual(['compute-fargate.tf', 'db-rds.tf', 'network.tf', 'outputs.tf', 'provider.tf', 'security.tf']);

    const providerContent = await read(outDir, 'provider.tf');
    expect(providerContent).toContain('region = "us-east-1"');
    expect(providerContent).toMatchSnapshot();

    const securityContent = await read(outDir, 'security.tf');
    expect(securityContent).toContain('from_port       = 3000');
    expect(securityContent).toContain('from_port       = 5432');
    expect(securityContent).toMatchSnapshot();

    const rds = await read(outDir, 'db-rds.tf');
    expect(rds).toContain('engine               = "postgres"');
    expect(rds).not.toContain('"admin"'); // reserved word on RDS PostgreSQL
    expect(rds).toContain('cm_admin');
  });

  it('compiles an app WITHOUT a database (previously crashed on db_port)', async () => {
    await compiler.compile(workload({ database: 'unknown', orm: 'none' }), outDir);

    const files = await fs.readdir(outDir);
    expect(files).toContain('compute-fargate.tf');
    expect(files).not.toContain('db-rds.tf');
    expect(files).not.toContain('db-docdb.tf');

    const security = await read(outDir, 'security.tf');
    expect(security).toContain('aws_security_group" "alb"');
    expect(security).not.toContain('aws_security_group" "database"');
    expect(await read(outDir, 'outputs.tf')).not.toContain('database_address');
  });

  it('compiles a database-only workload without compute (previously crashed on app_port)', async () => {
    await compiler.compile(
      workload({ framework: 'unknown', hasServerRuntime: false }),
      outDir
    );

    const files = await fs.readdir(outDir);
    expect(files).not.toContain('compute-fargate.tf');
    expect(files).toContain('db-rds.tf');

    const security = await read(outDir, 'security.tf');
    expect(security).not.toContain('aws_security_group" "alb"');
    expect(security).toContain('cidr_blocks     = [aws_vpc.main.cidr_block]');

    const network = await read(outDir, 'network.tf');
    expect(network).not.toContain('aws_nat_gateway');
  });

  it('uses MySQL settings for a MySQL database', async () => {
    await compiler.compile(workload({ database: 'mysql' }), outDir);
    expect(await read(outDir, 'db-rds.tf')).toContain('engine               = "mysql"');
    expect(await read(outDir, 'security.tf')).toContain('from_port       = 3306');
  });

  it('generates a real DocumentDB cluster for MongoDB (not an invalid aws_db_instance)', async () => {
    await compiler.compile(workload({ database: 'mongodb' }, { monthlyActiveUsers: 10 }), outDir);

    const files = await fs.readdir(outDir);
    expect(files).toContain('db-docdb.tf');
    expect(files).not.toContain('db-rds.tf');

    const docdb = await read(outDir, 'db-docdb.tf');
    expect(docdb).toContain('resource "aws_docdb_cluster" "main"');
    expect(docdb).toContain('resource "aws_docdb_cluster_instance" "main"');
    expect(docdb).toContain('db.t4g.medium');
    expect(await read(outDir, 'outputs.tf')).toContain('aws_docdb_cluster.main.endpoint');
    expect(await read(outDir, 'security.tf')).toContain('from_port       = 27017');
  });

  it('honours explicit resource-based SKUs', async () => {
    await compiler.compile(
      workload({}, {
        sizingApproach: 'resource-based',
        explicitResources: [
          { type: 'compute', sku: 'fargate-small' },
          { type: 'database', sku: 'rds-t4g-medium' },
        ],
      }),
      outDir
    );
    expect(await read(outDir, 'compute-fargate.tf')).toContain('cpu                      = "1024"');
    expect(await read(outDir, 'db-rds.tf')).toContain('db.t4g.medium');
  });

  it('configures container logging and a health check', async () => {
    await compiler.compile(workload(), outDir);
    const compute = await read(outDir, 'compute-fargate.tf');
    expect(compute).toContain('awslogs-group');
    expect(compute).toContain('health_check');
    expect(compute).toContain('awslogs-region"        = "us-east-1"');
  });

  it('refuses to generate for an unknown region instead of emitting broken HCL', async () => {
    const bad = workload({}, { deploymentRegion: 'us-east-1"\n  access_key="AKIAXXXX' });
    await expect(compiler.compile(bad, outDir)).rejects.toBeInstanceOf(UsageError);
    expect(await fs.pathExists(path.join(outDir, 'provider.tf'))).toBe(false);
  });

  it('refuses to generate when there is nothing to generate', async () => {
    const nothing = workload({ framework: 'unknown', database: 'unknown', hasServerRuntime: false });
    await expect(compiler.compile(nothing, outDir)).rejects.toThrow(/Nothing to generate/);
  });

  describe('compileTo (atomic publish)', () => {
    it('leaves no partial output and no temp directory when rendering fails', async () => {
      const bad = workload({}, { deploymentRegion: 'nope-1' });
      await expect(compiler.compileTo(bad, outDir)).rejects.toBeInstanceOf(UsageError);

      expect(await fs.pathExists(outDir)).toBe(false);
      const leftovers = (await fs.readdir(TEMP_DIR)).filter((n) => n.includes('.tmp-'));
      expect(leftovers).toEqual([]);
    });

    it('keeps files it does not own (terraform state, .terraform, user files)', async () => {
      await fs.ensureDir(path.join(outDir, '.terraform'));
      await fs.writeFile(path.join(outDir, 'terraform.tfstate'), '{"important":true}');
      await fs.writeFile(path.join(outDir, 'my-extra.tf'), '# mine');

      await compiler.compileTo(workload(), outDir);

      expect(await read(outDir, 'terraform.tfstate')).toBe('{"important":true}');
      expect(await read(outDir, 'my-extra.tf')).toBe('# mine');
      expect(await fs.pathExists(path.join(outDir, '.terraform'))).toBe(true);
      expect(await fs.pathExists(path.join(outDir, 'provider.tf'))).toBe(true);
    });

    it('removes stale generated files when the stack changes (RDS -> DocumentDB)', async () => {
      await compiler.compileTo(workload(), outDir);
      expect(await fs.pathExists(path.join(outDir, 'db-rds.tf'))).toBe(true);

      await compiler.compileTo(workload({ database: 'mongodb' }), outDir);
      expect(await fs.pathExists(path.join(outDir, 'db-rds.tf'))).toBe(false);
      expect(await fs.pathExists(path.join(outDir, 'db-docdb.tf'))).toBe(true);
    });
  });
});

describe('generate command', () => {
  const originalStdin = Object.getOwnPropertyDescriptor(process.stdin, 'isTTY');
  const originalStdout = Object.getOwnPropertyDescriptor(process.stdout, 'isTTY');
  let logSpy: ReturnType<typeof vi.spyOn>;

  async function writeWorkloadFile(content: unknown) {
    const cacheDir = path.join(TEMP_DIR, '.cloud-meter');
    await fs.ensureDir(cacheDir);
    await fs.writeFile(path.join(cacheDir, 'workload.json'), typeof content === 'string' ? content : JSON.stringify(content));
  }

  beforeEach(async () => {
    await fs.remove(TEMP_DIR);
    await fs.ensureDir(TEMP_DIR);
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.clearAllMocks();
  });

  afterEach(async () => {
    logSpy.mockRestore();
    if (originalStdin) Object.defineProperty(process.stdin, 'isTTY', originalStdin); else delete (process.stdin as any).isTTY;
    if (originalStdout) Object.defineProperty(process.stdout, 'isTTY', originalStdout); else delete (process.stdout as any).isTTY;
    await fs.remove(TEMP_DIR);
  });

  it('tells the user to run estimate first when no workload exists', async () => {
    const error = await runGenerateCommand(TEMP_DIR).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/No workload profile found/);
  });

  it.each([
    ['not JSON', '{oops'],
    ['wrong shape', { x: 1 }],
    ['unknown framework', { ...workload(), topology: { ...workload().topology, framework: 'cobol' } }],
    ['unknown region', { ...workload(), deploymentRegion: 'mars-1' }],
    ['unknown SKU', { ...workload(), explicitResources: [{ type: 'compute', sku: 'huge' }] }],
  ])('rejects a corrupted workload file (%s) without writing anything', async (_name, content) => {
    await writeWorkloadFile(content);
    const error = await runGenerateCommand(TEMP_DIR).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/Invalid workload file/);
    expect(await fs.pathExists(path.join(TEMP_DIR, 'cloud-meter-out'))).toBe(false);
  });

  it('generates output when none exists (no prompt needed)', async () => {
    setTty(false);
    await writeWorkloadFile(workload());
    await runGenerateCommand(TEMP_DIR);
    expect(await fs.pathExists(path.join(TEMP_DIR, 'cloud-meter-out', 'terraform', 'provider.tf'))).toBe(true);
    expect(prompts.confirm).not.toHaveBeenCalled();
  });

  it('refuses to overwrite in a non-interactive shell without --force (was: silent exit 0)', async () => {
    setTty(false);
    await writeWorkloadFile(workload());
    const outDir = path.join(TEMP_DIR, 'cloud-meter-out', 'terraform');
    await fs.ensureDir(outDir);
    await fs.writeFile(path.join(outDir, 'existing.tf'), 'fake content');

    const error = await runGenerateCommand(TEMP_DIR).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/already exists/);
    expect(error.hint).toMatch(/--force/);
    expect(prompts.confirm).not.toHaveBeenCalled();
    expect(await fs.readdir(outDir)).toEqual(['existing.tf']);
  });

  it('overwrites with --force in a non-interactive shell', async () => {
    setTty(false);
    await writeWorkloadFile(workload());
    const outDir = path.join(TEMP_DIR, 'cloud-meter-out', 'terraform');
    await fs.ensureDir(outDir);
    await fs.writeFile(path.join(outDir, 'provider.tf'), 'old');

    await runGenerateCommand(TEMP_DIR, { force: true });
    expect(await read(outDir, 'provider.tf')).toContain('hashicorp/aws');
  });

  it('aborts without changes when an interactive user declines the overwrite', async () => {
    setTty(true);
    await writeWorkloadFile(workload());
    const outDir = path.join(TEMP_DIR, 'cloud-meter-out', 'terraform');
    await fs.ensureDir(outDir);
    await fs.writeFile(path.join(outDir, 'existing.tf'), 'fake content');
    vi.mocked(prompts.confirm).mockResolvedValueOnce(false);

    await runGenerateCommand(TEMP_DIR);

    expect(prompts.confirm).toHaveBeenCalledTimes(1);
    expect(await fs.readdir(outDir)).toEqual(['existing.tf']);
  });
});
