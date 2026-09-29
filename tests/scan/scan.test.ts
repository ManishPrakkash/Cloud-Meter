import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { scanProject, type ScanResult } from '../../src/scan/index.js';
import { ArchitectureModelSchema, checkArchitectureIntegrity } from '../../src/model/architecture.js';
import { toLegacyTopology } from '../../src/detectors/topology-detector.js';
import { scanCachePath } from '../../src/scan/cache.js';
import {
  ALL_FIXTURES, ambiguousMixed, brokenPackageJson, compiledOnly, conflictingDatabase, expressMongooseDepsOnly,
  fastifyDrizzleMysql, frontendOnly, monorepo, nestPrismaPostgres, nextFullstackPrisma, pythonService, serverless,
  workerOnly, writeFiles, type FileMap,
} from '../helpers/fixtures.js';

// Assembled at runtime so no secret-shaped literal exists in the repository (secret scanners would flag it).
const FAKE_STRIPE = ['sk', 'live', 'TOPSECRETVALUE1234567890'].join('_');

let root: string;

beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-scan-'));
});

afterEach(async () => {
  await fs.rm(root, { recursive: true, force: true });
});

async function scan(files: FileMap, options: Parameters<typeof scanProject>[1] = {}): Promise<ScanResult> {
  await writeFiles(root, files);
  return scanProject(root, options);
}

const node = (r: ScanResult, id: string) => r.architecture.nodes.find((n) => n.id === id);
const ids = (r: ScanResult) => r.architecture.nodes.map((n) => n.id);
const edge = (r: ScanResult, from: string, to: string, kind?: string) =>
  r.architecture.edges.some((e) => e.from === from && e.to === to && (kind === undefined || e.kind === kind));
const legacy = (r: ScanResult) => toLegacyTopology(r.architecture, r.confidence);

describe('NestJS + Prisma/Postgres + BullMQ + Redis', () => {
  it('builds a complete, evidence-backed architecture', async () => {
    const r = await scan(nestPrismaPostgres);

    const service = node(r, 'service:.')!;
    expect(service.attrs).toMatchObject({ framework: 'nestjs', orm: 'prisma', port: 3000, nodeVersion: '20' });
    expect(service.confidence.label).toBe('HIGH');
    expect(service.attrs.routes).toMatchObject({ expected: 3, source: 'inferred' });

    const db = node(r, 'database:postgres')!;
    expect(db.confidence.label).toBe('HIGH'); // prisma schema + compose + env url agree
    expect(db.attrs.models).toMatchObject({ expected: 3 });

    expect(node(r, 'cache:redis')).toBeDefined();
    expect(node(r, 'queue:bullmq')).toBeDefined();
    expect(node(r, 'worker:.')).toBeDefined();

    expect(edge(r, 'service:.', 'database:postgres', 'sql')).toBe(true);
    expect(edge(r, 'service:.', 'cache:redis', 'cache')).toBe(true);
    expect(edge(r, 'worker:.', 'queue:bullmq', 'consume')).toBe(true);

    expect(r.architecture.project).toMatchObject({ name: 'orders-api', monorepo: false });
    expect(r.architecture.project!.deployHints).toEqual(expect.arrayContaining(['docker', 'docker-compose']));
    expect(r.confidence.label === 'HIGH' || r.confidence.label === 'MEDIUM').toBe(true);
    expect(r.confidence.score).toBeLessThan(0.96);
  });

  it('every evidence item points at a real file and line', async () => {
    const r = await scan(nestPrismaPostgres);
    for (const e of r.architecture.evidence) {
      await expect(fs.access(path.join(root, e.file))).resolves.toBeUndefined();
      if (e.range) {
        const lines = (await fs.readFile(path.join(root, e.file), 'utf-8')).split('\n').length;
        expect(e.range.startLine).toBeGreaterThanOrEqual(1);
        expect(e.range.startLine).toBeLessThanOrEqual(lines);
      }
    }
  });

  it('maps to the legacy three-enum topology', async () => {
    expect(legacy(await scan(nestPrismaPostgres))).toMatchObject({ framework: 'nestjs', orm: 'prisma', database: 'postgres', hasServerRuntime: true });
  });
});

