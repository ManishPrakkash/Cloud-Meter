import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import {
  PRICING_CACHE_SCHEMA,
  PRICING_CACHE_VERSION,
  PriceBookSchema,
  PricingCacheManifestSchema,
  type PriceBook,
  type PricingCacheManifest,
} from './schema.js';

const MANIFEST_FILE = 'manifest.json';
const PRICEBOOK_FILE = 'pricebook.json.gz';

export function getPricingCacheDir(): string {
  const override = process.env.CLOUD_METER_CACHE_DIR?.trim();
  if (override) return path.resolve(override);

  if (process.platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    return path.join(localAppData, 'cloud-meter', 'pricing');
  }
  const xdg = process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache');
  return path.join(xdg, 'cloud-meter', 'pricing');
}

export type CacheReadResult =
  | { status: 'missing' }
  | { status: 'corrupt'; reason: string }
  | { status: 'ok'; priceBook: PriceBook; manifest: PricingCacheManifest; cacheDir: string };

export async function readCachedPriceBook(cacheDir = getPricingCacheDir()): Promise<CacheReadResult> {
  const manifestPath = path.join(cacheDir, MANIFEST_FILE);
  const bookPath = path.join(cacheDir, PRICEBOOK_FILE);

  let manifestRaw: string;
  try {
    manifestRaw = await fs.readFile(manifestPath, 'utf-8');
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return { status: 'missing' };
    return { status: 'corrupt', reason: `Cannot read cache manifest: ${(err as Error).message}` };
  }

  let manifestParsed: unknown;
  try {
    manifestParsed = JSON.parse(manifestRaw);
  } catch (err) {
    return { status: 'corrupt', reason: `Invalid JSON in pricing cache manifest: ${(err as Error).message}` };
  }

  const manifestResult = PricingCacheManifestSchema.safeParse(manifestParsed);
  if (!manifestResult.success) {
    return { status: 'corrupt', reason: `Invalid pricing cache manifest: ${manifestResult.error.issues[0]?.message ?? 'schema mismatch'}` };
  }
  const manifest = manifestResult.data;

  let compressed: Buffer;
  try {
    compressed = await fs.readFile(bookPath);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return { status: 'corrupt', reason: 'Pricing cache manifest exists without pricebook.json.gz.' };
    }
    return { status: 'corrupt', reason: `Cannot read cached price book: ${(err as Error).message}` };
  }

  const digest = createHash('sha256').update(compressed).digest('hex');
  if (digest !== manifest.sha256) {
    return { status: 'corrupt', reason: 'Cached price book checksum mismatch.' };
  }

  let bookParsed: unknown;
  try {
    const json = gunzipSync(compressed).toString('utf-8');
    bookParsed = JSON.parse(json);
  } catch (err) {
    return { status: 'corrupt', reason: `Cannot decompress/parse cached price book: ${(err as Error).message}` };
  }

  const bookResult = PriceBookSchema.safeParse(bookParsed);
  if (!bookResult.success) {
    return { status: 'corrupt', reason: `Invalid cached price book schema: ${bookResult.error.issues[0]?.message ?? 'schema mismatch'}` };
  }

  return { status: 'ok', priceBook: bookResult.data, manifest, cacheDir };
}

async function writeAtomic(targetPath: string, data: Buffer | string): Promise<void> {
  const dir = path.dirname(targetPath);
  await fs.mkdir(dir, { recursive: true });
  const tmpPath = path.join(dir, `.${path.basename(targetPath)}.tmp-${process.pid}-${Date.now()}`);
  try {
    await fs.writeFile(tmpPath, data);
    await fs.rename(tmpPath, targetPath);
  } catch (err) {
    await fs.unlink(tmpPath).catch(() => {});
    throw err;
  }
}

export async function writeCachedPriceBook(
  priceBook: PriceBook,
  sourceUrl: string,
  cacheDir = getPricingCacheDir()
): Promise<PricingCacheManifest> {
  const validated = PriceBookSchema.parse(priceBook);
  const compressed = gzipSync(Buffer.from(JSON.stringify(validated), 'utf-8'));
  const sha256 = createHash('sha256').update(compressed).digest('hex');

  const manifest: PricingCacheManifest = {
    schema: PRICING_CACHE_SCHEMA,
    version: PRICING_CACHE_VERSION,
    snapshotId: validated.snapshotId,
    publicationDate: validated.publicationDate,
    fetchedAt: validated.fetchedAt,
    sourceUrl,
    sha256,
    regions: validated.regions,
    services: validated.services,
  };

  await writeAtomic(path.join(cacheDir, PRICEBOOK_FILE), compressed);
  await writeAtomic(path.join(cacheDir, MANIFEST_FILE), JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}
