import { PricingError } from '../../errors.js';
import type { PriceLine, PricingService } from './schema.js';

export interface AwsBulkPriceDimension {
  rateCode?: string;
  description?: string;
  beginRange?: string;
  endRange?: string;
  unit?: string;
  pricePerUnit?: Record<string, string>;
}

export interface AwsBulkTerm {
  priceDimensions?: Record<string, AwsBulkPriceDimension>;
}

export interface AwsBulkProduct {
  sku?: string;
  productFamily?: string;
  attributes?: Record<string, string | undefined>;
}

export interface AwsBulkOfferPayload {
  offerCode?: string;
  publicationDate?: string;
  products?: Record<string, AwsBulkProduct>;
  terms?: {
    OnDemand?: Record<string, Record<string, AwsBulkTerm>>;
  };
}

export interface ExtractedPrice {
  rateCode?: string;
  unit: string;
  usd: number;
  description?: string;
}

const RDS_INSTANCE_PATTERN = /^db\.(t4g|t3|m6g|m5|r6g|r5)\.(micro|small|medium|large|xlarge|2xlarge|4xlarge)$/;
const DOCDB_INSTANCE_PATTERN = /^db\.(t4g|r6g|r5)\.(medium|large|xlarge|2xlarge|4xlarge)$/;

/**
 * Validates that a parsed JSON object conforms to the AWS Bulk Price List offer schema.
 * Fails loudly on AWS schema drift so silent $0 estimates can never occur.
 */
export function assertValidAwsBulkOffer(payload: unknown, label = 'AWS Bulk offer'): AwsBulkOfferPayload {
  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    throw new PricingError(`${label} is not a JSON object.`);
  }
  const obj = payload as Record<string, unknown>;
  if (typeof obj.publicationDate !== 'string' || !obj.publicationDate) {
    throw new PricingError(`${label} is missing "publicationDate". AWS offer format may have changed.`);
  }
  if (typeof obj.products !== 'object' || obj.products === null || Array.isArray(obj.products)) {
    throw new PricingError(`${label} is missing "products" map.`);
  }
  const terms = obj.terms as Record<string, unknown> | undefined;
  if (!terms || typeof terms.OnDemand !== 'object' || terms.OnDemand === null) {
    throw new PricingError(`${label} is missing "terms.OnDemand" map.`);
  }
  return obj as unknown as AwsBulkOfferPayload;
}

export function extractOnDemandDimension(
  onDemandTerms: Record<string, Record<string, AwsBulkTerm>>,
  sku: string,
  preferBeginRange = '0'
): ExtractedPrice | undefined {
  const skuTerms = onDemandTerms[sku];
  if (!skuTerms) return undefined;

  const dims: AwsBulkPriceDimension[] = [];
  for (const term of Object.values(skuTerms)) {
    if (term?.priceDimensions) {
      dims.push(...Object.values(term.priceDimensions));
    }
  }
  if (dims.length === 0) return undefined;

  const chosen = dims.find((d) => d.beginRange === preferBeginRange) ?? dims[0];
  const usdStr = chosen.pricePerUnit?.USD;
  if (usdStr === undefined) return undefined;
  const usd = Number(usdStr);
  if (!Number.isFinite(usd) || usd < 0 || !chosen.unit) return undefined;

  return {
    rateCode: chosen.rateCode,
    unit: chosen.unit,
    usd,
    description: chosen.description,
  };
}

function makeLine(
  service: PricingService,
  region: string,
  dimension: string,
  variant: string,
  sku: string,
  price: ExtractedPrice,
  attributes: Record<string, string | number | boolean> = {}
): PriceLine {
  return {
    id: `${service}:${region}:${dimension}:${variant}`,
    service,
    region,
    dimension,
    unit: price.unit,
    usd: price.usd,
    sku,
    rateCode: price.rateCode,
    description: price.description,
    attributes,
  };
}

