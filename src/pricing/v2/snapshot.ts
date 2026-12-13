import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { PricingError } from '../../errors.js';
import { PriceBookSchema, type PriceBook } from './schema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const SHIPPED_SNAPSHOT_FILENAME = 'snapshot-data.json.gz';

export function getShippedSnapshotPath(): string {
  return path.join(__dirname, SHIPPED_SNAPSHOT_FILENAME);
}

let cachedShippedSnapshot: PriceBook | undefined;

export function loadShippedSnapshot(snapshotPath = getShippedSnapshotPath()): PriceBook {
  if (snapshotPath === getShippedSnapshotPath() && cachedShippedSnapshot) {
    return cachedShippedSnapshot;
  }

  let raw: Buffer;
  try {
    raw = fs.readFileSync(snapshotPath);
  } catch (err) {
    throw new PricingError(
      `Shipped AWS pricing snapshot not found at ${snapshotPath}: ${(err as Error).message}`,
      'Reinstall cloud-meter or run `cloud-meter pricing update`.'
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(gunzipSync(raw).toString('utf-8'));
  } catch (err) {
    throw new PricingError(
      `Shipped AWS pricing snapshot is corrupted: ${(err as Error).message}`,
      'Run `cloud-meter pricing update` to download a fresh catalog.'
    );
  }

  const result = PriceBookSchema.safeParse(parsed);
  if (!result.success) {
    throw new PricingError(
      `Shipped AWS pricing snapshot failed schema validation: ${result.error.issues[0]?.message ?? 'unknown error'}`
    );
  }

  if (snapshotPath === getShippedSnapshotPath()) {
    cachedShippedSnapshot = result.data;
  }
  return result.data;
}

export function clearShippedSnapshotCacheForTests(): void {
  cachedShippedSnapshot = undefined;
}
