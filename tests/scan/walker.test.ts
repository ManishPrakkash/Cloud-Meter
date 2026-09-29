import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { walkProject } from '../../src/scan/walker.js';
import { writeFiles, type FileMap } from '../helpers/fixtures.js';

let root: string;
beforeEach(async () => { root = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-walk-')); });
afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

async function walk(files: FileMap, options: Parameters<typeof walkProject>[1] = {}) {
  await writeFiles(root, files);
  return walkProject(root, options);
}
const rels = (r: Awaited<ReturnType<typeof walkProject>>) => r.files.map((f) => f.rel);

describe('walkProject', () => {
  it('returns files in a stable byte-order, depth-first, with forward-slash paths', async () => {
    const r = await walk({ 'c.ts': '', 'a.ts': '', 'z/y.ts': '', 'z/a/x.ts': '', 'B.ts': '' });
    expect(rels(r)).toEqual(['B.ts', 'a.ts', 'c.ts', 'z/a/x.ts', 'z/y.ts']);
    expect(r.files[0]).toMatchObject({ name: 'B.ts', ext: '.ts' });
  });

  it('skips dependency, VCS, cache and tool directories at any depth', async () => {
    const r = await walk({
      'keep.ts': '', 'node_modules/x/i.js': '', 'packages/a/node_modules/y/i.js': '', '.git/config': '',
      '.next/cache/c.js': '', 'coverage/lcov.info': '', '.cloud-meter/workload.json': '', 'cloud-meter-out/terraform/main.tf': '',
      '.terraform/providers/x': '', 'vendor/lib.php': '',
    });
    expect(rels(r)).toEqual(['keep.ts']);
  });

  it('records build-output directories that were skipped', async () => {
    const r = await walk({ 'dist/a.js': '', 'apps/x/build/b.js': '', 'src/ok.ts': '' });
    expect(rels(r)).toEqual(['src/ok.ts']);
    expect(r.buildOutputDirsSeen.sort()).toEqual(['apps/x/build', 'dist']);
  });

  describe('.gitignore', () => {
    it('applies root patterns, directory patterns and negations', async () => {
      const r = await walk({
        '.gitignore': '*.log\ngenerated/\n!keep.log\n/secret.ts\n',
        'a.log': '', 'keep.log': '', 'generated/x.ts': '', 'src/generated/y.ts': '', 'secret.ts': '', 'src/secret.ts': '', 'ok.ts': '',
      });
      expect(rels(r)).toEqual(['.gitignore', 'keep.log', 'ok.ts', 'src/secret.ts']);
      expect(r.gitignoreFilesRead).toBe(1);
      expect(r.skipped.gitignored).toBeGreaterThan(0);
    });

    it('applies nested .gitignore files relative to their own folder', async () => {
      const r = await walk({
        'apps/api/.gitignore': 'local/\n*.tmp\n',
        'apps/api/local/a.ts': '', 'apps/api/b.tmp': '', 'apps/api/c.ts': '',
        'apps/web/local/d.ts': '', 'apps/web/e.tmp': '',
      });
      expect(rels(r)).toEqual(['apps/api/.gitignore', 'apps/api/c.ts', 'apps/web/e.tmp', 'apps/web/local/d.ts']);
    });

    it('can be disabled', async () => {
      const r = await walk({ '.gitignore': 'x.ts\n', 'x.ts': '' }, { respectGitignore: false });
      expect(rels(r)).toContain('x.ts');
    });

    it('tolerates a directory named .gitignore', async () => {
      const r = await walk({ '.gitignore/inner.txt': 'x', 'a.ts': '' });
      expect(rels(r)).toContain('a.ts');
    });
  });

  it('truncates deterministically at maxFiles and says so', async () => {
    const files: FileMap = {};
    for (let i = 0; i < 20; i++) files[`f${String(i).padStart(2, '0')}.ts`] = '';
    const a = await walk(files, { maxFiles: 5 });
    expect(a.truncated).toBe(true);
    expect(rels(a)).toEqual(['f00.ts', 'f01.ts', 'f02.ts', 'f03.ts', 'f04.ts']);
    const b = await walkProject(root, { maxFiles: 5 });
    expect(rels(b)).toEqual(rels(a));
  });

  it('is not truncated when exactly at the limit', async () => {
    const r = await walk({ 'a.ts': '', 'b.ts': '' }, { maxFiles: 2 });
    expect(r.truncated).toBe(false);
  });

  it('stops descending past maxDepth', async () => {
    const r = await walk({ 'a.ts': '', 'l1/b.ts': '', 'l1/l2/c.ts': '', 'l1/l2/l3/d.ts': '' }, { maxDepth: 2 });
    expect(rels(r)).toEqual(['a.ts', 'l1/b.ts', 'l1/l2/c.ts']);
    expect(r.skipped.tooDeep).toBe(1);
  });

  it('does not follow symlinks', async () => {
    await writeFiles(root, { 'real/a.ts': '' });
    try {
      await fs.symlink(path.join(root, 'real'), path.join(root, 'link'), 'junction');
    } catch {
      return; // not permitted on this machine
    }
    const r = await walkProject(root);
    expect(rels(r)).toEqual(['real/a.ts']);
  });

  it('handles an empty directory and a missing directory without throwing', async () => {
    expect((await walkProject(root)).files).toEqual([]);
    const missing = await walkProject(path.join(root, 'nope'));
    expect(missing.files).toEqual([]);
    expect(missing.skipped.unreadableDirs).toBe(1);
  });
});
