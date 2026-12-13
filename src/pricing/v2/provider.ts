import { PricingError } from '../../errors.js';
import { evaluateSnapshotAge, type SnapshotFreshness } from './age.js';
import { DEFAULT_AWS_PRICING_BASE_URL, fetchBulkPriceBook, type FetchOptions } from './bulk-fetch.js';
import { getPricingCacheDir, readCachedPriceBook, writeCachedPriceBook } from './cache.js';
import { findPriceLine, requirePriceLine, type PriceLookupQuery, type PriceResolution } from './lookup.js';
import { DEFAULT_SNAPSHOT_REGIONS } from './region-map.js';
import { PRICING_SERVICES, type PriceBook, type PriceLine, type PricingService, type PricingSourceKind } from './schema.js';
import { loadShippedSnapshot } from './snapshot.js';

export interface ResolvedPriceBook {
  priceBook: PriceBook;
  source: PricingSourceKind;
  freshness: SnapshotFreshness;
  warnings: string[];
}

export interface PricingProvider {
  readonly source: PricingSourceKind;
  getPriceBook(): Promise<PriceBook>;
  get(service: PricingService, region: string, filters?: Partial<PriceLookupQuery>): Promise<PriceLine[]>;
}

export class SnapshotPricingProvider implements PricingProvider {
  readonly source = 'snapshot' as const;
  constructor(private readonly snapshotPath?: string) {}

  async getPriceBook(): Promise<PriceBook> {
    return loadShippedSnapshot(this.snapshotPath);
  }

  async get(service: PricingService, region: string, filters?: Partial<PriceLookupQuery>): Promise<PriceLine[]> {
    const book = await this.getPriceBook();
    return filterLines(book, service, region, filters);
  }
}

export class CachedPricingProvider implements PricingProvider {
  readonly source = 'cache' as const;
  constructor(private readonly cacheDir = getPricingCacheDir()) {}

  async getPriceBook(): Promise<PriceBook> {
    const res = await readCachedPriceBook(this.cacheDir);
    if (res.status === 'ok') return res.priceBook;
    throw new PricingError(
      res.status === 'corrupt' ? res.reason : 'No cached pricing catalog found.',
      'Run `cloud-meter pricing update` to populate the local cache.'
    );
  }

  async get(service: PricingService, region: string, filters?: Partial<PriceLookupQuery>): Promise<PriceLine[]> {
    const book = await this.getPriceBook();
    return filterLines(book, service, region, filters);
  }
}

export class LiveBulkPricingProvider implements PricingProvider {
  readonly source = 'online' as const;
  constructor(
    private readonly regions: readonly string[] = DEFAULT_SNAPSHOT_REGIONS,
    private readonly services: readonly PricingService[] = PRICING_SERVICES,
    private readonly fetchOptions: FetchOptions = {}
  ) {}

  async getPriceBook(): Promise<PriceBook> {
    return fetchBulkPriceBook(this.regions, this.services, this.fetchOptions);
  }

  async get(service: PricingService, region: string, filters?: Partial<PriceLookupQuery>): Promise<PriceLine[]> {
    const book = await this.getPriceBook();
    return filterLines(book, service, region, filters);
  }
}

function filterLines(
  book: PriceBook,
  service: PricingService,
  region: string,
  filters?: Partial<PriceLookupQuery>
): PriceLine[] {
  const normRegion = region.trim().toLowerCase();
  return book.lines.filter((line) => {
    if (line.service !== service || line.region !== normRegion) return false;
    if (filters?.dimension && line.dimension !== filters.dimension) return false;
    if (filters?.attributes) {
      for (const [k, v] of Object.entries(filters.attributes)) {
        if (line.attributes[k] !== v) return false;
      }
    }
    return true;
  });
}

export interface ResolvePriceBookOptions {
  mode?: PricingSourceKind;
  snapshotPath?: string;
  cacheDir?: string;
  regions?: readonly string[];
  services?: readonly PricingService[];
  fetchOptions?: FetchOptions;
  now?: Date;
}

