import { z } from 'zod';

export const PRICING_SNAPSHOT_SCHEMA = 'cm.pricing-snapshot';
export const PRICING_SNAPSHOT_VERSION = 1;

export const PRICING_CACHE_SCHEMA = 'cm.pricing-cache';
export const PRICING_CACHE_VERSION = 1;

export const NORMALIZER_VERSION = 1;

export const PRICING_SERVICES = [
  'fargate',
  'alb',
  'nat',
  'transfer',
  'rds',
  'docdb',
  's3',
  'cloudwatch',
  'ecr',
  'secrets',
] as const;

export const PricingServiceSchema = z.enum(PRICING_SERVICES);
export type PricingService = z.infer<typeof PricingServiceSchema>;

export const PriceLineSchema = z.object({
  id: z.string().min(1),
  service: PricingServiceSchema,
  region: z.string().min(1),
  dimension: z.string().min(1),
  unit: z.string().min(1),
  usd: z.number().finite().min(0),
  sku: z.string().min(1),
  rateCode: z.string().optional(),
  description: z.string().optional(),
  attributes: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).default({}),
});
export type PriceLine = z.infer<typeof PriceLineSchema>;

export const PriceBookSchema = z.object({
  schema: z.literal(PRICING_SNAPSHOT_SCHEMA),
  version: z.literal(PRICING_SNAPSHOT_VERSION),
  snapshotId: z.string().min(1),
  publicationDate: z.string().min(1),
  fetchedAt: z.string().min(1),
  normalizerVersion: z.number().int().positive(),
  currency: z.literal('USD'),
  regions: z.array(z.string().min(1)).min(1),
  services: z.array(PricingServiceSchema).min(1),
  lines: z.array(PriceLineSchema),
});
export type PriceBook = z.infer<typeof PriceBookSchema>;

export const PricingCacheManifestSchema = z.object({
  schema: z.literal(PRICING_CACHE_SCHEMA),
  version: z.literal(PRICING_CACHE_VERSION),
  snapshotId: z.string().min(1),
  publicationDate: z.string().min(1),
  fetchedAt: z.string().min(1),
  sourceUrl: z.string().min(1),
  sha256: z.string().min(1),
  regions: z.array(z.string().min(1)),
  services: z.array(PricingServiceSchema),
});
export type PricingCacheManifest = z.infer<typeof PricingCacheManifestSchema>;

export const PricingSourceKindSchema = z.enum(['snapshot', 'cache', 'online']);
export type PricingSourceKind = z.infer<typeof PricingSourceKindSchema>;