describe('dependency-only detection (fixes the audit gap)', () => {
  it('detects MongoDB from mongoose alone, with no .env or compose', async () => {
    const r = await scan(expressMongooseDepsOnly);
    expect(node(r, 'database:mongodb')).toBeDefined();
    expect(node(r, 'database:mongodb')!.confidence.label).toBe('HIGH');
    expect(node(r, 'service:.')!.attrs).toMatchObject({ framework: 'express', orm: 'mongoose', port: 8080 });
    expect(node(r, 'service:.')!.attrs.routes).toMatchObject({ expected: 2 });
    expect(edge(r, 'service:.', 'database:mongodb', 'nosql')).toBe(true);
    expect(legacy(r)).toMatchObject({ framework: 'express', orm: 'mongoose', database: 'mongodb' });
  });

  it('detects Postgres from the pg driver alone', async () => {
    const r = await scan({ 'package.json': JSON.stringify({ dependencies: { express: '4', pg: '8' } }), 'i.ts': "import express from 'express'; import { Pool } from 'pg'; express();" });
    expect(legacy(r).database).toBe('postgres');
  });

  it('a devDependency alone is weak evidence', async () => {
    const r = await scan({ 'package.json': JSON.stringify({ dependencies: { express: '4' }, devDependencies: { pg: '8' } }) });
    expect(node(r, 'database:postgres')?.confidence.label ?? 'UNKNOWN').not.toBe('HIGH');
  });
});

describe('other stacks', () => {
  it('Next.js: counts file-system routes and reads the MySQL provider from Prisma', async () => {
    const r = await scan(nextFullstackPrisma);
    const service = node(r, 'service:.')!;
    expect(service.attrs.framework).toBe('nextjs');
    expect(service.attrs.routes).toMatchObject({ expected: 3 }); // GET+POST in products, GET in health
    expect(legacy(r)).toMatchObject({ framework: 'nextjs', orm: 'prisma', database: 'mysql' });
  });

  it('Fastify + Drizzle: MySQL from config and import subpath, port from listen()', async () => {
    const r = await scan(fastifyDrizzleMysql);
    expect(node(r, 'service:.')!.attrs).toMatchObject({ framework: 'fastify', orm: 'drizzle', port: 4000 });
    expect(node(r, 'database:mysql')!.confidence.label).toBe('HIGH');
    expect(legacy(r).database).toBe('mysql');
  });

  it('Serverless: a function node and DynamoDB, not an Express service pretending to be the whole story', async () => {
    const r = await scan(serverless);
    expect(node(r, 'function:.')).toBeDefined();
    expect(node(r, 'function:.')!.attrs.functions).toMatchObject({ expected: 2 });
    expect(node(r, 'database:dynamodb')).toBeDefined();
    expect(legacy(r).database).toBe('unknown'); // DynamoDB is outside the legacy enum
    expect(legacy(r).hasServerRuntime).toBe(true);
  });

  it('worker-only: a worker node, no HTTP service, but still needs compute', async () => {
    const r = await scan(workerOnly);
    expect(ids(r)).toEqual(expect.arrayContaining(['worker:.', 'queue:bullmq', 'database:postgres']));
    expect(ids(r).some((i) => i.startsWith('service:'))).toBe(false);
    expect(legacy(r)).toMatchObject({ framework: 'unknown', hasServerRuntime: true, database: 'postgres' });
  });

  it('front-end only: a static site, no server runtime', async () => {
    const r = await scan(frontendOnly);
    expect(node(r, 'service:.')!.attrs).toMatchObject({ static: true, frontend: 'react' });
    expect(legacy(r)).toMatchObject({ framework: 'unknown', hasServerRuntime: false });
  });
});

