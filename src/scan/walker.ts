import fs from 'node:fs/promises';
import path from 'node:path';
import ignore, { type Ignore } from 'ignore';

/** Directory names that never contain first-party source. Matched by exact name at any depth. */
export const DEFAULT_IGNORED_DIRS = new Set([
  'node_modules', '.git', '.hg', '.svn',
  '.next', '.nuxt', '.svelte-kit', '.turbo', '.cache', '.parcel-cache', '.vercel', '.netlify',
  'dist', 'build', 'out', 'coverage', 'vendor', 'storybook-static',
  '.venv', 'venv', '__pycache__', '.tox',
  '.terraform', '.serverless', '.aws-sam', '.idea', '.vscode',
  '.cloud-meter', 'cloud-meter-out',
]);

/** Names that indicate build output; if that is all a project contains, analysis quality is poor. */
export const BUILD_OUTPUT_DIRS = new Set(['dist', 'build', 'out']);

export interface WalkOptions {
  /** Honour .gitignore files (root and nested). Default true. */
  respectGitignore?: boolean;
  /** Stop after this many files and report `truncated`. Default 60,000. */
  maxFiles?: number;
  /** Maximum directory depth below the root. Default 20. */
  maxDepth?: number;
}

export interface FileEntry {
  /** Path relative to the root, always with forward slashes. */
  rel: string;
  abs: string;
  name: string;
  /** Lower-case extension including the dot, or "" if none. */
  ext: string;
}

export interface WalkResult {
  files: FileEntry[];
  truncated: boolean;
  skipped: { symlinks: number; gitignored: number; unreadableDirs: number; tooDeep: number };
  /** Build-output directories that were skipped (dist, build, out) and contained something. */
  buildOutputDirsSeen: string[];
  gitignoreFilesRead: number;
}

interface IgnoreLevel {
  /** Directory (relative to root, forward slashes, "" for the root) the patterns are relative to. */
  base: string;
  ig: Ignore;
}

const toPosix = (p: string) => p.split(path.sep).join('/');

async function loadGitignore(dirAbs: string): Promise<Ignore | undefined> {
  try {
    const content = await fs.readFile(path.join(dirAbs, '.gitignore'), 'utf-8');
    return ignore().add(content);
  } catch {
    return undefined;
  }
}

function isIgnoredBy(levels: IgnoreLevel[], rel: string, isDir: boolean): boolean {
  for (const { base, ig } of levels) {
    const local = base === '' ? rel : rel.slice(base.length + 1);
    if (local === '') continue;
    if (ig.ignores(isDir ? `${local}/` : local)) return true;
  }
  return false;
}

/**
 * Lists the first-party files of a project in a deterministic order (sorted, depth-first).
 * Symlinks are never followed (no loops, no escaping the root).
 */
export async function walkProject(root: string, options: WalkOptions = {}): Promise<WalkResult> {
  const respectGitignore = options.respectGitignore ?? true;
  const maxFiles = options.maxFiles ?? 60_000;
  const maxDepth = options.maxDepth ?? 20;

  const result: WalkResult = {
    files: [],
    truncated: false,
    skipped: { symlinks: 0, gitignored: 0, unreadableDirs: 0, tooDeep: 0 },
    buildOutputDirsSeen: [],
    gitignoreFilesRead: 0,
  };

  async function visit(dirAbs: string, dirRel: string, depth: number, levels: IgnoreLevel[]): Promise<void> {
    if (result.truncated) return;

    let entries: import('node:fs').Dirent[];
    try {
      entries = await fs.readdir(dirAbs, { withFileTypes: true });
    } catch {
      result.skipped.unreadableDirs++;
      return;
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    let activeLevels = levels;
    if (respectGitignore && entries.some((e) => e.name === '.gitignore' && e.isFile())) {
      const ig = await loadGitignore(dirAbs);
      if (ig) {
        result.gitignoreFilesRead++;
        activeLevels = [...levels, { base: dirRel, ig }];
      }
    }

    for (const entry of entries) {
      if (result.truncated) return;
      const rel = dirRel === '' ? entry.name : `${dirRel}/${entry.name}`;
      const abs = path.join(dirAbs, entry.name);

      if (entry.isSymbolicLink()) {
        result.skipped.symlinks++;
        continue;
      }

      if (entry.isDirectory()) {
        if (DEFAULT_IGNORED_DIRS.has(entry.name)) {
          if (BUILD_OUTPUT_DIRS.has(entry.name)) result.buildOutputDirsSeen.push(rel);
          continue;
        }
        if (respectGitignore && isIgnoredBy(activeLevels, rel, true)) {
          result.skipped.gitignored++;
          continue;
        }
        if (depth + 1 > maxDepth) {
          result.skipped.tooDeep++;
          continue;
        }
        await visit(abs, rel, depth + 1, activeLevels);
        continue;
      }

      if (!entry.isFile()) continue;

      if (respectGitignore && isIgnoredBy(activeLevels, rel, false)) {
        result.skipped.gitignored++;
        continue;
      }

      if (result.files.length >= maxFiles) {
        result.truncated = true;
        return;
      }
      result.files.push({ rel: toPosix(rel), abs, name: entry.name, ext: path.extname(entry.name).toLowerCase() });
    }
  }

  await visit(root, '', 0, []);
  return result;
}