export function normalizeFargateOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonECS (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    if (product.productFamily !== 'Compute') continue;
    const ut = product.attributes?.usagetype ?? '';
    if (!ut.includes('Fargate-') || ut.includes('Windows')) continue;

    const price = extractOnDemandDimension(onDemand, sku);
    if (!price) continue;

    const isArm = ut.includes('-ARM-');
    const arch = isArm ? 'arm64' : 'x86_64';

    if (ut.includes('vCPU-Hours')) {
      const line = makeLine('fargate', region, 'vcpu-hour', arch, sku, price, { arch, os: 'linux' });
      lines.set(line.id, line);
    } else if (ut.includes('GB-Hours') && !ut.includes('EphemeralStorage')) {
      const line = makeLine('fargate', region, 'memory-gb-hour', arch, sku, price, { arch, os: 'linux' });
      lines.set(line.id, line);
    } else if (ut.includes('EphemeralStorage-GB-Hours')) {
      const line = makeLine('fargate', region, 'ephemeral-gb-hour', 'linux', sku, price, { os: 'linux' });
      lines.set(line.id, line);
    }
  }

  return sortLines(lines);
}

export function normalizeAlbOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AWSELB (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    if (product.productFamily !== 'Load Balancer-Application') continue;
    const ut = product.attributes?.usagetype ?? '';
    if (ut.includes('Outposts') || ut.includes('Reserved') || ut.includes('TS-')) continue;

    const price = extractOnDemandDimension(onDemand, sku);
    if (!price) continue;

    if (ut.endsWith('LoadBalancerUsage')) {
      const line = makeLine('alb', region, 'alb-hour', 'standard', sku, price, { type: 'application' });
      lines.set(line.id, line);
    } else if (ut.endsWith('LCUUsage')) {
      const line = makeLine('alb', region, 'lcu-hour', 'standard', sku, price, { type: 'application' });
      lines.set(line.id, line);
    }
  }

  return sortLines(lines);
}

export function normalizeDataTransferOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AWSDataTransfer (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    if (product.productFamily !== 'Data Transfer') continue;
    const ut = product.attributes?.usagetype ?? '';

    if (ut === 'Global-DataTransfer-Out-Bytes' || ut.endsWith('-Global-DataTransfer-Out-Bytes')) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price) {
        const line = makeLine('transfer', region, 'egress-free-gb', 'internet-first-100gb', sku, price, { scope: 'free-tier' });
        lines.set(line.id, line);
      }
    } else if (ut === 'DataTransfer-Out-Bytes' || /(^|-)DataTransfer-Out-Bytes$/.test(ut)) {
      if (ut.includes('Global-')) continue;
      const price = extractOnDemandDimension(onDemand, sku, '0');
      if (price && price.usd > 0) {
        const line = makeLine('transfer', region, 'egress-gb', 'internet-first-10tb', sku, price, { tier: 'first-10tb' });
        lines.set(line.id, line);
      }
    }
  }

  return sortLines(lines);
}

export function normalizeRdsOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonRDS (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    const engineRaw = product.attributes?.databaseEngine ?? '';
    const engine = engineRaw === 'PostgreSQL' ? 'postgres' : engineRaw === 'MySQL' ? 'mysql' : undefined;
    if (!engine) continue;

    const ut = product.attributes?.usagetype ?? '';
    const depRaw = product.attributes?.deploymentOption ?? '';

    if (product.productFamily === 'Database Instance') {
      if (ut.includes('UnusedBox') || ut.includes('Serverless')) continue;
      const instanceType = product.attributes?.instanceType ?? '';
      if (!RDS_INSTANCE_PATTERN.test(instanceType)) continue;
      if (depRaw !== 'Single-AZ' && depRaw !== 'Multi-AZ') continue;
      if (product.attributes?.licenseModel && !product.attributes.licenseModel.includes('No license required')) continue;

      const price = extractOnDemandDimension(onDemand, sku);
      if (!price || price.usd <= 0) continue;

      const deployment = depRaw === 'Multi-AZ' ? 'multi-az' : 'single-az';
      const line = makeLine('rds', region, 'instance-hour', `${engine}:${deployment}:${instanceType}`, sku, price, {
        engine,
        deployment,
        instanceType,
      });
      lines.set(line.id, line);
    } else if (product.productFamily === 'Database Storage' && product.attributes?.volumeType === 'General Purpose-GP3') {
      if (depRaw !== 'Single-AZ' && depRaw !== 'Multi-AZ') continue;
      const price = extractOnDemandDimension(onDemand, sku);
      if (!price || price.usd <= 0) continue;

      const deployment = depRaw === 'Multi-AZ' ? 'multi-az' : 'single-az';
      const line = makeLine('rds', region, 'gp3-gb-month', deployment, sku, price, { deployment });
      if (!lines.has(line.id)) lines.set(line.id, line);
    } else if (product.productFamily === 'Storage Snapshot' && ut.includes('ChargedBackupUsage')) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (!price || price.usd <= 0) continue;

      const line = makeLine('rds', region, 'backup-gb-month', 'standard', sku, price, {});
      if (!lines.has(line.id)) lines.set(line.id, line);
    }
  }

  return sortLines(lines);
}