/**
 * Resolves the active PriceBook without hitting the network unless `mode === 'online'`.
 * Precedence in default `'cache'` mode: newer of (valid local cache, shipped snapshot).
 */
export async function resolvePriceBook(options: ResolvePriceBookOptions = {}): Promise<ResolvedPriceBook> {
  const mode = options.mode ?? 'cache';
  const warnings: string[] = [];
  const now = options.now ?? new Date();

  if (mode === 'online') {
    const regions = options.regions ?? DEFAULT_SNAPSHOT_REGIONS;
    const services = options.services ?? PRICING_SERVICES;
    const priceBook = await fetchBulkPriceBook(regions, services, options.fetchOptions);
    const freshness = evaluateSnapshotAge(priceBook.publicationDate, now);
    if (freshness.warning) warnings.push(freshness.warning);
    return { priceBook, source: 'online', freshness, warnings };
  }

  const shipped = loadShippedSnapshot(options.snapshotPath);

  if (mode === 'snapshot') {
    const freshness = evaluateSnapshotAge(shipped.publicationDate, now);
    if (freshness.warning) warnings.push(freshness.warning);
    return { priceBook: shipped, source: 'snapshot', freshness, warnings };
  }

  const cacheRes = await readCachedPriceBook(options.cacheDir);
  if (cacheRes.status === 'corrupt') {
    warnings.push(`Ignoring corrupt local pricing cache (${cacheRes.reason}); using shipped snapshot.`);
  } else if (cacheRes.status === 'ok') {
    const cachedMs = Date.parse(cacheRes.priceBook.fetchedAt);
    const shippedMs = Date.parse(shipped.fetchedAt);
    if (!Number.isFinite(shippedMs) || (Number.isFinite(cachedMs) && cachedMs >= shippedMs)) {
      const freshness = evaluateSnapshotAge(cacheRes.priceBook.publicationDate, now);
      if (freshness.warning) warnings.push(freshness.warning);
      return { priceBook: cacheRes.priceBook, source: 'cache', freshness, warnings };
    }
  }

  const freshness = evaluateSnapshotAge(shipped.publicationDate, now);
  if (freshness.warning) warnings.push(freshness.warning);
  return { priceBook: shipped, source: 'snapshot', freshness, warnings };
}

export async function updatePricingCache(options: {
  regions?: readonly string[];
  services?: readonly PricingService[];
  baseBook?: PriceBook;
  cacheDir?: string;
  fetchOptions?: FetchOptions;
} = {}): Promise<{ priceBook: PriceBook; cacheDir: string }> {
  const regions = options.regions ?? DEFAULT_SNAPSHOT_REGIONS;
  const services = options.services ?? PRICING_SERVICES;
  const cacheDir = options.cacheDir ?? getPricingCacheDir();
  const baseUrl = options.fetchOptions?.baseUrl ?? DEFAULT_AWS_PRICING_BASE_URL;

  const fetched = await fetchBulkPriceBook(regions, services, options.fetchOptions);
  const priceBook = options.baseBook ? mergePriceBooks(options.baseBook, fetched) : fetched;
  await writeCachedPriceBook(priceBook, baseUrl, cacheDir);
  return { priceBook, cacheDir };
}

function mergePriceBooks(base: PriceBook, updated: PriceBook): PriceBook {
  const updatedRegions = new Set(updated.regions);
  const updatedServices = new Set(updated.services);
  const retained = base.lines.filter(
    (line) => !(updatedRegions.has(line.region) && updatedServices.has(line.service))
  );
  const lines = [...retained, ...updated.lines].sort((a, b) => a.id.localeCompare(b.id));
  return {
    ...updated,
    regions: [...new Set([...base.regions, ...updated.regions])].sort(),
    services: [...new Set([...base.services, ...updated.services])].sort() as PricingService[],
    lines,
  };
}

export { findPriceLine, requirePriceLine, type PriceLookupQuery, type PriceResolution };
