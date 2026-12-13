import chalk from 'chalk';
import Table from 'cli-table3';
import ora from 'ora';
import { UsageError } from '../errors.js';
import { KNOWN_REGIONS } from '../core/validate.js';
import {
  PRICING_SERVICES,
  PricingServiceSchema,
  type PricingService,
} from '../pricing/v2/schema.js';
import { DEFAULT_SNAPSHOT_REGIONS, assertRegionAvailable } from '../pricing/v2/region-map.js';
import { resolvePriceBook, updatePricingCache } from '../pricing/v2/provider.js';
import { getPricingCacheDir, readCachedPriceBook } from '../pricing/v2/cache.js';

export interface PricingStatusOptions {
  json?: boolean;
}

export interface PricingListOptions {
  region?: string;
  service?: string;
  json?: boolean;
}

export interface PricingUpdateOptions {
  region?: string;
  service?: string;
  includeNat?: boolean;
  json?: boolean;
}

function parseServiceFilter(raw: string | undefined): PricingService[] | undefined {
  if (!raw) return undefined;
  const parts = raw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (parts.length === 0) return undefined;
  const out: PricingService[] = [];
  for (const part of parts) {
    const parsed = PricingServiceSchema.safeParse(part);
    if (!parsed.success) {
      throw new UsageError(
        `Unknown pricing service: "${part}".`,
        `Supported services: ${PRICING_SERVICES.join(', ')}`
      );
    }
    out.push(parsed.data);
  }
  return out;
}

function parseRegionList(raw: string | undefined): string[] | undefined {
  if (!raw) return undefined;
  const parts = raw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (parts.length === 0) return undefined;
  for (const region of parts) {
    if (!KNOWN_REGIONS.has(region)) {
      throw new UsageError(
        `Unknown AWS region: "${region}".`,
        'Use a valid AWS region id such as us-east-1 or eu-central-1.'
      );
    }
  }
  return parts;
}

export async function runPricingStatusCommand(options: PricingStatusOptions = {}): Promise<void> {
  const resolved = await resolvePriceBook({ mode: 'cache' });
  const cacheStatus = await readCachedPriceBook();
  const cacheDir = getPricingCacheDir();

  const payload = {
    activeSource: resolved.source,
    snapshotId: resolved.priceBook.snapshotId,
    publicationDate: resolved.priceBook.publicationDate,
    fetchedAt: resolved.priceBook.fetchedAt,
    currency: resolved.priceBook.currency,
    ageDays: resolved.freshness.ageDays,
    freshness: resolved.freshness.status,
    stale: resolved.freshness.stale,
    confidence: resolved.freshness.pricingConfidence,
    regions: resolved.priceBook.regions,
    services: resolved.priceBook.services,
    lineCount: resolved.priceBook.lines.length,
    cache: {
      dir: cacheDir,
      status: cacheStatus.status,
      ...(cacheStatus.status === 'ok'
        ? { snapshotId: cacheStatus.manifest.snapshotId, fetchedAt: cacheStatus.manifest.fetchedAt }
        : cacheStatus.status === 'corrupt'
          ? { reason: cacheStatus.reason }
          : {}),
    },
    warnings: resolved.warnings,
  };

  if (options.json) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(chalk.blue.bold('\nAWS Pricing Catalog Status\n'));
  console.log(`Source:           ${chalk.bold(payload.activeSource)}`);
  console.log(`Snapshot ID:      ${payload.snapshotId}`);
  console.log(`Publication date: ${payload.publicationDate} (${payload.ageDays} day(s) old — ${payload.freshness.toUpperCase()})`);
  console.log(`Confidence:       ${payload.confidence.label}`);
  console.log(`Regions (${payload.regions.length}):     ${payload.regions.join(', ')}`);
  console.log(`Services (${payload.services.length}):    ${payload.services.join(', ')}`);
  console.log(`Price lines:      ${payload.lineCount}`);
  console.log(`Cache dir:        ${cacheDir} (${cacheStatus.status})`);
  for (const w of payload.warnings) {
    console.log(chalk.yellow(`⚠ ${w}`));
  }
  console.log('');
}

export async function runPricingListCommand(options: PricingListOptions = {}): Promise<void> {
  const resolved = await resolvePriceBook({ mode: 'cache' });
  const services = parseServiceFilter(options.service);
  const region = options.region ? assertRegionAvailable(options.region, resolved.priceBook.regions) : undefined;

  const lines = resolved.priceBook.lines.filter((line) => {
    if (region && line.region !== region) return false;
    if (services && !services.includes(line.service)) return false;
    return true;
  });

  if (options.json) {
    console.log(JSON.stringify({
      source: resolved.source,
      snapshotId: resolved.priceBook.snapshotId,
      publicationDate: resolved.priceBook.publicationDate,
      regions: resolved.priceBook.regions,
      services: resolved.priceBook.services,
      lines,
    }, null, 2));
    return;
  }

  console.log(chalk.blue.bold(`\nAWS Pricing Lines (${resolved.priceBook.snapshotId}, source: ${resolved.source})\n`));
  const table = new Table({
    head: [chalk.cyan('Service'), chalk.cyan('Region'), chalk.cyan('Dimension'), chalk.cyan('USD'), chalk.cyan('Unit'), chalk.cyan('Attributes')],
    style: { head: [], border: ['gray'] },
  });

  for (const l of lines) {
    const attrs = Object.entries(l.attributes).map(([k, v]) => `${k}=${v}`).join(', ');
    table.push([l.service, l.region, l.dimension, `$${l.usd.toFixed(6)}`, l.unit, attrs]);
  }
  console.log(table.toString());
  console.log(chalk.gray(`\nShowing ${lines.length} price line(s).\n`));
}

export async function runPricingUpdateCommand(options: PricingUpdateOptions = {}): Promise<void> {
  const regions = parseRegionList(options.region) ?? [...DEFAULT_SNAPSHOT_REGIONS];
  const defaultServices = options.includeNat
    ? [...PRICING_SERVICES]
    : PRICING_SERVICES.filter((s) => s !== 'nat');
  const services = parseServiceFilter(options.service) ?? defaultServices;

  const spinner = options.json
    ? undefined
    : ora({ text: chalk.cyan(`Fetching AWS Bulk Price List for ${regions.length} region(s)...`), spinner: 'dots12', color: 'blue' }).start();

  try {
    const existing = await resolvePriceBook({ mode: 'cache' }).catch(() => undefined);
    const { priceBook, cacheDir } = await updatePricingCache({
      regions,
      services,
      baseBook: existing?.priceBook,
      fetchOptions: {
        onProgress: (msg) => {
          if (spinner) spinner.text = chalk.cyan(msg);
        },
      },
    });
    spinner?.succeed(chalk.green(`Updated pricing cache (${priceBook.lines.length} lines, ${priceBook.snapshotId}).`));

    if (options.json) {
      console.log(JSON.stringify({
        updated: true,
        snapshotId: priceBook.snapshotId,
        publicationDate: priceBook.publicationDate,
        fetchedAt: priceBook.fetchedAt,
        regions: priceBook.regions,
        services: priceBook.services,
        lineCount: priceBook.lines.length,
        cacheDir,
      }, null, 2));
    } else {
      console.log(chalk.gray(`Saved to ${cacheDir}\n`));
    }
  } catch (err) {
    spinner?.fail(chalk.red('Pricing update failed; existing local cache (if any) was preserved.'));
    throw err;
  }
}