export function normalizeDocdbOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonDocDB (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    const ut = product.attributes?.usagetype ?? '';
    if (ut.includes('IOOptimized') || ut.includes('IO-Optimized') || ut.includes('ElasticStorage')) continue;

    if (product.productFamily === 'Database Instance') {
      const instanceType = product.attributes?.instanceType ?? '';
      if (!DOCDB_INSTANCE_PATTERN.test(instanceType)) continue;
      const price = extractOnDemandDimension(onDemand, sku);
      if (!price || price.usd <= 0) continue;

      const line = makeLine('docdb', region, 'instance-hour', instanceType, sku, price, {
        engine: 'docdb',
        instanceType,
      });
      lines.set(line.id, line);
    } else if (product.productFamily === 'Database Storage' && /(^|-)StorageUsage$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (!price || price.usd <= 0) continue;

      const line = makeLine('docdb', region, 'storage-gb-month', 'standard', sku, price, {});
      lines.set(line.id, line);
    }
  }

  return sortLines(lines);
}

export function normalizeS3Offer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonS3 (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    const ut = product.attributes?.usagetype ?? '';
    if (ut.includes('Tables-') || ut.includes('Vectors-') || ut.includes('Files-') || ut.includes('Annotation-') || ut.includes('Express')) {
      continue;
    }

    if (product.productFamily === 'Storage' && /(^|-)TimedStorage-ByteHrs$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku, '0');
      if (price && price.usd > 0) {
        const line = makeLine('s3', region, 'storage-gb-month', 'standard', sku, price, { storageClass: 'Standard' });
        lines.set(line.id, line);
      }
    } else if (product.productFamily === 'API Request' && /(^|-)Requests-Tier1$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0) {
        const line = makeLine('s3', region, 'requests-put', 'standard', sku, price, { tier: 'PUT/COPY/POST/LIST' });
        lines.set(line.id, line);
      }
    } else if (product.productFamily === 'API Request' && /(^|-)Requests-Tier2$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0) {
        const line = makeLine('s3', region, 'requests-get', 'standard', sku, price, { tier: 'GET/SELECT' });
        lines.set(line.id, line);
      }
    }
  }

  return sortLines(lines);
}

export function normalizeCloudWatchOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonCloudWatch (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    const ut = product.attributes?.usagetype ?? '';
    const op = product.attributes?.operation ?? '';
    if (ut.startsWith('Global-')) continue;

    if (product.productFamily === 'Data Payload' && op === 'PutLogEvents' && ut.endsWith('DataProcessing-Bytes')) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0 && !price.description?.toLowerCase().includes('infrequent')) {
        const line = makeLine('cloudwatch', region, 'logs-ingest-gb', 'standard', sku, price, { logClass: 'Standard' });
        lines.set(line.id, line);
      }
    } else if (product.productFamily === 'Storage Snapshot' && ut.endsWith('TimedStorage-ByteHrs')) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0) {
        const line = makeLine('cloudwatch', region, 'logs-storage-gb-month', 'standard', sku, price, {});
        lines.set(line.id, line);
      }
    } else if (product.productFamily === 'Alarm' && /(^|-)CW:AlarmMonitorUsage$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0) {
        const line = makeLine('cloudwatch', region, 'alarm-standard', 'standard', sku, price, { resolution: 'standard' });
        lines.set(line.id, line);
      }
    }
  }

  return sortLines(lines);
}

