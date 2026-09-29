import path from 'node:path';

export const CLOUD_METER_DIR = '.cloud-meter';
export const WORKLOAD_FILE = 'workload.json';

export function getCloudMeterDir(targetPath: string): string {
  return path.resolve(targetPath, CLOUD_METER_DIR);
}

export function getWorkloadPath(targetPath: string): string {
  return path.join(getCloudMeterDir(targetPath), WORKLOAD_FILE);
}

export function getWorkloadV2Path(targetPath: string): string {
  return path.join(getCloudMeterDir(targetPath), 'workload.v2.json');
}