describe('monorepo', () => {
  it('finds each deployable, and links only the apps that actually use the shared database package', async () => {
    const r = await scan(monorepo);
    expect(ids(r)).toEqual(expect.arrayContaining(['service:apps/api', 'service:apps/web', 'worker:apps/worker', 'database:postgres', 'queue:bullmq']));
    expect(r.architecture.project!.monorepo).toBe(true);
    expect(r.architecture.project!.packageManager).toBe('pnpm');

    expect(edge(r, 'service:apps/api', 'database:postgres')).toBe(true); // via @acme/db workspace dependency
    expect(edge(r, 'worker:apps/worker', 'database:postgres')).toBe(true);
    expect(edge(r, 'service:apps/web', 'database:postgres')).toBe(false); // web does not use the DB
    expect(edge(r, 'worker:apps/worker', 'queue:bullmq', 'consume')).toBe(true);

    expect(node(r, 'service:apps/api')!.attrs).toMatchObject({ framework: 'express', port: 3001, package: '@acme/api' });
    expect(node(r, 'service:apps/web')!.attrs.framework).toBe('nextjs');
  });
});

describe('ambiguity and contradictions are surfaced, not hidden', () => {
  it('warns about incompatible frameworks in one package and picks a primary', async () => {
    const r = await scan(ambiguousMixed);
    expect(r.warnings.join(' ')).toMatch(/Several server frameworks.*fastify.*koa|Several server frameworks.*express/);
    expect(node(r, 'service:.')!.attrs.frameworks).toEqual(expect.stringContaining('express'));
  });

  it('does not warn for Nest running on Express', async () => {
    const r = await scan(nestPrismaPostgres);
    expect(r.warnings.join(' ')).not.toMatch(/Several server frameworks/);
  });

  it('warns when Prisma and .env disagree on the database engine, and keeps both candidates', async () => {
    const r = await scan(conflictingDatabase);
    expect(r.warnings.join(' ')).toMatch(/Prisma datasource says mysql but an environment file uses a postgres URL/);
    expect(ids(r)).toEqual(expect.arrayContaining(['database:mysql', 'database:postgres']));
    expect(r.warnings.join(' ')).toMatch(/Multiple databases/);
    expect(legacy(r).database).toBe('mysql'); // stronger evidence (schema config) wins
  });

  it('flags non-Node runtimes instead of silently reporting nothing', async () => {
    const r = await scan(pythonService);
    expect(r.warnings.join(' ')).toMatch(/Non-Node runtime.*python/i);
    expect(r.architecture.project!.languages).toContain('Python');
    expect(legacy(r).hasServerRuntime).toBe(false);
  });
});

describe('degraded inputs', () => {
  it('compiled output only: refuses to be confident', async () => {
    const r = await scan(compiledOnly);
    expect(r.architecture.nodes).toEqual([]);
    expect(r.confidence.score).toBe(0);
    expect(r.confidence.reasons.join(' ')).toMatch(/build output/i);
    expect(r.warnings.join(' ')).toMatch(/build output/i);
  });

  it('broken package.json: keeps working from source, reports the failure, caps confidence', async () => {
    const r = await scan(brokenPackageJson);
    expect(node(r, 'service:.')!.attrs.framework).toBe('express');
    expect(r.architecture.coverage.parseFailures).toBe(1);
    expect(r.warnings.join(' ')).toMatch(/could not be parsed/);
    expect(r.warnings.join(' ')).toMatch(/No package\.json found/);
    expect(r.confidence.score).toBeLessThanOrEqual(0.3);
  });

  it('empty project', async () => {
    const r = await scan({ 'README.md': '# hello' });
    expect(r.architecture.nodes).toEqual([]);
    expect(r.confidence.label).toBe('UNKNOWN');
    expect(legacy(r)).toMatchObject({ framework: 'unknown', database: 'unknown', hasServerRuntime: false });
  });

  it('a scan with only a lone .env URL is LOW, not certain', async () => {
    const r = await scan({ '.env': 'DATABASE_URL=postgres://u:p@h/d\n' });
    expect(node(r, 'database:postgres')!.confidence.label).toBe('LOW');
    expect(r.confidence.label).not.toBe('HIGH');
  });
});

