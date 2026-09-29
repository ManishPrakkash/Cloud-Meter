import { resolveProjectDir } from '../core/validate.js';
import type { ArchitectureModel } from '../model/architecture.js';
import { renderScan } from '../reporting/scan-report.js';
import { type ScanResult, scanProject } from '../scan/index.js';

export interface ScanCommandOptions {
  json?: boolean;
  explain?: boolean;
  /** commander turns --no-cache into cache: false */
  cache?: boolean;
}

export async function runScanCommand(targetPath: string = '.', options: ScanCommandOptions = {}) {
  const absolutePath = resolveProjectDir(targetPath);
  const result = await scanProject(absolutePath, { useCache: options.cache !== false });

  if (options.json) {
    const payload: { schema: string; version: number; architecture: ArchitectureModel } & Omit<ScanResult, 'architecture'> = {
      schema: 'cm.scan', version: 1, architecture: result.architecture, confidence: result.confidence, warnings: result.warnings, stats: result.stats,
    };
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(renderScan(result, Boolean(options.explain)));
}
