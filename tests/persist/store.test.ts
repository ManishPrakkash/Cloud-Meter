import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { z } from 'zod';
import { readArtifact, writeArtifact, type ArtifactDef } from '../../src/persist/store.js';
import { UsageError } from '../../src/errors.js';

const PersonV3 = z.object({ fullName: z.string(), age: z.number().int().min(0) });
type PersonV3 = z.infer<typeof PersonV3>;

function def(overrides: Partial<ArtifactDef<PersonV3>> = {}): ArtifactDef<PersonV3> {
  return {
    name: 'cm.test',
    version: 3,
    kind: 'artifact',
    schema: PersonV3,
    migrations: {
      // v1 stored { name }, v2 added age, v3 renamed name -> fullName
      1: (d) => ({ ...(d as object), age: 0 }),
      2: (d) => {
        const { name, ...rest } = d as { name: string };
        return { ...rest, fullName: name };
      },
    },
    ...overrides,
  };
}

let dir: string;
let file: string;

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-store-'));
  file = path.join(dir, 'nested', 'thing.json');
});

afterEach(async () => {
  await fs.rm(dir, { recursive: true, force: true });
});

async function writeRaw(content: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, typeof content === 'string' ? content : JSON.stringify(content));
}

describe('writeArtifact / readArtifact', () => {
  it('round-trips data with a schema/version header, creating directories', async () => {
    await writeArtifact(def(), file, { fullName: 'Ada', age: 36 });

    const onDisk = JSON.parse(await fs.readFile(file, 'utf-8'));
    expect(onDisk).toMatchObject({ schema: 'cm.test', version: 3, data: { fullName: 'Ada', age: 36 } });
    expect(await fs.readFile(file, 'utf-8')).toMatch(/\n$/);

    expect(await readArtifact(def(), file)).toEqual({ status: 'ok', data: { fullName: 'Ada', age: 36 }, version: 3 });
  });

  it('reports a missing file without throwing', async () => {
    expect(await readArtifact(def(), file)).toEqual({ status: 'missing' });
  });

  it('refuses to write invalid data and leaves no file behind', async () => {
    await expect(writeArtifact(def(), file, { fullName: 'Ada', age: -1 })).rejects.toThrow(/Refusing to write invalid/);
    await expect(fs.access(file)).rejects.toThrow();
  });

  it('leaves no temp files behind and overwrites atomically', async () => {
    await writeArtifact(def(), file, { fullName: 'A', age: 1 });
    await writeArtifact(def(), file, { fullName: 'B', age: 2 });
    const files = await fs.readdir(path.dirname(file));
    expect(files).toEqual(['thing.json']);
    expect((await readArtifact(def(), file))).toMatchObject({ data: { fullName: 'B' } });
  });

  it('strips unknown fields (schema is authoritative)', async () => {
    await writeRaw({ schema: 'cm.test', version: 3, data: { fullName: 'Ada', age: 3, extra: 'x' } });
    const result = await readArtifact(def(), file);
    expect(result).toMatchObject({ status: 'ok' });
    expect((result as { data: object }).data).not.toHaveProperty('extra');
  });
});

describe('migrations', () => {
  it('migrates old versions step by step', async () => {
    await writeRaw({ schema: 'cm.test', version: 1, data: { name: 'Grace' } });
    expect(await readArtifact(def(), file)).toEqual({
      status: 'migrated', data: { fullName: 'Grace', age: 0 }, fromVersion: 1, version: 3,
    });
  });

  it('migrates from an intermediate version', async () => {
    await writeRaw({ schema: 'cm.test', version: 2, data: { name: 'Grace', age: 40 } });
    expect(await readArtifact(def(), file)).toMatchObject({ status: 'migrated', fromVersion: 2, data: { fullName: 'Grace', age: 40 } });
  });

  it('fails clearly when a migration step is missing', async () => {
    await writeRaw({ schema: 'cm.test', version: 1, data: { name: 'x' } });
    const error = await readArtifact(def({ migrations: {} }), file).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/no migration from schema version 1 to 2/);
  });

  it('fails clearly when a migration throws', async () => {
    await writeRaw({ schema: 'cm.test', version: 1, data: { name: 'x' } });
    const boom = def({ migrations: { 1: () => { throw new Error('boom'); } } });
    const error = await readArtifact(boom, file).then(() => null, (e) => e);
    expect(error.message).toMatch(/migration from version 1 failed \(boom\)/);
  });

  it('validates the migrated result against the current schema', async () => {
    await writeRaw({ schema: 'cm.test', version: 1, data: {} });
    const error = await readArtifact(def(), file).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/invalid content/);
  });
});

describe('unusable files follow the artifact kind', () => {
  const cases: Array<[string, () => Promise<void>, RegExp]> = [
    ['invalid JSON', () => writeRaw('{oops'), /not valid JSON/],
    ['no header', () => writeRaw({ hello: 'world' }), /missing schema\/version header/],
    ['wrong schema name', () => writeRaw({ schema: 'cm.other', version: 3, data: {} }), /expected schema "cm.test"/],
    ['newer version', () => writeRaw({ schema: 'cm.test', version: 99, data: {} }), /newer Cloud-Meter/],
    ['invalid content', () => writeRaw({ schema: 'cm.test', version: 3, data: { fullName: 5 } }), /invalid content/],
    ['version zero', () => writeRaw({ schema: 'cm.test', version: 0, data: {} }), /header/],
    ['fractional version', () => writeRaw({ schema: 'cm.test', version: 1.5, data: {} }), /header/],
  ];

  it.each(cases)('%s: config/artifact throw a clear UsageError', async (_name, setup, message) => {
    await setup();
    for (const kind of ['config', 'artifact'] as const) {
      const error = await readArtifact(def({ kind }), file).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(UsageError);
      expect(error.message).toMatch(message);
      expect(error.message).toContain(file);
    }
  });

  it.each(cases)('%s: cache is ignored so it can be recomputed', async (_name, setup, message) => {
    await setup();
    const result = await readArtifact(def({ kind: 'cache' }), file);
    expect(result.status).toBe('ignored');
    expect((result as { reason: string }).reason).toMatch(message);
  });

  it('newer versions get an upgrade hint', async () => {
    await writeRaw({ schema: 'cm.test', version: 99, data: {} });
    const error = await readArtifact(def(), file).then(() => null, (e) => e);
    expect(error.hint).toMatch(/Upgrade Cloud-Meter/);
  });
});
