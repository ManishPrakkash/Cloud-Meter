import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { createHash } from 'node:crypto';
import { parse } from 'csv-parse/sync';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CSV_PATH = path.join(ROOT_DIR, 'Amazon EC2 Instance.csv');
const OUTPUT_DIR = path.join(ROOT_DIR, 'src', 'pricing', 'data');
const OUTPUT_PATH = path.join(OUTPUT_DIR, 'ec2-catalog.ts');

async function main() {
  console.log('Generating EC2 catalog...');
  const csvContent = await fs.readFile(CSV_PATH, 'utf-8');
  
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  const catalog = [];

  for (const row of records) {
    const instanceType = row['API Name'];
    if (!instanceType) {
      continue; // Skip instances without API name
    }
    
    // Some basic ones like c1 are marked previous, but we want a good catalog.
    // Let's just keep everything that has a valid cost and is not previous generation, unless we need a wider catalog.
    // For Phase 7, a smaller catalog is fine, but we'll include current generation.
    if (row['Generation'] === 'previous') continue;

    const vCPU = parseInt(row['vCPUs'] || '0', 10);
    const memoryStr = row['Instance Memory'] || '';
    const memoryGiB = parseFloat(memoryStr.replace(/[^0-9.]/g, '')) || 0;
    
    const costStr = row['On Demand'] || '';
    const hourlyCostUSD = parseFloat(costStr.replace(/[^0-9.]/g, ''));

    if (isNaN(hourlyCostUSD) || vCPU === 0 || memoryGiB === 0) continue;

    const architecture = (row['Arch'] || 'x86_64').split(',').map(s => s.trim());
    
    catalog.push({
      provider: 'aws',
      instanceType,
      instanceFamily: row['Instance Family'] || instanceType.split('.')[0],
      vCPU,
      memoryGiB,
      architecture,
      networkPerformance: row['Network Performance'] || 'Unknown',
      region: 'us-east-1', // Normalized default for Phase 7
      pricing: {
        operatingSystem: 'linux',
        purchaseOption: 'on-demand',
        hourlyUSD: hourlyCostUSD,
        monthlyUSD: hourlyCostUSD * 730
      }
    });
  }

  // Deduplicate by instance type just in case
  const uniqueCatalog = Array.from(new Map(catalog.map(c => [c.instanceType, c])).values());
  
  // Sort by cost
  uniqueCatalog.sort((a, b) => a.pricing.hourlyUSD - b.pricing.hourlyUSD);

  const fileContent = `// AUTO-GENERATED FILE. DO NOT EDIT.
// Source: Amazon EC2 Instance.csv (sha256 ${createHash('sha256').update(csvContent).digest('hex').slice(0, 16)})
// Deterministic: the same CSV always produces the same file, so this file can be committed.

export interface EC2InstanceSpec {
  provider: "aws";
  instanceType: string;
  instanceFamily: string;
  vCPU: number;
  memoryGiB: number;
  architecture: string[];
  networkPerformance: string;
  region: string;
  pricing: {
    operatingSystem: "linux";
    purchaseOption: "on-demand";
    hourlyUSD: number;
    monthlyUSD: number;
  };
}

export const ec2Catalog: EC2InstanceSpec[] = ${JSON.stringify(uniqueCatalog, null, 2)};
`;

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.writeFile(OUTPUT_PATH, fileContent, 'utf-8');
  console.log(`Successfully generated EC2 catalog with ${uniqueCatalog.length} instances at ${OUTPUT_PATH}`);
}

main().catch(err => {
  console.error('Error generating EC2 catalog:', err);
  process.exit(1);
});
