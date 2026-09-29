import fs from 'node:fs/promises';
import path from 'node:path';
import type { ArchitectureModel } from '../model/architecture.js';
import type { Confidence } from '../model/confidence.js';
import { buildArchitecture } from './builder.js';
import { type CacheEntry, ANALYZER_VERSION, loadScanCache, saveScanCache } from './cache.js';
import {
  type Finding, type ManifestInfo, LANGUAGE_BY_EXT, LOCKFILES, extractCompose, extractDbConfig, extractDeployFile,
  extractDockerfile, extractEnv, extractManifest, extractNodeVersionFile, extractPrisma,
} from './extract.js';
import {
  EMPTY_FACTS, SOURCE_EXTENSIONS, extractSourceFacts, factsToFindings, looksMinified, nextRouteCount, worthParsing,
} from './source.js';
import { type FileEntry, type WalkOptions, walkProject } from './walker.js';

export { ANALYZER_VERSION };

export interface ScanOptions extends WalkOptions {
  /** Reuse/update .cloud-meter/cache/scan.json for parsed source files. Default true. */
  useCache?: boolean;
  /** Files larger than this are not read (except manifests). Default 1 MB. */
  maxFileBytes?: number;
  /** Concurrent file reads. Default 16. */
  concurrency?: number;
  /** Stop parsing source files after this many milliseconds and report `truncated`. Default 120,000. */
  timeBudgetMs?: number;
}

export interface ScanStats {
  durationMs: number;
  filesWalked: number;
  sourceFilesParsed: number;
  cacheHits: number;
  skipped: { tooLarge: number; minified: number; unreadable: number; symlinks: number; gitignored: number };
}

export interface ScanResult {
  architecture: ArchitectureModel;
  confidence: Confidence;
  warnings: string[];
  stats: ScanStats;
}

