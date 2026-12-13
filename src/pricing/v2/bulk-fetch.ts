import { PricingError } from '../../errors.js';
import {
  assertValidAwsBulkOffer,
  normalizeNatGatewayRows,
  normalizeOfferByService,
  SERVICE_OFFER_CODES,
  type AwsBulkOfferPayload,
  type Ec2NatCsvRow,
} from './normalize.js';
import {
  NORMALIZER_VERSION,
  PRICING_SERVICES,
  PRICING_SNAPSHOT_SCHEMA,
  PRICING_SNAPSHOT_VERSION,
  type PriceBook,
  type PriceLine,
  type PricingService,
} from './schema.js';

export const DEFAULT_AWS_PRICING_BASE_URL = 'https://pricing.us-east-1.amazonaws.com';
const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_BYTES = 120 * 1024 * 1024;
const DEFAULT_RETRIES = 2;

export interface FetchOptions {
  baseUrl?: string;
  timeoutMs?: number;
  maxBytes?: number;
  retries?: number;
  fetchImpl?: typeof fetch;
  onProgress?: (msg: string) => void;
  onWarning?: (msg: string) => void;
}

export interface RegionIndexPayload {
  publicationDate?: string;
  regions?: Record<string, { currentVersionUrl?: string }>;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface FetchedResponse {
  response: Response;
  timeoutMs: number;
  cleanup(): void;
}

async function fetchWithRetry(url: string, opts: FetchOptions = {}): Promise<FetchedResponse> {
  const fetchFn = opts.fetchImpl ?? fetch;
  const timeoutMs = opts.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const retries = opts.retries ?? DEFAULT_RETRIES;

  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(url, { signal: controller.signal });
      if (response.ok) {
        return { response, timeoutMs, cleanup: () => clearTimeout(timer) };
      }
      clearTimeout(timer);
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        await response.body?.cancel().catch(() => {});
        throw new PricingError(
          `AWS Pricing API returned HTTP ${response.status} for ${url}.`,
          'Check that the region or service code is valid and try again later.'
        );
      }
      lastErr = new PricingError(`AWS Pricing API returned HTTP ${response.status} for ${url}.`);
      await response.body?.cancel().catch(() => {});
    } catch (err) {
      clearTimeout(timer);
      if (err instanceof PricingError && attempt === retries) throw err;
      if (err instanceof PricingError && err.message.includes('HTTP 4')) throw err;
      lastErr = err;
    }

    if (attempt < retries) {
      await sleep(250 * (attempt + 1));
    }
  }

  const msg = lastErr instanceof Error && lastErr.name === 'AbortError'
    ? `Timed out after ${timeoutMs} ms fetching ${url}.`
    : lastErr instanceof Error
      ? lastErr.message
      : String(lastErr);
  throw new PricingError(`Failed to download AWS pricing data: ${msg}`, 'Check your network connection or retry later.');
}

export async function fetchBulkJson<T = unknown>(url: string, opts: FetchOptions = {}): Promise<T> {
  const maxBytes = opts.maxBytes ?? DEFAULT_MAX_BYTES;
  const { response, timeoutMs, cleanup } = await fetchWithRetry(url, opts);

  try {
    const contentLength = response.headers.get('content-length');
    if (contentLength && Number(contentLength) > maxBytes) {
      throw new PricingError(`Pricing response (${contentLength} bytes) exceeds safety limit (${maxBytes} bytes).`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      const text = await response.text();
      if (Buffer.byteLength(text, 'utf8') > maxBytes) {
        throw new PricingError(`Pricing response exceeds safety limit (${maxBytes} bytes).`);
      }
      try {
        return JSON.parse(text) as T;
      } catch (err) {
        throw new PricingError(`Invalid JSON from AWS Pricing API (${url}): ${(err as Error).message}`);
      }
    }

    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        throw new PricingError(`Pricing response exceeded safety limit (${maxBytes} bytes) for ${url}.`);
      }
      chunks.push(value);
    }

    const text = Buffer.concat(chunks).toString('utf8');
    try {
      return JSON.parse(text) as T;
    } catch (err) {
      throw new PricingError(`Invalid JSON from AWS Pricing API (${url}): ${(err as Error).message}`);
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new PricingError(`Timed out after ${timeoutMs} ms fetching ${url}.`);
    }
    throw err;
  } finally {
    cleanup();
  }
}

