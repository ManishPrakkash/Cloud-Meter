import type { ArchitectureModel, ArchitectureNode } from '../model/architecture.js';
import type { Confidence } from '../model/confidence.js';
import { DATABASES, FRAMEWORKS, ORMS } from '../core/validate.js';
import { type ScanOptions, scanProject } from '../scan/index.js';
import type { TopologyResult } from '../types.js';

/**
 * Compatibility layer: the estimator still works with three simple enums.
 * The full picture (services, workers, infrastructure, evidence, confidence) comes from `scanProject`.
 */
export async function detectTopology(rootPath: string, options?: ScanOptions): Promise<TopologyResult> {
  const { architecture, confidence } = await scanProject(rootPath, options);
  return toLegacyTopology(architecture, confidence);
}

const bestOf = (nodes: ArchitectureNode[]): ArchitectureNode | undefined =>
  [...nodes].sort((a, b) => b.confidence.score - a.confidence.score || (a.id < b.id ? -1 : 1))[0];

export function toLegacyTopology(architecture: ArchitectureModel, confidence: Confidence): TopologyResult {
  const services = architecture.nodes.filter((n) => n.type === 'service' && n.attrs.static !== true);
  const primary = bestOf(services);

  const frameworkName = typeof primary?.attrs.framework === 'string' ? primary.attrs.framework : 'unknown';
  const framework = (FRAMEWORKS as readonly string[]).includes(frameworkName)
    ? (frameworkName as TopologyResult['framework'])
    : 'unknown';

  const ormName = services.map((s) => s.attrs.orm).find((o): o is string => typeof o === 'string');
  const orm = ormName && (ORMS as readonly string[]).includes(ormName) ? (ormName as TopologyResult['orm']) : 'none';

  const database = bestOf(
    architecture.nodes.filter((n) => n.type === 'database' && (DATABASES as readonly string[]).includes(String(n.attrs.engine)))
  );
  const databaseName = database ? (String(database.attrs.engine) as TopologyResult['database']) : 'unknown';

  const hasServerRuntime = architecture.nodes.some(
    (n) => (n.type === 'service' && n.attrs.static !== true) || n.type === 'function' || n.type === 'worker'
  );

  return {
    framework,
    orm,
    database: databaseName,
    confidenceScore: Math.round(confidence.score * 100),
    hasServerRuntime,
  };
}
