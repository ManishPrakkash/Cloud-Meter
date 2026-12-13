import { describe, it, expect } from 'vitest';
import { PricingError } from '../../src/errors.js';
import {
  assertValidAwsBulkOffer,
  normalizeAlbOffer,
  normalizeCloudWatchOffer,
  normalizeDataTransferOffer,
  normalizeDocdbOffer,
  normalizeEcrOffer,
  normalizeFargateOffer,
  normalizeNatGatewayRows,
  normalizeRdsOffer,
  normalizeS3Offer,
  normalizeSecretsOffer,
  type AwsBulkOfferPayload,
} from '../../src/pricing/v2/normalize.js';

function makeOffer(
  products: Record<string, { productFamily?: string; attributes: Record<string, string> }>,
  prices: Record<string, { unit: string; usd: string; beginRange?: string; description?: string }>
): AwsBulkOfferPayload {
  const onDemand: NonNullable<NonNullable<AwsBulkOfferPayload['terms']>['OnDemand']> = {};
  for (const [sku, p] of Object.entries(prices)) {
    onDemand[sku] = {
      [`${sku}.JRTCKXETXF`]: {
        priceDimensions: {
          [`${sku}.JRTCKXETXF.6YS6EN2CT7`]: {
            rateCode: `${sku}.JRTCKXETXF.6YS6EN2CT7`,
            beginRange: p.beginRange ?? '0',
            endRange: 'Inf',
            unit: p.unit,
            pricePerUnit: { USD: p.usd },
            description: p.description,
          },
        },
      },
    };
  }
  return {
    publicationDate: '2026-12-01T00:00:00Z',
    products,
    terms: { OnDemand: onDemand },
  };
}

describe('assertValidAwsBulkOffer (schema drift detection)', () => {
  it('rejects non-objects and missing required AWS Bulk fields', () => {
    expect(() => assertValidAwsBulkOffer(null)).toThrow(PricingError);
    expect(() => assertValidAwsBulkOffer({})).toThrow(/publicationDate/);
    expect(() => assertValidAwsBulkOffer({ publicationDate: '2026-12-01T00:00:00Z' })).toThrow(/products/);
    expect(() =>
      assertValidAwsBulkOffer({ publicationDate: '2026-12-01T00:00:00Z', products: {} })
    ).toThrow(/terms\.OnDemand/);
  });
});