/** Parses one CSV line with RFC-4180 quoted fields. */
export function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      fields.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

/**
 * Streams a regional AmazonEC2 bulk CSV and extracts only the OnDemand zonal NAT Gateway rows
 * (`NatGateway-Hours` and `NatGateway-Bytes`), avoiding buffering hundreds of MBs in memory.
 */
export async function fetchEc2NatRowsFromCsv(
  url: string,
  opts: FetchOptions = {}
): Promise<{ publicationDate?: string; rows: Ec2NatCsvRow[] }> {
  const fetched = await fetchWithRetry(url, { ...opts, timeoutMs: opts.timeoutMs ?? 240_000 });
  try {
    return await parseEc2NatResponse(fetched.response);
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new PricingError(`Timed out after ${fetched.timeoutMs} ms fetching ${url}.`);
    }
    throw err;
  } finally {
    fetched.cleanup();
  }
}

async function parseEc2NatResponse(
  response: Response
): Promise<{ publicationDate?: string; rows: Ec2NatCsvRow[] }> {
  const reader = response.body?.getReader();
  const rows: Ec2NatCsvRow[] = [];
  let publicationDate: string | undefined;

  const processLines = (linesIter: Iterable<string>, state: { header?: string[]; idx: Record<string, number> }) => {
    for (const rawLine of linesIter) {
      const line = rawLine.trim();
      if (!line) continue;

      if (!state.header) {
        if (line.startsWith('"Publication Date"') || line.startsWith('Publication Date')) {
          const cols = parseCsvLine(line);
          if (cols[1]) publicationDate = cols[1];
          continue;
        }
        if (line.startsWith('"SKU"') || line.startsWith('SKU,')) {
          state.header = parseCsvLine(line);
          state.header.forEach((name, index) => {
            state.idx[name] = index;
          });
        }
        continue;
      }

      if (!line.includes('NatGateway-') || line.includes('RegionalNatGateway')) continue;
      const cols = parseCsvLine(line);
      const get = (col: string) => cols[state.idx[col]] ?? '';
      if (get('TermType') !== 'OnDemand' || get('Currency') !== 'USD') continue;
      const usageType = get('usageType');
      if (!/(^|-)NatGateway-(Hours|Bytes)$/.test(usageType)) continue;
      const usd = Number(get('PricePerUnit'));
      if (!Number.isFinite(usd) || usd < 0) continue;

      rows.push({
        sku: get('SKU'),
        rateCode: get('RateCode') || undefined,
        usageType,
        unit: get('Unit'),
        usd,
        description: get('PriceDescription') || undefined,
      });
    }
  };

  const state: { header?: string[]; idx: Record<string, number> } = { idx: {} };
  if (!reader) {
    processLines(await response.text().then((t) => t.split(/\r?\n/)), state);
    return { publicationDate, rows };
  }

  const decoder = new TextDecoder();
  let buffer = '';
  let foundHours = false;
  let foundBytes = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split(/\r?\n/);
    buffer = parts.pop() ?? '';
    processLines(parts, state);
    for (const r of rows) {
      if (r.usageType.endsWith('NatGateway-Hours')) foundHours = true;
      if (r.usageType.endsWith('NatGateway-Bytes')) foundBytes = true;
    }
    if (foundHours && foundBytes) {
      await reader.cancel().catch(() => {});
      break;
    }
  }
  if (buffer && !(foundHours && foundBytes)) {
    processLines([buffer], state);
  }

  return { publicationDate, rows };
}

