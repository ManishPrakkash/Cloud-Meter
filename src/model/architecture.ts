import { z } from 'zod';
import { ConfidenceSchema } from './confidence.js';
import { EvidenceSchema } from './evidence.js';
import { QuantitySchema } from './quantity.js';

export const ARCHITECTURE_SCHEMA = 'cm.arch';
export const ARCHITECTURE_VERSION = 1;

export const NODE_TYPES = [
  'service', 'worker', 'scheduler', 'function', 'database', 'cache', 'queue',
  'object-store', 'cdn', 'load-balancer', 'external',
] as const;
export type NodeType = (typeof NODE_TYPES)[number];

export const EDGE_KINDS = ['http', 'sql', 'nosql', 'cache', 'enqueue', 'consume', 'storage', 'egress'] as const;
export type EdgeKind = (typeof EDGE_KINDS)[number];

const AttrValue = z.union([z.string(), z.number(), z.boolean(), QuantitySchema]);

export const NodeSchema = z.object({
  /** Stable id, unique within the model, e.g. "database:postgres" or "service:apps/api". */
  id: z.string().min(1),
  type: z.enum(NODE_TYPES),
  name: z.string().min(1),
  attrs: z.record(z.string(), AttrValue).default({}),
  confidence: ConfidenceSchema,
  /** Ids into ArchitectureModel.evidence. */
  evidence: z.array(z.string()).default([]),
});

export const EdgeSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  kind: z.enum(EDGE_KINDS),
  attrs: z.record(z.string(), AttrValue).default({}),
});

export const ArchitectureModelSchema = z.object({
  nodes: z.array(NodeSchema),
  edges: z.array(EdgeSchema),
  evidence: z.array(EvidenceSchema),
  /** How much of the project the scan actually looked at. Low coverage lowers architecture confidence. */
  coverage: z.object({
    filesScanned: z.number().int().min(0),
    filesSkipped: z.number().int().min(0),
    parseFailures: z.number().int().min(0),
    /** True when a file-count or time limit stopped the scan early. */
    truncated: z.boolean().default(false),
  }),
  /** Project-level facts that are not a deployable component. */
  project: z.object({
    name: z.string().optional(),
    packageManager: z.string().optional(),
    languages: z.array(z.string()).default([]),
    monorepo: z.boolean().default(false),
    /** Existing deployment targets found in the repo (docker, serverless, terraform, vercel, ...). */
    deployHints: z.array(z.string()).default([]),
  }).optional(),
});

export type ArchitectureNode = z.infer<typeof NodeSchema>;
export type ArchitectureEdge = z.infer<typeof EdgeSchema>;
export type ArchitectureModel = z.infer<typeof ArchitectureModelSchema>;

/** Returns human-readable problems; an empty array means the model is internally consistent. */
export function checkArchitectureIntegrity(model: ArchitectureModel): string[] {
  const problems: string[] = [];

  const nodeIds = new Set<string>();
  for (const node of model.nodes) {
    if (nodeIds.has(node.id)) problems.push(`Duplicate node id "${node.id}".`);
    nodeIds.add(node.id);
  }

  const evidenceIds = new Set<string>();
  for (const evidence of model.evidence) {
    if (evidenceIds.has(evidence.id)) problems.push(`Duplicate evidence id "${evidence.id}".`);
    evidenceIds.add(evidence.id);
  }

  for (const node of model.nodes) {
    for (const id of node.evidence) {
      if (!evidenceIds.has(id)) problems.push(`Node "${node.id}" references unknown evidence "${id}".`);
    }
  }

  for (const edge of model.edges) {
    if (!nodeIds.has(edge.from)) problems.push(`Edge ${edge.from} -> ${edge.to} has unknown source node.`);
    if (!nodeIds.has(edge.to)) problems.push(`Edge ${edge.from} -> ${edge.to} has unknown target node.`);
  }

  return problems;
}

export function emptyArchitecture(): ArchitectureModel {
  return { nodes: [], edges: [], evidence: [], coverage: { filesScanned: 0, filesSkipped: 0, parseFailures: 0, truncated: false } };
}