describe('AWS Bulk normalizers', () => {
  it('normalizes ECS Fargate Linux x86/ARM vCPU, memory, and ephemeral storage while skipping Windows', () => {
    const offer = makeOffer(
      {
        SKU_X86_CPU: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-vCPU-Hours:perCPU' } },
        SKU_X86_MEM: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-GB-Hours' } },
        SKU_ARM_CPU: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-ARM-vCPU-Hours:perCPU' } },
        SKU_EPH: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-EphemeralStorage-GB-Hours' } },
        SKU_WIN: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-Windows-vCPU-Hours:perCPU' } },
      },
      {
        SKU_X86_CPU: { unit: 'hours', usd: '0.04048' },
        SKU_X86_MEM: { unit: 'hours', usd: '0.004445' },
        SKU_ARM_CPU: { unit: 'hours', usd: '0.03238' },
        SKU_EPH: { unit: 'GB-Hours', usd: '0.000111' },
        SKU_WIN: { unit: 'hours', usd: '0.046552' },
      }
    );

    const lines = normalizeFargateOffer(offer, 'us-east-1');
    expect(lines.map((l) => l.id)).toEqual([
      'fargate:us-east-1:ephemeral-gb-hour:linux',
      'fargate:us-east-1:memory-gb-hour:x86_64',
      'fargate:us-east-1:vcpu-hour:arm64',
      'fargate:us-east-1:vcpu-hour:x86_64',
    ]);
    expect(lines.find((l) => l.id.endsWith(':x86_64') && l.dimension === 'vcpu-hour')?.usd).toBeCloseTo(0.04048, 6);
  });

  it('normalizes Application Load Balancer hours and LCUs while ignoring Outposts/Reserved', () => {
    const offer = makeOffer(
      {
        SKU_HR: { productFamily: 'Load Balancer-Application', attributes: { usagetype: 'USE1-LoadBalancerUsage' } },
        SKU_LCU: { productFamily: 'Load Balancer-Application', attributes: { usagetype: 'LCUUsage' } },
        SKU_OUT: { productFamily: 'Load Balancer-Application', attributes: { usagetype: 'Outposts-LoadBalancerUsage' } },
      },
      {
        SKU_HR: { unit: 'Hrs', usd: '0.0225' },
        SKU_LCU: { unit: 'LCU-Hrs', usd: '0.008' },
        SKU_OUT: { unit: 'Hrs', usd: '0.05' },
      }
    );

    const lines = normalizeAlbOffer(offer, 'us-east-1');
    expect(lines).toHaveLength(2);
    expect(lines.find((l) => l.dimension === 'alb-hour')?.usd).toBe(0.0225);
    expect(lines.find((l) => l.dimension === 'lcu-hour')?.usd).toBe(0.008);
  });

  it('normalizes NAT Gateway CSV rows while excluding RegionalNatGateway', () => {
    const lines = normalizeNatGatewayRows(
      [
        { sku: 'REG1', usageType: 'APS3-RegionalNatGateway-Hours', unit: 'Hrs', usd: 0.056 },
        { sku: 'NAT1', usageType: 'USE1-NatGateway-Hours', unit: 'Hrs', usd: 0.045 },
        { sku: 'NAT2', usageType: 'USE1-NatGateway-Bytes', unit: 'GB', usd: 0.045 },
      ],
      'us-east-1'
    );

    expect(lines.map((l) => [l.dimension, l.sku, l.usd])).toEqual([
      ['nat-gb', 'NAT2', 0.045],
      ['nat-hour', 'NAT1', 0.045],
    ]);
  });

  it('normalizes RDS PostgreSQL/MySQL instances, GP3 storage, and backup storage (excluding UnusedBox)', () => {
    const offer = makeOffer(
      {
        PG_MICRO: {
          productFamily: 'Database Instance',
          attributes: {
            databaseEngine: 'PostgreSQL',
            instanceType: 'db.t4g.micro',
            deploymentOption: 'Single-AZ',
            usagetype: 'InstanceUsage:db.t4g.micro',
          },
        },
        PG_UNUSED: {
          productFamily: 'Database Instance',
          attributes: {
            databaseEngine: 'PostgreSQL',
            instanceType: 'db.t4g.micro',
            deploymentOption: 'Single-AZ',
            usagetype: 'UnusedBox:db.t4g.micro',
          },
        },
        GP3_MULTI: {
          productFamily: 'Database Storage',
          attributes: {
            databaseEngine: 'PostgreSQL',
            volumeType: 'General Purpose-GP3',
            deploymentOption: 'Multi-AZ',
            usagetype: 'RDS:Multi-AZ-GP3-Storage',
          },
        },
        BACKUP: {
          productFamily: 'Storage Snapshot',
          attributes: { databaseEngine: 'MySQL', usagetype: 'RDS:ChargedBackupUsage' },
        },
      },
      {
        PG_MICRO: { unit: 'Hrs', usd: '0.016' },
        PG_UNUSED: { unit: 'Hrs', usd: '0.016' },
        GP3_MULTI: { unit: 'GB-Mo', usd: '0.23' },
        BACKUP: { unit: 'GB-Mo', usd: '0.095' },
      }
    );

    const lines = normalizeRdsOffer(offer, 'us-east-1');
    expect(lines).toHaveLength(3);
    expect(lines.find((l) => l.dimension === 'instance-hour')?.attributes).toMatchObject({
      engine: 'postgres',
      deployment: 'single-az',
      instanceType: 'db.t4g.micro',
    });
    expect(lines.find((l) => l.dimension === 'gp3-gb-month')?.usd).toBe(0.23);
    expect(lines.find((l) => l.dimension === 'backup-gb-month')?.usd).toBe(0.095);
  });

  it('normalizes DocDB, DataTransfer, S3, CloudWatch, ECR, and SecretsManager', () => {
    const docdb = normalizeDocdbOffer(
      makeOffer(
        {
          D1: { productFamily: 'Database Instance', attributes: { instanceType: 'db.t4g.medium', usagetype: 'InstanceUsage:db.t4g.medium' } },
          D2: { productFamily: 'Database Storage', attributes: { usagetype: 'StorageUsage' } },
          D_IO: { productFamily: 'Database Instance', attributes: { instanceType: 'db.t4g.medium', usagetype: 'InstanceUsageIOOptimized:db.t4g.medium' } },
        },
        { D1: { unit: 'Hrs', usd: '0.07566' }, D2: { unit: 'GB-Mo', usd: '0.10' }, D_IO: { unit: 'Hrs', usd: '0.0832' } }
      ),
      'us-east-1'
    );
    expect(docdb).toHaveLength(2);

    const transfer = normalizeDataTransferOffer(
      makeOffer(
        {
          T0: { productFamily: 'Data Transfer', attributes: { usagetype: 'Global-DataTransfer-Out-Bytes' } },
          T1: { productFamily: 'Data Transfer', attributes: { usagetype: 'DataTransfer-Out-Bytes' } },
        },
        { T0: { unit: 'GB', usd: '0' }, T1: { unit: 'GB', usd: '0.09' } }
      ),
      'us-east-1'
    );
    expect(transfer.map((l) => l.dimension)).toEqual(['egress-free-gb', 'egress-gb']);

    const s3 = normalizeS3Offer(
      makeOffer(
        {
          S0: { productFamily: 'Storage', attributes: { usagetype: 'TimedStorage-ByteHrs' } },
          S_TBL: { productFamily: 'Storage', attributes: { usagetype: 'Tables-TimedStorage-ByteHrs' } },
          S_PUT: { productFamily: 'API Request', attributes: { usagetype: 'Requests-Tier1' } },
          S_GET: { productFamily: 'API Request', attributes: { usagetype: 'Requests-Tier2' } },
        },
        {
          S0: { unit: 'GB-Mo', usd: '0.023' },
          S_TBL: { unit: 'GB-Mo', usd: '0.0265' },
          S_PUT: { unit: 'Requests', usd: '0.000005' },
          S_GET: { unit: 'Requests', usd: '0.0000004' },
        }
      ),
      'us-east-1'
    );
    expect(s3).toHaveLength(3);

    const cw = normalizeCloudWatchOffer(
      makeOffer(
        {
          CW1: { productFamily: 'Data Payload', attributes: { operation: 'PutLogEvents', usagetype: 'USE1-DataProcessing-Bytes' } },
          CW2: { productFamily: 'Storage Snapshot', attributes: { usagetype: 'USE1-TimedStorage-ByteHrs' } },
          CW3: { productFamily: 'Alarm', attributes: { usagetype: 'CW:AlarmMonitorUsage' } },
        },
        { CW1: { unit: 'GB', usd: '0.5' }, CW2: { unit: 'GB-Mo', usd: '0.03' }, CW3: { unit: 'Alarms', usd: '0.1' } }
      ),
      'us-east-1'
    );
    expect(cw).toHaveLength(3);

    const ecr = normalizeEcrOffer(
      makeOffer(
        { E1: { productFamily: 'EC2 Container Registry', attributes: { usagetype: 'TimedStorage-ByteHrs' } } },
        { E1: { unit: 'GB-Mo', usd: '0.10' } }
      ),
      'us-east-1'
    );
    expect(ecr).toHaveLength(1);

    const secrets = normalizeSecretsOffer(
      makeOffer(
        {
          SM1: { productFamily: 'Secret', attributes: { usagetype: 'USE1-AWSSecretsManager-Secrets' } },
          SM2: { productFamily: 'API Request', attributes: { usagetype: 'USE1-AWSSecretsManagerAPIRequest' } },
        },
        { SM1: { unit: 'Secrets', usd: '0.40' }, SM2: { unit: 'API Requests', usd: '0.000005' } }
      ),
      'us-east-1'
    );
    expect(secrets).toHaveLength(2);
  });
});
