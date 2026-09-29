import { type Confidence, makeConfidence } from '../model/confidence.js';
import type { ArchitectureModel } from '../model/architecture.js';

export interface ScanContext {
  hasManifest: boolean;
  sourceFilesParsed: number;
  parseFailures: number;
  /** dist/build/out directories that were skipped. */
  buildOutputSeen: boolean;
}

const WEIGHT: Record<string, number> = {
  service: 2, worker: 2, function: 2, scheduler: 1, database: 2, cache: 1, queue: 1, 'object-store': 1, external: 0.5, cdn: 1, 'load-balancer': 1,
};

/**
 * How much to trust the detected architecture as a whole.
 * Starts from a weighted mean of the component confidences, then applies limits for situations where
 * the scan itself was weak (no manifest, only build output, truncated, many parse failures).
 */
export function architectureConfidence(model: ArchitectureModel, ctx: ScanContext): Confidence {
  const reasons: string[] = [];

  if (model.nodes.length === 0) {
    const why = ctx.buildOutputSeen && ctx.sourceFilesParsed === 0
      ? 'No components detected; only build output (dist/build) was found. Analyse the source repository, not the compiled output.'
      : 'No components detected.';
    return makeConfidence(0, [why]);
  }

  let weightSum = 0;
  let total = 0;
  for (const node of model.nodes) {
    const w = WEIGHT[node.type] ?? 1;
    weightSum += w;
    total += w * node.confidence.score;
  }
  let score = total / weightSum;
  reasons.push(`Weighted mean of ${model.nodes.length} component confidence(s): ${score.toFixed(2)}.`);

  const caps: Array<[cap: number, reason: string]> = [];

  if (!ctx.hasManifest) caps.push([0.3, 'No package.json found: dependencies could not be read.']);
  if (ctx.sourceFilesParsed === 0 && ctx.buildOutputSeen) caps.push([0.3, 'Only build output was found; source files are missing.']);
  if (model.coverage.truncated) caps.push([0.6, 'The scan hit a file or time limit; some files were not analysed.']);

  const failureRate = ctx.sourceFilesParsed > 0 ? ctx.parseFailures / ctx.sourceFilesParsed : 0;
  if (failureRate > 0.1) {
    score *= 0.85;
    reasons.push(`${ctx.parseFailures} of ${ctx.sourceFilesParsed} source files could not be parsed; confidence reduced.`);
  }

  for (const [cap, reason] of caps) {
    if (score > cap) {
      score = cap;
      reasons.push(reason);
    }
  }

  return makeConfidence(score, reasons);
}
