import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

async function main() {
  const { fetchBulkPriceBook } = await import('../dist/pricing/v2/bulk-fetch.js');
  const { DEFAULT_SNAPSHOT_REGIONS } = await import('../dist/pricing/v2/region-map.js');
  const { PRICING_SERVICES, PriceBookSchema } = await import('../dist/pricing/v2/schema.js');

  const regionsArg = process.argv.find((a) => a.startsWith('--regions='));
  const regions = regionsArg
    ? regionsArg.slice('--regions='.length).split(',').map((s) => s.trim()).filter(Boolean)
    : [...DEFAULT_SNAPSHOT_REGIONS];

  console.log(`Building AWS pricing snapshot for ${regions.length} region(s) and ${PRICING_SERVICES.length} service(s)...`);

  const book = await fetchBulkPriceBook(regions, PRICING_SERVICES, {
    timeoutMs: 300_000,
    onProgress: (msg) => console.log(`  ${msg}`),
    onWarning: (msg) => console.warn(`  WARN: ${msg}`),
  });

  const validated = PriceBookSchema.parse(book);
  const gz = gzipSync(Buffer.from(JSON.stringify(validated), 'utf-8'), { level: 9 });

  const outSrc = path.join(ROOT, 'src', 'pricing', 'v2', 'snapshot-data.json.gz');
  const outDist = path.join(ROOT, 'dist', 'pricing', 'v2', 'snapshot-data.json.gz');
  await fs.mkdir(path.dirname(outSrc), { recursive: true });
  await fs.mkdir(path.dirname(outDist), { recursive: true });
  await fs.writeFile(outSrc, gz);
  await fs.writeFile(outDist, gz);

  console.log(
    `✓ Snapshot ${validated.snapshotId} written (${validated.lines.length} price lines, ${(gz.byteLength / 1024).toFixed(1)} KB gzipped).`
  );
}

main().catch((err) => {
  console.error('Failed to build pricing snapshot:', err);
  process.exit(1);
});
