import { createHash } from 'node:crypto';
import { z } from 'zod';
import { type Confidence, makeConfidence, noisyOr } from './confidence.js';

/** How a piece of evidence was obtained. */
export const EVIDENCE_METHODS = [
  'manifest', 'lockfile', 'ast', 'config', 'env-key', 'dockerfile', 'compose', 'iac', 'directory', 'heuristic', 'legacy', 'user',
] as const;
export type EvidenceMethod = (typeof EVIDENCE_METHODS)[number];

/**
 * Prior reliability of each detection METHOD (not of the conclusion).
 * A dependency in package.json proves it is installed, not that it is used; an AST call proves usage.
 */
export const METHOD_STRENGTH: Record<EvidenceMethod, number> = {
  manifest: 0.5,
  lockfile: 0.6,
  ast: 0.7,
  config: 0.8,
  'env-key': 0.35,
  dockerfile: 0.6,
  compose: 0.7,
  iac: 0.85,
  directory: 0.15,
  heuristic: 0.2,
  legacy: 0.5,
  user: 1,
};

export const EvidenceSchema = z.object({
  id: z.string().min(1),
  /** What this evidence is about, e.g. "database:postgres" or "queue:bullmq". */
  component: z.string().min(1),
  kind: z.string().min(1),
  /** Path relative to the project root, using forward slashes. */
  file: z.string(),
  range: z.object({ startLine: z.number().int().min(1), endLine: z.number().int().min(1) }).optional(),
  method: z.enum(EVIDENCE_METHODS),
  /** 0..1 reliability of this specific observation. */
  strength: z.number().min(0).max(1),
  polarity: z.enum(['supports', 'contradicts']),
  /** Short, already-redacted description. Never contains source code. */
  note: z.string().optional(),
  /** Hash of the observed content, so changes can be detected without storing the content. */
  contentHash: z.string().optional(),
});

export type Evidence = z.infer<typeof EvidenceSchema>;

export interface EvidenceInput {
  component: string;
  kind: string;
  file: string;
  method: EvidenceMethod;
  range?: { startLine: number; endLine: number };
  strength?: number;
  polarity?: Evidence['polarity'];
  note?: string;
  content?: string;
}

/** Stable identifier derived from what was observed and where, so re-scans produce the same ids. */
export function evidenceId(input: Pick<EvidenceInput, 'component' | 'kind' | 'file' | 'method' | 'range'> & { polarity?: string }): string {
  const key = [
    input.component, input.kind, normalizePath(input.file), input.method,
    input.range ? `${input.range.startLine}-${input.range.endLine}` : '',
    input.polarity ?? 'supports',
  ].join('|');
  return `ev_${createHash('sha256').update(key).digest('hex').slice(0, 12)}`;
}

export function normalizePath(file: string): string {
  return file.replace(/\\/g, '/');
}

export function hashContent(content: string): string {
  return createHash('sha256').update(content).digest('hex').slice(0, 16);
}

const SECRET_PATTERNS: Array<[RegExp, string]> = [
  // scheme://user:password@host  ->  scheme://[redacted]@host
  [/([a-z][a-z0-9+.-]*:\/\/)[^\s/@:]+:[^\s/@]+@/gi, '$1[redacted]@'],
  // KEY=value / key: value for credential-like keys
  [/\b([A-Z0-9_]*(?:SECRET|PASSWORD|PASSWD|TOKEN|API_?KEY|ACCESS_?KEY|PRIVATE_?KEY)[A-Z0-9_]*)\s*[=:]\s*\S+/gi, '$1=[redacted]'],
  // AWS access key ids
  [/\b(AKIA|ASIA)[A-Z0-9]{16}\b/g, '[redacted-aws-key]'],
  // long opaque tokens
  [/\b(?:sk|pk|ghp|gho|xox[bap])[-_][A-Za-z0-9_-]{16,}\b/g, '[redacted-token]'],
];

/** Removes credentials from free text before it is stored or printed. */
export function redact(text: string): string {
  return SECRET_PATTERNS.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), text);
}

/** Builds a validated Evidence record. Notes are redacted; source text is only ever stored as a hash. */
export function makeEvidence(input: EvidenceInput): Evidence {
  const polarity = input.polarity ?? 'supports';
  const evidence: Evidence = {
    id: evidenceId({ ...input, polarity }),
    component: input.component,
    kind: input.kind,
    file: normalizePath(input.file),
    method: input.method,
    strength: input.strength ?? METHOD_STRENGTH[input.method],
    polarity,
  };
  if (input.range) evidence.range = input.range;
  if (input.note) evidence.note = redact(input.note).slice(0, 300);
  if (input.content !== undefined) evidence.contentHash = hashContent(input.content);
  return EvidenceSchema.parse(evidence);
}

/**
 * Confidence that a component really exists / was identified correctly.
 *
 * - Supporting evidence is grouped by METHOD (ten `import express` lines are one observation, not ten),
 *   the strongest observation per method counts, and methods combine as independent witnesses (noisy-OR).
 * - Contradicting evidence removes confidence multiplicatively.
 * - A user assertion is authoritative for the label but a conflict with scanned evidence is still reported.
 */
export function componentConfidence(evidence: Evidence[]): Confidence {
  const supporting = evidence.filter((e) => e.polarity === 'supports');
  const contradicting = evidence.filter((e) => e.polarity === 'contradicts');

  if (supporting.length === 0) {
    return makeConfidence(0, contradicting.length > 0 ? ['Only contradicting evidence was found.'] : ['No evidence found.']);
  }

  const strongestPerMethod = new Map<EvidenceMethod, number>();
  for (const e of supporting) {
    strongestPerMethod.set(e.method, Math.max(strongestPerMethod.get(e.method) ?? 0, e.strength));
  }

  let score = noisyOr([...strongestPerMethod.values()]);
  const reasons = [`${strongestPerMethod.size} independent method(s): ${[...strongestPerMethod.keys()].sort().join(', ')}.`];

  if (contradicting.length > 0) {
    const strongest = Math.max(...contradicting.map((e) => e.strength));
    score *= 1 - strongest;
    reasons.push(`Contradicting evidence present (strength ${strongest.toFixed(2)}); confidence reduced.`);
  }

  return makeConfidence(score, reasons);
}