async function mapConcurrent<T, R>(
  items: readonly T[],
  concurrency: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const idx = next++;
      results[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return results;
}

export async function fetchBulkPriceBook(
  regions: readonly string[],
  services: readonly PricingService[] = PRICING_SERVICES,
  opts: FetchOptions = {}
): Promise<PriceBook> {
  const baseUrl = (opts.baseUrl ?? DEFAULT_AWS_PRICING_BASE_URL).replace(/\/+$/, '');
  const uniqueRegions = [...new Set(regions.map((r) => r.trim().toLowerCase()))].sort();
  const uniqueServices = [...new Set(services)].sort() as PricingService[];

  if (uniqueRegions.length === 0) {
    throw new PricingError('At least one region is required to fetch pricing.');
  }

  const allLines: PriceLine[] = [];
  const pubDates: string[] = [];
  const regionIndexCache = new Map<string, RegionIndexPayload>();
  const regionsSeenAnywhere = new Set<string>();

  const getRegionIndex = async (offerCode: string): Promise<RegionIndexPayload> => {
    const cached = regionIndexCache.get(offerCode);
    if (cached) return cached;
    const url = `${baseUrl}/offers/v1.0/aws/${offerCode}/current/region_index.json`;
    const idx = await fetchBulkJson<RegionIndexPayload>(url, opts);
    if (!idx || typeof idx !== 'object' || !idx.regions || typeof idx.regions !== 'object') {
      throw new PricingError(`AWS region index for ${offerCode} is missing "regions" map.`);
    }
    if (idx.publicationDate) pubDates.push(idx.publicationDate);
    regionIndexCache.set(offerCode, idx);
    return idx;
  };

  for (const service of uniqueServices) {
    if (service === 'nat') {
      const idx = await getRegionIndex('AmazonEC2');
      await mapConcurrent(uniqueRegions, 4, async (region) => {
        const entry = idx.regions?.[region];
        if (!entry?.currentVersionUrl) {
          opts.onWarning?.(`Service "nat" is not available in region "${region}" (skipping).`);
          return;
        }
        regionsSeenAnywhere.add(region);
        const csvUrl = `${baseUrl}${entry.currentVersionUrl.replace(/\.json$/, '.csv')}`;
        opts.onProgress?.(`Fetching nat (${region})...`);
        const { publicationDate, rows } = await fetchEc2NatRowsFromCsv(csvUrl, opts);
        if (publicationDate) pubDates.push(publicationDate);
        allLines.push(...normalizeNatGatewayRows(rows, region));
      });
      continue;
    }

    const offerCode = SERVICE_OFFER_CODES[service];
    const idx = await getRegionIndex(offerCode);
    await mapConcurrent(uniqueRegions, 6, async (region) => {
      const entry = idx.regions?.[region];
      if (!entry?.currentVersionUrl) {
        opts.onWarning?.(`Service "${service}" (${offerCode}) is not available in region "${region}" (skipping).`);
        return;
      }
      regionsSeenAnywhere.add(region);
      const url = `${baseUrl}${entry.currentVersionUrl}`;
      opts.onProgress?.(`Fetching ${service} (${region})...`);
      const rawOffer = await fetchBulkJson<AwsBulkOfferPayload>(url, opts);
      const validated = assertValidAwsBulkOffer(rawOffer, `${offerCode} (${region})`);
      if (validated.publicationDate) pubDates.push(validated.publicationDate);
      allLines.push(...normalizeOfferByService(service, validated, region));
    });
  }

  for (const region of uniqueRegions) {
    if (!regionsSeenAnywhere.has(region)) {
      throw new PricingError(
        `Region "${region}" was not found in any requested AWS offer index.`,
        'Check the AWS region code (e.g. us-east-1, eu-central-1, ap-south-1).'
      );
    }
  }

  allLines.sort((a, b) => a.id.localeCompare(b.id));
  const latestPub = pubDates.sort().at(-1) ?? new Date().toISOString();
  const datePart = latestPub.slice(0, 10);

  return {
    schema: PRICING_SNAPSHOT_SCHEMA,
    version: PRICING_SNAPSHOT_VERSION,
    snapshotId: `aws-bulk-${datePart}-n${NORMALIZER_VERSION}`,
    publicationDate: latestPub,
    fetchedAt: new Date().toISOString(),
    normalizerVersion: NORMALIZER_VERSION,
    currency: 'USD',
    regions: uniqueRegions,
    services: uniqueServices,
    lines: allLines,
  };
}