describe('privacy', () => {
  it('never leaks secret values from .env or manifests into the model', async () => {
    const r = await scan({
      ...nestPrismaPostgres,
      '.env.local': `STRIPE_SECRET_KEY=${FAKE_STRIPE}\nAWS_S3_BUCKET=private-bucket-name\n`,
      'apps/x/package.json': JSON.stringify({ dependencies: { express: 'git+https://deploy:GitToken123@github.com/x/y.git' } }),
    });
    const dump = JSON.stringify(r);
    for (const secret of ['SuperSecretPw', 'AnotherSecret', FAKE_STRIPE,'private-bucket-name', 'GitToken123', 'db.internal']) {
      expect(dump).not.toContain(secret);
    }
    expect(node(r, 'external:stripe')).toBeDefined(); // detected by variable NAME only
  });

  it('never stores source code text', async () => {
    const r = await scan({ 'package.json': JSON.stringify({ dependencies: { express: '4' } }), 'src/a.ts': "import express from 'express';\nconst SECRET_MARKER_XYZ = 'value-that-must-not-appear';\nexpress();\n" });
    expect(JSON.stringify(r)).not.toContain('value-that-must-not-appear');
    expect(JSON.stringify(r)).not.toContain('SECRET_MARKER_XYZ');
  });
});

describe('model validity (all fixtures)', () => {
  it.each(Object.entries(ALL_FIXTURES))('%s produces a schema-valid, internally consistent model', async (_name, files) => {
    const r = await scan(files);
    expect(ArchitectureModelSchema.safeParse(r.architecture).success).toBe(true);
    expect(checkArchitectureIntegrity(r.architecture)).toEqual([]);
    for (const n of r.architecture.nodes) {
      expect(n.confidence.score).toBeLessThanOrEqual(0.95);
      expect(n.confidence.label).not.toBe('UNKNOWN');
    }
    expect(r.confidence.score).toBeLessThanOrEqual(0.95);
  });
});

describe('determinism and caching', () => {
  const comparable = (r: ScanResult) => JSON.stringify({ architecture: r.architecture, confidence: r.confidence, warnings: r.warnings });

  it.each(Object.entries(ALL_FIXTURES))('%s: cold, warm-cache and no-cache scans are identical', async (_name, files) => {
    await writeFiles(root, files);
    const cold = await scanProject(root, { useCache: true });
    const warm = await scanProject(root, { useCache: true });
    const none = await scanProject(root, { useCache: false });
    const serial = await scanProject(root, { useCache: false, concurrency: 1 });
    expect(warm.stats.cacheHits).toBeGreaterThanOrEqual(0);
    expect(comparable(warm)).toBe(comparable(cold));
    expect(comparable(none)).toBe(comparable(cold));
    expect(comparable(serial)).toBe(comparable(cold));
  });

  it('a warm scan reuses cached facts', async () => {
    await writeFiles(root, nestPrismaPostgres);
    const cold = await scanProject(root);
    const warm = await scanProject(root);
    expect(cold.stats.cacheHits).toBe(0);
    expect(warm.stats.cacheHits).toBeGreaterThan(0);
  });

  it('a modified file is re-analysed (cache invalidation by size/mtime)', async () => {
    await writeFiles(root, { 'package.json': '{}', 'src/a.ts': "import express from 'express';\nexpress();\n" });
    const before = await scanProject(root);
    expect(node(before, 'service:.')!.attrs.framework).toBe('express');

    await fs.writeFile(path.join(root, 'src/a.ts'), "import Fastify from 'fastify';\nFastify();\n// changed\n");
    const after = await scanProject(root);
    expect(node(after, 'service:.')!.attrs.framework).toBe('fastify');
  });

  it('a corrupt cache file is ignored, not fatal', async () => {
    await writeFiles(root, nestPrismaPostgres);
    const good = await scanProject(root);
    await fs.writeFile(scanCachePath(root), '{ not json');
    const again = await scanProject(root);
    expect(comparable(again)).toBe(comparable(good));
    expect(again.stats.cacheHits).toBe(0);
  });

  it('a cache from another analyzer version is discarded', async () => {
    await writeFiles(root, nestPrismaPostgres);
    await scanProject(root);
    const file = scanCachePath(root);
    const cache = JSON.parse(await fs.readFile(file, 'utf-8'));
    cache.data.analyzerVersion = '0.0.1';
    await fs.writeFile(file, JSON.stringify(cache));
    expect((await scanProject(root)).stats.cacheHits).toBe(0);
  });

  it('--no-cache does not create the cache file', async () => {
    await writeFiles(root, nestPrismaPostgres);
    await scanProject(root, { useCache: false });
    await expect(fs.access(scanCachePath(root))).rejects.toThrow();
  });
});

