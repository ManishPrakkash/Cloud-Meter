import chalk from 'chalk';
import type { ConfidenceLabel } from '../model/confidence.js';
import { type Quantity, isExact } from '../model/quantity.js';
import { formatHumanNumber } from '../workload/numbers.js';
import { INPUT_WEIGHTS, type InputKey } from '../workload/index.js';
import { LABELS } from '../workload/defaults.js';
import type { ResolvedWorkload } from '../workload/resolve.js';

const LABEL_COLOR: Record<ConfidenceLabel, (s: string) => string> = {
  HIGH: chalk.green, MEDIUM: chalk.yellow, LOW: chalk.red, UNKNOWN: chalk.gray,
};

/** Fractions read as percentages; everything else as a human number with its unit and range. */
export function formatInput(q: Quantity): string {
  const one = (n: number) => (q.unit === 'fraction' ? `${Number((n * 100).toFixed(1))}%` : formatHumanNumber(n));
  const unit = q.unit === 'fraction' ? '' : ` ${q.unit}`;
  return isExact(q) ? `${one(q.expected)}${unit}` : `${one(q.expected)}${unit} (${one(q.low)} to ${one(q.high)})`;
}

const firstSentence = (text: string): string => text.split(/(?<=[.!?])\s/)[0];

/**
 * The "what does this estimate assume?" section. Assumptions are listed most-influential first, so the
 * reader sees the numbers that matter most for the total before the ones that barely do.
 */
export function renderWorkload(resolved: ResolvedWorkload, options: { limit?: number } = {}): string {
  const limit = options.limit ?? 5;
  const { model, assumptions, confidence, issues, sanity } = resolved;
  const lines: string[] = [];

  lines.push(chalk.bold('\nWorkload'));
  lines.push(`  ${sanity}`);
  lines.push(`  Region ${model.region} | tier ${model.tier} | traffic ${model.trafficShape}`);
  lines.push(`  Workload confidence: ${LABEL_COLOR[confidence.label](confidence.label)}`);
  for (const reason of confidence.reasons) lines.push(chalk.gray(`    - ${reason}`));

  if (assumptions.length > 0) {
    const ranked = [...assumptions].sort(
      (a, b) => (INPUT_WEIGHTS[b.subject as InputKey] ?? 0) - (INPUT_WEIGHTS[a.subject as InputKey] ?? 0)
    );
    lines.push(chalk.bold(`\n  Assumptions (${assumptions.length} value${assumptions.length === 1 ? '' : 's'} not provided, defaults used)`));
    for (const a of ranked.slice(0, limit)) {
      const label = LABELS[a.subject as InputKey] ?? a.subject;
      lines.push(`    - ${label}: ${formatInput(a.quantity)}`);
      lines.push(chalk.gray(`      ${firstSentence(a.text)}`));
    }
    if (ranked.length > limit) lines.push(chalk.gray(`    ... and ${ranked.length - limit} more (run with --json for the full list)`));
  }

  if (issues.length > 0) {
    lines.push(chalk.bold.yellow('\n  Warnings'));
    for (const issue of issues) lines.push(chalk.yellow(`    ! ${issue.message}`));
  }

  return lines.join('\n');
}
