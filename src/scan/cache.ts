import path from 'node:path';
import { z } from 'zod';
import { getCloudMeterDir } from '../core/paths.js';
import { type ArtifactDef, readArtifact, writeArtifact } from '../persist/store.js';
import type { SourceFacts } from './source.js';

/** Bump when extraction logic changes in a way that alters the facts for the same file content. */
export const ANALYZER_VERSION = '2.0.0';

const AttrValue = z.union([z.string(), z.number(), z.boolean()]);

const SourceFactsSchema = z.object({
  modules: z.array(z.object({ name: z.string(), line: z.number() })),
  calls: z.array(z.object({
    kind: z.string(), component: z.string(), line: z.number(), attrs: z.record(z.string(), AttrValue).optional(),
  })),
  routes: z.number(),
});

const CacheEntrySchema = z.object({
  size: z.number(),
  mtimeMs: z.number(),
  /** The file was actually parsed (it mentioned a known package). */
  parsed: z.boolean(),
  failed: z.boolean(),
  minified: z.boolean(),
  facts: SourceFactsSchema,
});

const ScanCacheSchema = z.object({
  analyzerVersion: z.string(),
  files: z.record(z.string(), CacheEntrySchema),
});

export type CacheEntry = z.infer<typeof CacheEntrySchema>;
export type ScanCache = z.infer<typeof ScanCacheSchema>;

export const SCAN_CACHE_DEF: ArtifactDef<ScanCache> = {
  name: 'cm.scan-cache',
  version: 1,
  kind: 'cache',
  schema: ScanCacheSchema,
};

export function scanCachePath(root: string): string {
  return path.join(getCloudMeterDir(root), 'cache', 'scan.json');
}

/** Returns cached per-file facts, or an empty map if the cache is missing, stale or unusable. */
export async function loadScanCache(root: string): Promise<Map<string, CacheEntry>> {
  try {
    const result = await readArtifact(SCAN_CACHE_DEF, scanCachePath(root));
    if (result.status === 'ok' && result.data.analyzerVersion === ANALYZER_VERSION) {
      return new Map(Object.entries(result.data.files));
    }
  } catch {
    // A cache must never break a scan.
  }
  return new Map();
}

/** Best-effort write: read-only checkouts (CI) simply skip caching. */
export async function saveScanCache(root: string, entries: Map<string, CacheEntry>): Promise<void> {
  try {
    const files = Object.fromEntries([...entries.entries()].sort(([a], [b]) => (a < b ? -1 : 1)));
    await writeArtifact(SCAN_CACHE_DEF, scanCachePath(root), { analyzerVersion: ANALYZER_VERSION, files });
  } catch {
    // ignore
  }
}

export type { SourceFacts };
