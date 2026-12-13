import { PricingError } from '../../errors.js';
import { assertRegionAvailable } from './region-map.js';
import type { PriceBook, PriceLine, PricingService } from './schema.js';

export interface PriceLookupQuery {
  service: PricingService;
  region: string;
  dimension: string;
  attributes?: Record<string, string | number | boolean>;
}

export interface PriceResolution {
  line: PriceLine;
  /** Auditable pointer stored on CostLine.priceRef. */
  priceRef: string;
}

function attributesMatch(
  line: PriceLine,
  expected: Record<string, string | number | boolean> | undefined
): boolean {
  if (!expected) return true;
  for (const [k, v] of Object.entries(expected)) {
    if (line.attributes[k] !== v) return false;
  }
  return true;
}

export function makePriceRef(priceBook: PriceBook, line: PriceLine): string {
  return `${priceBook.snapshotId}/${line.sku}/${line.id}`;
}

export function findPriceLine(priceBook: PriceBook, query: PriceLookupQuery): PriceResolution | undefined {
  const region = query.region.trim().toLowerCase();
  const matches = priceBook.lines.filter(
    (l) =>
      l.service === query.service &&
      l.region === region &&
      l.dimension === query.dimension &&
      attributesMatch(l, query.attributes)
  );

  if (matches.length === 0) return undefined;
  const line = matches[0];
  return { line, priceRef: makePriceRef(priceBook, line) };
}

export function requirePriceLine(priceBook: PriceBook, query: PriceLookupQuery): PriceResolution {
  assertRegionAvailable(query.region, priceBook.regions);
  const found = findPriceLine(priceBook, query);
  if (found) return found;

  const attrs = query.attributes
    ? ` (${Object.entries(query.attributes).map(([k, v]) => `${k}=${v}`).join(', ')})`
    : '';
  throw new PricingError(
    `No price found for ${query.service} ${query.dimension}${attrs} in region "${query.region}".`,
    `Run \`cloud-meter pricing update --region ${query.region.trim().toLowerCase()}\` or choose a supported instance/tier.`
  );
}
