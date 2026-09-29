import chalk from 'chalk';
import { resolveProjectDir } from '../core/validate.js';
import type { ArchitectureModel, ArchitectureNode } from '../model/architecture.js';
import type { Confidence, ConfidenceLabel } from '../model/confidence.js';
import { formatQuantity } from '../model/quantity.js';
import { type ScanResult, scanProject } from '../scan/index.js';

export interface ScanCommandOptions {
  json?: boolean;
  explain?: boolean;
  /** commander turns --no-cache into cache: false */
  cache?: boolean;
}

const LABEL_COLOR: Record<ConfidenceLabel, (s: string) => string> = {
  HIGH: chalk.green, MEDIUM: chalk.yellow, LOW: chalk.red, UNKNOWN: chalk.gray,
};

const badge = (c: Confidence) => LABEL_COLOR[c.label](c.label);

function attrText(node: ArchitectureNode): string {
  return Object.entries(node.attrs)
    .filter(([key]) => key !== 'path')
    .map(([key, value]) => `${key}=${typeof value === 'object' ? formatQuantity(value) : String(value)}`)
    .join('  ');
}

export function renderScan(result: ScanResult, explain: boolean): string {
  const { architecture, confidence, warnings, stats } = result;
  const lines: string[] = [];
  const byType = (...types: string[]) => architecture.nodes.filter((n) => types.includes(n.type));

  lines.push(chalk.bold('\nCloud-Meter scan'));
  lines.push(chalk.gray(`${stats.filesWalked} files, ${stats.sourceFilesParsed} parsed, ${stats.cacheHits} from cache, ${stats.durationMs} ms`));
  lines.push(`Architecture confidence: ${badge(confidence)} ${chalk.gray(`(${confidence.score.toFixed(2)})`)}`);
  for (const reason of confidence.reasons) lines.push(chalk.gray(`  - ${reason}`));

  const project = architecture.project;
  if (project) {
    const facts = [
      project.name ? `name ${project.name}` : undefined,
      project.languages.length ? `languages ${project.languages.join(', ')}` : undefined,
      project.packageManager ? `package manager ${project.packageManager}` : undefined,
      project.monorepo ? 'monorepo' : undefined,
      project.deployHints.length ? `deploy hints ${project.deployHints.join(', ')}` : undefined,
    ].filter(Boolean);
    if (facts.length) lines.push(chalk.gray(`Project: ${facts.join(' | ')}`));
  }

  const section = (title: string, nodes: ArchitectureNode[]) => {
    if (nodes.length === 0) return;
    lines.push(chalk.bold(`\n${title}`));
    for (const node of nodes) {
      lines.push(`  ${node.id.padEnd(28)} ${badge(node.confidence).padEnd(18)} ${chalk.gray(attrText(node))}`);
      if (explain) {
        for (const evidenceId of node.evidence) {
          const e = architecture.evidence.find((x) => x.id === evidenceId);
          if (!e) continue;
          const where = e.range ? `${e.file}:${e.range.startLine}` : e.file;
          lines.push(chalk.gray(`      - ${where}  [${e.method} ${e.strength.toFixed(2)}] ${e.note ?? e.kind}`));
        }
      }
    }
  };

  section('Applications', byType('service', 'worker', 'function', 'scheduler'));
  section('Data & infrastructure', byType('database', 'cache', 'queue', 'object-store'));
  section('External services', byType('external'));

  if (architecture.nodes.length === 0) lines.push(chalk.yellow('\nNo components detected.'));

  if (architecture.edges.length > 0) {
    lines.push(chalk.bold('\nConnections'));
    for (const edge of architecture.edges) lines.push(`  ${edge.from} -> ${edge.to} ${chalk.gray(`(${edge.kind})`)}`);
  }

  if (warnings.length > 0) {
    lines.push(chalk.bold.yellow('\nWarnings'));
    for (const warning of warnings) lines.push(chalk.yellow(`  ! ${warning}`));
  }

  const { coverage } = architecture;
  lines.push(chalk.gray(`\nCoverage: ${coverage.filesScanned} scanned, ${coverage.filesSkipped} skipped, ${coverage.parseFailures} parse failure(s)${coverage.truncated ? ', TRUNCATED' : ''}`));
  lines.push('');
  return lines.join('\n');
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
