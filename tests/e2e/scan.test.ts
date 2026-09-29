import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeProject, expressPrismaPostgres } from '../helpers/project.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BIN = path.join(ROOT, 'src', 'bin.ts');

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
let pgApp: string;
let emptyApp: string;

beforeAll(async () => {
  base = fs.mkdtempSync(path.join(os.tmpdir(), 'cloud-meter-e2e-scan-'));
  pgApp = path.join(base, 'pg-app');
  emptyApp = path.join(base, 'empty-app');
  await writeProject(pgApp, expressPrismaPostgres());
  await writeProject(emptyApp, {});
});

afterAll(() => {
  fs.rmSync(base, { recursive: true, force: true });
});

describe('scan command', () => {
  it('prints a readable summary with confidence and evidence on request', () => {
    const r = cli(['scan', pgApp, '--explain', '--no-cache']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('Architecture confidence');
    expect(r.stdout).toContain('framework=express');
    expect(r.stdout).toContain('database:postgres');
    expect(r.stdout).toMatch(/index\.ts:\d+/); // evidence points at a file and line
    expect(r.stdout).not.toContain('user:pw'); // .env credentials are never printed
  });

  it('--json prints a single valid JSON document', () => {
    const r = cli(['scan', pgApp, '--json', '--no-cache']);
    expect(r.code).toBe(0);
    const parsed = JSON.parse(r.stdout);
    expect(parsed.schema).toBe('cm.scan');
    expect(parsed.architecture.nodes.length).toBeGreaterThan(0);
    expect(parsed.confidence.score).toBeLessThanOrEqual(0.95);
  });

  it('exits 2 for a path that does not exist', () => {
    const r = cli(['scan', path.join(base, 'nope')]);
    expect(r.code).toBe(2);
    expect(r.stderr).toMatch(/Path does not exist/);
  });

  it('reports an empty project honestly instead of guessing', () => {
    const r = cli(['scan', emptyApp, '--no-cache']);
    expect(r.code).toBe(0);
    expect(r.stdout).toContain('No components detected');
  });

  it('writes the cache only when allowed', () => {
    const dir = path.join(base, 'cache-check');
    fs.cpSync(pgApp, dir, { recursive: true });
    fs.rmSync(path.join(dir, '.cloud-meter'), { recursive: true, force: true });
    cli(['scan', dir, '--no-cache']);
    expect(fs.existsSync(path.join(dir, '.cloud-meter', 'cache', 'scan.json'))).toBe(false);
    cli(['scan', dir]);
    expect(fs.existsSync(path.join(dir, '.cloud-meter', 'cache', 'scan.json'))).toBe(true);
  });
});

describe('estimate uses the new scanner', () => {
  it('detects Mongoose-only apps (was: database unknown, no database priced)', () => {
    const dir = path.join(base, 'mongoose-only');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ dependencies: { express: '4', mongoose: '8' } }));
    fs.writeFileSync(path.join(dir, 'index.ts'), "import express from 'express';\nimport mongoose from 'mongoose';\nexpress();\n");
    const r = cli(['estimate', dir, '--ci', '--mau', '100', '--json']);
    expect(r.code).toBe(0);
    const out = JSON.parse(r.stdout);
    expect(out.workload.topology).toMatchObject({ framework: 'express', orm: 'mongoose', database: 'mongodb' });
    expect(out.pricing.items.map((i: { description: string }) => i.description).join(' ')).toMatch(/DocumentDB/);
  });

  it('reports an honest (not 100/100) confidence score', () => {
    const r = cli(['estimate', pgApp, '--ci', '--mau', '100', '--json']);
    expect(r.code).toBe(0);
    expect(JSON.parse(r.stdout).workload.topology.confidenceScore).toBeLessThan(96);
  });
});
