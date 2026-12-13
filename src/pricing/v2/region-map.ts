import { PricingError } from '../../errors.js';

export interface AwsRegionMeta {
  code: string;
  location: string;
  prefix: string;
}

/**
 * Commercial AWS regions with their Bulk Price List location names and usage-type prefixes.
 */
export const AWS_REGION_TABLE: readonly AwsRegionMeta[] = [
  { code: 'us-east-1', location: 'US East (N. Virginia)', prefix: 'USE1' },
  { code: 'us-east-2', location: 'US East (Ohio)', prefix: 'USE2' },
  { code: 'us-west-1', location: 'US West (N. California)', prefix: 'USW1' },
  { code: 'us-west-2', location: 'US West (Oregon)', prefix: 'USW2' },
  { code: 'ca-central-1', location: 'Canada (Central)', prefix: 'CAN1' },
  { code: 'sa-east-1', location: 'South America (Sao Paulo)', prefix: 'SAE1' },
  { code: 'eu-west-1', location: 'EU (Ireland)', prefix: 'EU' },
  { code: 'eu-west-2', location: 'EU (London)', prefix: 'EUW2' },
  { code: 'eu-west-3', location: 'EU (Paris)', prefix: 'EUW3' },
  { code: 'eu-central-1', location: 'EU (Frankfurt)', prefix: 'EUC1' },
  { code: 'eu-north-1', location: 'EU (Stockholm)', prefix: 'EUN1' },
  { code: 'ap-south-1', location: 'Asia Pacific (Mumbai)', prefix: 'APS3' },
  { code: 'ap-southeast-1', location: 'Asia Pacific (Singapore)', prefix: 'APS1' },
  { code: 'ap-southeast-2', location: 'Asia Pacific (Sydney)', prefix: 'APS2' },
  { code: 'ap-northeast-1', location: 'Asia Pacific (Tokyo)', prefix: 'APNE1' },
  { code: 'ap-northeast-2', location: 'Asia Pacific (Seoul)', prefix: 'APNE2' },
];

export const DEFAULT_SNAPSHOT_REGIONS: readonly string[] = [
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'ca-central-1',
  'eu-west-1',
  'eu-west-2',
  'eu-central-1',
  'eu-north-1',
  'ap-south-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'sa-east-1',
];

const BY_CODE = new Map(AWS_REGION_TABLE.map((r) => [r.code, r]));

export function getRegionMeta(region: string): AwsRegionMeta | undefined {
  return BY_CODE.get(region.trim().toLowerCase());
}

/**
 * Verifies that `region` is present in `availableRegions`.
 * Never falls back silently to another region (e.g. us-east-1).
 */
export function assertRegionAvailable(region: string, availableRegions: readonly string[]): string {
  const normalized = region.trim().toLowerCase();
  if (availableRegions.includes(normalized)) {
    return normalized;
  }

  const list = availableRegions.slice().sort().join(', ');
  throw new PricingError(
    `No pricing data is available for region "${region}".`,
    `Available regions in the active price book: ${list}. Run \`cloud-meter pricing update --region ${normalized}\` to fetch prices for this region.`
  );
}