const COMPOSE_NAME = /^(docker-)?compose(\.[\w.-]+)?\.ya?ml$/i;
const DOCKERFILE_NAME = /^(dockerfile(\..+)?|.+\.dockerfile)$/i;
const DEPLOY_NAMES = /^(serverless\.ya?ml|template\.(ya?ml|json)|sam\.(ya?ml|json)|cdk\.json|vercel\.json|netlify\.toml|fly\.toml|render\.yaml|railway\.(json|toml)|procfile|app\.yaml)$/i;
const DBCONFIG_NAME = /^(drizzle\.config\.\w+|knexfile\.\w+|ormconfig\.\w+)$/i;
const NODE_VERSION_FILES = new Set(['.nvmrc', '.node-version', '.tool-versions']);

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await fn(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

/**
 * Scans a project directory and returns the Architecture Model with evidence, confidence and warnings.
 * Local only: nothing leaves the machine and no source text is stored (only hashes and redacted notes).
 */
export async function scanProject(root: string, options: ScanOptions = {}): Promise<ScanResult> {
  const started = Date.now();
  const maxFileBytes = options.maxFileBytes ?? 1024 * 1024;
  const concurrency = options.concurrency ?? 16;
  const timeBudgetMs = options.timeBudgetMs ?? 120_000;
  const useCache = options.useCache ?? true;

  const walk = await walkProject(root, options);
  const stats: ScanStats = {
    durationMs: 0,
    filesWalked: walk.files.length,
    sourceFilesParsed: 0,
    cacheHits: 0,
    skipped: { tooLarge: 0, minified: 0, unreadable: 0, symlinks: walk.skipped.symlinks, gitignored: walk.skipped.gitignored },
  };

  const findings: Finding[] = [];
  const manifests = new Map<string, ManifestInfo>();
  const languages: Record<string, number> = {};
  let packageManager: string | undefined;
  let pnpmWorkspace = false;
  let parseFailures = 0;
  let truncated = walk.truncated;

  const readText = async (file: FileEntry, limit = maxFileBytes): Promise<string | undefined> => {
    try {
      const stat = await fs.stat(file.abs);
      if (stat.size > limit) {
        stats.skipped.tooLarge++;
        return undefined;
      }
      return await fs.readFile(file.abs, 'utf-8');
    } catch {
      stats.skipped.unreadable++;
      return undefined;
    }
  };

  // Language census and lockfiles need no file reads.
  for (const file of walk.files) {
    const language = LANGUAGE_BY_EXT[file.ext];
    if (language) languages[language] = (languages[language] ?? 0) + 1;
    if (LOCKFILES[file.name] && file.rel === file.name) packageManager ??= LOCKFILES[file.name];
    if (file.name === 'pnpm-workspace.yaml') pnpmWorkspace = true;
  }

  // Tier 1: small config-like files (manifests, env, compose, Docker, ORM configs, deploy hints).
  const configFiles = walk.files.filter((f) =>
    f.name === 'package.json' || f.name.startsWith('.env') || f.ext === '.prisma' || COMPOSE_NAME.test(f.name) ||
    DOCKERFILE_NAME.test(f.name) || DBCONFIG_NAME.test(f.name) || DEPLOY_NAMES.test(f.name) || f.ext === '.tf' ||
    NODE_VERSION_FILES.has(f.name));

  const tier1 = await mapLimit(configFiles, concurrency, async (file) => {
    const content = await readText(file);
    if (content === undefined) return { findings: [] as Finding[] };
    const name = file.name;

    if (name === 'package.json') {
      const result = extractManifest(file.rel, content);
      return { findings: result.findings, manifest: result.info ? { dir: path.posix.dirname(file.rel) === '.' ? '' : path.posix.dirname(file.rel), info: result.info } : undefined, parseError: result.parseError };
    }
    if (name.startsWith('.env')) return { findings: extractEnv(file.rel, content) };
    if (file.ext === '.prisma') return { findings: extractPrisma(file.rel, content) };
    if (COMPOSE_NAME.test(name)) return { findings: extractCompose(file.rel, content) };
    if (DOCKERFILE_NAME.test(name)) return { findings: extractDockerfile(file.rel, content) };
    if (DBCONFIG_NAME.test(name)) return { findings: extractDbConfig(file.rel, name, content) };
    if (NODE_VERSION_FILES.has(name)) return { findings: extractNodeVersionFile(file.rel, name, content) };
    return { findings: extractDeployFile(file.rel, name, content) };
  });

  for (const result of tier1) {
    findings.push(...result.findings);
    if ('manifest' in result && result.manifest) manifests.set(result.manifest.dir, result.manifest.info);
    if ('parseError' in result && result.parseError) parseFailures++;
  }
  for (const info of manifests.values()) packageManager ??= info.packageManager;

  // Tier 2: source files. Cached by size+mtime; only files that mention a known package are parsed.
  const sourceFiles = walk.files.filter((f) => SOURCE_EXTENSIONS.has(f.ext) && !f.name.endsWith('.d.ts'));
  const cache = useCache ? await loadScanCache(root) : new Map<string, CacheEntry>();
  const nextCache = new Map<string, CacheEntry>();
  let cacheDirty = cache.size === 0;
  const deadline = started + timeBudgetMs;

  const tier2 = await mapLimit(sourceFiles, concurrency, async (file) => {
    if (Date.now() > deadline) {
      truncated = true;
      return { findings: [] as Finding[] };
    }
    let stat;
    try {
      stat = await fs.stat(file.abs);
    } catch {
      stats.skipped.unreadable++;
      return { findings: [] as Finding[] };
    }
    if (stat.size > maxFileBytes) {
      stats.skipped.tooLarge++;
      return { findings: [] as Finding[] };
    }

    // Either reuse the cached facts or compute them; both paths then go through the same accounting,
    // so a warm scan reports exactly what a cold scan would.
    let entry = cache.get(file.rel);
    if (entry && entry.size === stat.size && entry.mtimeMs === stat.mtimeMs) {
      stats.cacheHits++;
    } else {
      cacheDirty = true;
      let content: string;
      try {
        content = await fs.readFile(file.abs, 'utf-8');
      } catch {
        stats.skipped.unreadable++;
        return { findings: [] as Finding[] };
      }

      const routeCount = nextRouteCount(file.rel, content);
      let facts = EMPTY_FACTS;
      let parsed = false;
      let failed = false;
      const minified = looksMinified(content);

      if (!minified && worthParsing(content)) {
        parsed = true;
        const result = extractSourceFacts(content);
        facts = result.facts;
        failed = result.failed;
      }
      if (routeCount > 0) facts = { ...facts, routes: facts.routes + routeCount };
      entry = { size: stat.size, mtimeMs: stat.mtimeMs, parsed, failed, minified, facts };
    }

    nextCache.set(file.rel, entry);
    if (entry.minified) stats.skipped.minified++;
    if (entry.parsed) stats.sourceFilesParsed++;
    if (entry.failed) parseFailures++;

    const found = factsToFindings(file.rel, entry.facts);
    if (entry.facts.routes > 0) {
      found.push({
        component: 'api:routes', kind: 'routes', file: file.rel, method: 'ast', strength: 0.7,
        note: `${entry.facts.routes} route(s)`, attrs: { count: entry.facts.routes },
      });
    }
    return { findings: found };
  });

  for (const result of tier2) findings.push(...result.findings);

  if (useCache && !truncated && (cacheDirty || nextCache.size !== cache.size)) {
    await saveScanCache(root, nextCache);
  }

  const skippedTotal = stats.skipped.tooLarge + stats.skipped.minified + stats.skipped.unreadable;
  const built = buildArchitecture({
    rootName: path.basename(path.resolve(root)),
    findings,
    manifests,
    languages,
    packageManager,
    pnpmWorkspace,
    coverage: { filesScanned: walk.files.length - skippedTotal, filesSkipped: skippedTotal, parseFailures, truncated },
    buildOutputSeen: walk.buildOutputDirsSeen.length > 0,
    sourceFilesParsed: stats.sourceFilesParsed,
  });

  stats.durationMs = Date.now() - started;
  return { architecture: built.architecture, confidence: built.confidence, warnings: built.warnings, stats };
}