describe('limits and hygiene', () => {
  it('respects .gitignore', async () => {
    const r = await scan({
      'package.json': '{}', '.gitignore': 'generated/\n',
      'generated/x.ts': "import express from 'express'; express();",
      'src/a.ts': "import Fastify from 'fastify'; Fastify();",
    });
    expect(node(r, 'service:.')!.attrs.framework).toBe('fastify');
  });

  it('never scans node_modules', async () => {
    const r = await scan({
      'package.json': '{}', 'node_modules/express/index.js': "require('express')", 'node_modules/express/package.json': JSON.stringify({ dependencies: { express: '4' } }),
    });
    expect(r.architecture.nodes).toEqual([]);
  });

  it('skips files above the size limit and minified bundles, and reports them as skipped', async () => {
    const r = await scan({
      'package.json': JSON.stringify({ dependencies: { express: '4' } }),
      'src/big.ts': "import Fastify from 'fastify';\n" + '// pad\n'.repeat(200_000),
      'public/bundle.js': "var a=require('koa');" + 'x=1;'.repeat(30_000),
      'src/ok.ts': "import express from 'express';\nexpress();\n",
    }, { maxFileBytes: 1_000_000 });
    expect(r.architecture.coverage.filesSkipped).toBeGreaterThanOrEqual(2);
    expect(node(r, 'service:.')!.attrs.framework).toBe('express');
  });

  it('marks the scan truncated when the file limit is hit, and lowers confidence', async () => {
    const files: FileMap = { 'package.json': JSON.stringify({ dependencies: { express: '4' } }), 'src/main.ts': "import express from 'express'; express();" };
    for (let i = 0; i < 30; i++) files[`src/gen/f${String(i).padStart(2, '0')}.ts`] = 'export const a = 1;';
    const r = await scan(files, { maxFiles: 10 });
    expect(r.architecture.coverage.truncated).toBe(true);
    expect(r.warnings.join(' ')).toMatch(/limit/i);
    expect(r.confidence.score).toBeLessThanOrEqual(0.6);
  });

  it('honours the time budget', async () => {
    const files: FileMap = { 'package.json': '{}' };
    for (let i = 0; i < 20; i++) files[`src/f${i}.ts`] = "import express from 'express'; express();";
    const r = await scan(files, { timeBudgetMs: -1 });
    expect(r.architecture.coverage.truncated).toBe(true);
  });

  it('handles CRLF files, spaces and unicode in paths', async () => {
    const r = await scan({
      'package.json': JSON.stringify({ dependencies: { express: '4' } }).replace(/,/g, ',\r\n'),
      'src/cafe é/main file.ts': "import express from 'express';\r\nconst a = express();\r\na.listen(5050);\r\n",
      '.env': 'DATABASE_URL=postgres://u:p@h/d\r\nREDIS_URL=redis://h\r\n',
    });
    expect(node(r, 'service:.')!.attrs.port).toBe(5050);
    expect(node(r, 'database:postgres')).toBeDefined();
    expect(node(r, 'cache:redis')).toBeDefined();
  });

  it('does not follow symlink loops', async () => {
    await writeFiles(root, { 'package.json': '{}', 'src/a.ts': "import express from 'express'; express();" });
    try {
      await fs.symlink(root, path.join(root, 'src', 'loop'), 'junction');
    } catch {
      return; // symlinks not permitted on this machine
    }
    const r = await scanProject(root, { useCache: false });
    expect(node(r, 'service:.')).toBeDefined();
    expect(r.stats.filesWalked).toBeLessThan(20);
  });
});