export function normalizeEcrOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AmazonECR (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    if (product.productFamily !== 'EC2 Container Registry') continue;
    const ut = product.attributes?.usagetype ?? '';
    if (/(^|-)TimedStorage-ByteHrs$/.test(ut)) {
      const price = extractOnDemandDimension(onDemand, sku);
      if (price && price.usd > 0) {
        const line = makeLine('ecr', region, 'storage-gb-month', 'standard', sku, price, {});
        lines.set(line.id, line);
      }
    }
  }

  return sortLines(lines);
}

export function normalizeSecretsOffer(offer: AwsBulkOfferPayload, region: string): PriceLine[] {
  const validated = assertValidAwsBulkOffer(offer, `AWSSecretsManager (${region})`);
  const onDemand = validated.terms!.OnDemand!;
  const lines = new Map<string, PriceLine>();

  for (const [sku, product] of Object.entries(validated.products!)) {
    const price = extractOnDemandDimension(onDemand, sku);
    if (!price || price.usd <= 0) continue;

    if (product.productFamily === 'Secret') {
      const line = makeLine('secrets', region, 'secret-month', 'standard', sku, price, {});
      lines.set(line.id, line);
    } else if (product.productFamily === 'API Request') {
      const line = makeLine('secrets', region, 'api-requests', 'standard', sku, price, {});
      lines.set(line.id, line);
    }
  }

  return sortLines(lines);
}

export interface Ec2NatCsvRow {
  sku: string;
  rateCode?: string;
  usageType: string;
  unit: string;
  usd: number;
  description?: string;
}

export function normalizeNatGatewayRows(rows: Ec2NatCsvRow[], region: string): PriceLine[] {
  const lines = new Map<string, PriceLine>();
  for (const row of rows) {
    if (row.usageType.includes('RegionalNatGateway')) continue;
    if (/(^|-)NatGateway-Hours$/.test(row.usageType)) {
      const line = makeLine(
        'nat',
        region,
        'nat-hour',
        'standard',
        row.sku,
        { rateCode: row.rateCode, unit: row.unit, usd: row.usd, description: row.description },
        { gatewayType: 'zonal' }
      );
      lines.set(line.id, line);
    } else if (/(^|-)NatGateway-Bytes$/.test(row.usageType)) {
      const line = makeLine(
        'nat',
        region,
        'nat-gb',
        'standard',
        row.sku,
        { rateCode: row.rateCode, unit: row.unit, usd: row.usd, description: row.description },
        { gatewayType: 'zonal' }
      );
      lines.set(line.id, line);
    }
  }
  return sortLines(lines);
}

export const SERVICE_OFFER_CODES: Record<Exclude<PricingService, 'nat'>, string> = {
  fargate: 'AmazonECS',
  alb: 'AWSELB',
  transfer: 'AWSDataTransfer',
  rds: 'AmazonRDS',
  docdb: 'AmazonDocDB',
  s3: 'AmazonS3',
  cloudwatch: 'AmazonCloudWatch',
  ecr: 'AmazonECR',
  secrets: 'AWSSecretsManager',
};

export function normalizeOfferByService(
  service: Exclude<PricingService, 'nat'>,
  offer: AwsBulkOfferPayload,
  region: string
): PriceLine[] {
  switch (service) {
    case 'fargate': return normalizeFargateOffer(offer, region);
    case 'alb': return normalizeAlbOffer(offer, region);
    case 'transfer': return normalizeDataTransferOffer(offer, region);
    case 'rds': return normalizeRdsOffer(offer, region);
    case 'docdb': return normalizeDocdbOffer(offer, region);
    case 's3': return normalizeS3Offer(offer, region);
    case 'cloudwatch': return normalizeCloudWatchOffer(offer, region);
    case 'ecr': return normalizeEcrOffer(offer, region);
    case 'secrets': return normalizeSecretsOffer(offer, region);
  }
}

function sortLines(lines: Map<string, PriceLine>): PriceLine[] {
  return [...lines.values()].sort((a, b) => a.id.localeCompare(b.id));
}
