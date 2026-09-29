import path from 'node:path';
import {
  type ArchitectureEdge, type ArchitectureModel, type ArchitectureNode, type EdgeKind, type NodeType,
} from '../model/architecture.js';
import { type Confidence } from '../model/confidence.js';
import { type Evidence, componentConfidence, makeEvidence } from '../model/evidence.js';
import { exact } from '../model/quantity.js';
import { SERVER_FRAMEWORKS } from './catalog.js';
import { architectureConfidence } from './confidence.js';
import type { Finding, ManifestInfo } from './extract.js';

export interface BuildInput {
  /** Folder name of the scanned project; used as the display name when package.json has none. */
  rootName: string;
  findings: Finding[];
  /** Directory (relative, forward slashes, "" = root) -> parsed package.json. */
  manifests: Map<string, ManifestInfo>;
  languages: Record<string, number>;
  packageManager?: string;
  pnpmWorkspace: boolean;
  coverage: { filesScanned: number; filesSkipped: number; parseFailures: number; truncated: boolean };
  buildOutputSeen: boolean;
  sourceFilesParsed: number;
}

export interface BuildResult {
  architecture: ArchitectureModel;
  warnings: string[];
  confidence: Confidence;
}

/** When several server frameworks are present in one package, the higher one is the "real" application framework. */
const FRAMEWORK_PRECEDENCE = [
  'framework:nestjs', 'framework:nextjs', 'framework:remix', 'framework:nuxt', 'framework:sveltekit', 'framework:adonis',
  'framework:hapi', 'framework:fastify', 'framework:koa', 'framework:hono', 'framework:restify', 'framework:express',
];

/** Framework pairs that legitimately coexist (Nest runs on Express/Fastify; Next can host Express). */
const COMPATIBLE = new Set(['framework:nestjs+framework:express', 'framework:nestjs+framework:fastify', 'framework:nextjs+framework:express']);

const MIN_NODE_CONFIDENCE = 0.3;

interface Located {
  finding: Finding;
  evidence: Evidence;
  owner: string;
}

const dirOf = (file: string) => (file.includes('/') ? file.slice(0, file.lastIndexOf('/')) : '');
const nameOf = (component: string) => component.slice(component.indexOf(':') + 1);
const prefixOf = (component: string) => component.slice(0, component.indexOf(':'));

const INFRA_NODE_TYPE: Record<string, NodeType> = {
  database: 'database', cache: 'cache', queue: 'queue', 'object-store': 'object-store', external: 'external',
};

/** Which finding prefixes count as "the same kind of thing" when linking a service to shared infrastructure. */
const CATEGORY_PREFIXES: Record<string, string[]> = {
  database: ['database', 'orm'], cache: ['cache'], queue: ['queue'], 'object-store': ['object-store', 'storage'], external: ['external'],
};

const NOSQL = new Set(['mongodb', 'dynamodb', 'elasticsearch', 'opensearch']);

function edgeKindFor(infra: ArchitectureNode, role: 'use' | 'produce' | 'consume'): EdgeKind {
  switch (infra.type) {
    case 'database': return NOSQL.has(nameOf(infra.id)) ? 'nosql' : 'sql';
    case 'cache': return 'cache';
    case 'queue': return role === 'consume' ? 'consume' : 'enqueue';
    case 'object-store': return 'storage';
    default: return 'egress';
  }
}

export function buildArchitecture(input: BuildInput): BuildResult {
  const warnings: string[] = [];

  // --- 1. Derive implied findings: an ORM/ODM that fixes the database engine (mongoose -> MongoDB).
  const findings: Finding[] = [...input.findings];
  for (const f of input.findings) {
    const engine = f.attrs?.engine;
    if (typeof engine === 'string' && !f.component.startsWith('database:')) {
      findings.push({ ...f, component: `database:${engine}`, kind: `${f.kind}-implies-db`, attrs: { ...f.attrs } });
    }
  }

  // --- 2. Evidence records and package ownership.
  const packageDirs = [...input.manifests.keys()].sort((a, b) => b.length - a.length);
  const ownerOf = (file: string): string => {
    const dir = dirOf(file);
    return packageDirs.find((p) => p === '' || dir === p || dir.startsWith(`${p}/`)) ?? '';
  };

  const evidenceById = new Map<string, Evidence>();
  const located: Located[] = [];
  for (const finding of findings) {
    const { attrs: _attrs, ...input_ } = finding;
    void _attrs;
    const evidence = makeEvidence(input_);
    evidenceById.set(evidence.id, evidence);
    located.push({ finding, evidence, owner: ownerOf(finding.file) });
  }

  // --- 3. Workspace dependency graph (shared packages such as packages/db are visible to the apps that use them).
  const dirByPackageName = new Map<string, string>();
  for (const [dir, info] of input.manifests) if (info.name) dirByPackageName.set(info.name, dir);
  const reachCache = new Map<string, Set<string>>();
  const reach = (dir: string): Set<string> => {
    const cached = reachCache.get(dir);
    if (cached) return cached;
    const seen = new Set<string>([dir]);
    const stack = [dir];
    while (stack.length > 0) {
      const current = stack.pop()!;
      for (const dep of input.manifests.get(current)?.dependencyNames ?? []) {
        const target = dirByPackageName.get(dep);
        if (target !== undefined && !seen.has(target)) {
          seen.add(target);
          stack.push(target);
        }
      }
    }
    reachCache.set(dir, seen);
    return seen;
  };

  const byOwner = new Map<string, Located[]>();
  for (const l of located) {
    const list = byOwner.get(l.owner) ?? [];
    list.push(l);
    byOwner.set(l.owner, list);
  }
  const strongScope = (dir: string): Located[] => [...reach(dir)].flatMap((d) => byOwner.get(d) ?? []);

  const evidenceOf = (items: Located[], component: string): Evidence[] =>
    items.filter((l) => l.finding.component === component).map((l) => l.evidence);

  const nodes: ArchitectureNode[] = [];
  const addNode = (node: Omit<ArchitectureNode, 'evidence'> & { evidence: Evidence[] }) => {
    nodes.push({ ...node, evidence: [...new Set(node.evidence.map((e) => e.id))].sort() });
  };

  // --- 4. Compute nodes per package.
  const candidateDirs = [...new Set(['', ...packageDirs])].sort();
  const computeNodeDirs = new Map<string, string>(); // node id -> package dir
  const manifestName = (dir: string) => input.manifests.get(dir)?.name ?? (dir === '' ? input.rootName : path.posix.basename(dir));
  const idFor = (type: string, dir: string) => `${type}:${dir === '' ? '.' : dir}`;

  for (const dir of candidateDirs) {
    const own = byOwner.get(dir) ?? [];
    if (own.length === 0) continue;
    const scope = strongScope(dir);

    // Server-side application
    const frameworks = FRAMEWORK_PRECEDENCE
      .filter((c) => SERVER_FRAMEWORKS.has(c))
      .map((c) => ({ component: c, evidence: evidenceOf(own, c) }))
      .filter((f) => f.evidence.length > 0)
      .map((f) => ({ ...f, confidence: componentConfidence(f.evidence) }))
      .filter((f) => f.confidence.score >= MIN_NODE_CONFIDENCE);

    const frontend = ['frontend:react', 'frontend:vue', 'frontend:angular', 'frontend:svelte']
      .map((c) => ({ component: c, evidence: evidenceOf(own, c) }))
      .filter((f) => f.evidence.length > 0 && componentConfidence(f.evidence).score >= MIN_NODE_CONFIDENCE);

    if (frameworks.length > 0) {
      const primary = frameworks[0];
      const others = frameworks.slice(1).filter((f) => !COMPATIBLE.has(`${primary.component}+${f.component}`));
      if (others.length > 0) {
        warnings.push(`Several server frameworks in ${dir === '' ? 'the project root' : dir}: ${[primary, ...others].map((f) => nameOf(f.component)).join(', ')}. Treating ${nameOf(primary.component)} as primary.`);
      }

      const attrs: ArchitectureNode['attrs'] = {
        framework: nameOf(primary.component),
        path: dir === '' ? '.' : dir,
      };
      if (frameworks.length > 1) attrs.frameworks = frameworks.map((f) => nameOf(f.component)).join(',');
      if (input.manifests.get(dir)?.name) attrs.package = input.manifests.get(dir)!.name as string;

      const orm = pickBest(scope, (c) => c.startsWith('orm:'));
      if (orm) attrs.orm = nameOf(orm);

      const api: string[] = [];
      if (scope.some((l) => l.finding.component === 'api:graphql')) api.push('graphql');
      if (scope.some((l) => l.finding.component === 'api:grpc')) api.push('grpc');
      if (scope.some((l) => l.finding.component === 'api:trpc')) api.push('trpc');

      const routes = own.filter((l) => l.finding.component === 'api:routes').reduce((sum, l) => sum + Number(l.finding.attrs?.count ?? 0), 0);
      if (routes > 0) {
        api.unshift('rest');
        attrs.routes = exact(routes, 'routes', 'inferred', { evidence: own.filter((l) => l.finding.component === 'api:routes').map((l) => l.evidence.id) });
      }
      if (api.length > 0) attrs.apiStyles = api.join(',');

      if (scope.some((l) => l.finding.component === 'realtime:websocket')) attrs.websockets = true;
      if (scope.some((l) => l.finding.component === 'storage:uploads')) attrs.uploads = true;
      if (scope.some((l) => l.finding.component === 'storage:media-processing')) attrs.mediaProcessing = true;
      if (scope.some((l) => l.finding.component === 'cache:in-process')) attrs.inProcessCache = true;

      const port = pickPort(own);
      if (port !== undefined) attrs.port = port;
      const nodeVersion = pickNodeVersion(byOwner.get(dir) ?? [], byOwner.get('') ?? []);
      if (nodeVersion) attrs.nodeVersion = nodeVersion;

      const id = idFor('service', dir);
      computeNodeDirs.set(id, dir);
      addNode({
        id, type: 'service', name: manifestName(dir), attrs,
        confidence: primary.confidence, evidence: primary.evidence,
      });
    } else if (frontend.length > 0) {
      const id = idFor('service', dir);
      computeNodeDirs.set(id, dir);
      addNode({
        id, type: 'service', name: manifestName(dir),
        attrs: { static: true, frontend: nameOf(frontend[0].component), path: dir === '' ? '.' : dir },
        confidence: componentConfidence(frontend[0].evidence), evidence: frontend[0].evidence,
      });
    }

    // Serverless functions
    const serverlessEvidence = evidenceOf(own, 'serverless:lambda');
    if (serverlessEvidence.length > 0 && componentConfidence(serverlessEvidence).score >= MIN_NODE_CONFIDENCE) {
      const functions = own.filter((l) => l.finding.component === 'serverless:lambda').reduce((m, l) => Math.max(m, Number(l.finding.attrs?.functions ?? 0)), 0);
      const id = idFor('function', dir);
      computeNodeDirs.set(id, dir);
      addNode({
        id, type: 'function', name: manifestName(dir),
        attrs: { path: dir === '' ? '.' : dir, ...(functions > 0 ? { functions: exact(functions, 'functions', 'inferred') } : {}) },
        confidence: componentConfidence(serverlessEvidence), evidence: serverlessEvidence,
      });
    }

    // Background consumers
    const consumers = own.filter((l) => l.finding.kind === 'consumer');
    if (consumers.length > 0) {
      const id = idFor('worker', dir);
      computeNodeDirs.set(id, dir);
      const evidence = consumers.map((l) => l.evidence);
      addNode({
        id, type: 'worker', name: `${manifestName(dir)} worker`,
        attrs: { path: dir === '' ? '.' : dir, consumes: [...new Set(consumers.map((l) => nameOf(l.finding.component)))].sort().join(',') },
        confidence: componentConfidence(evidence), evidence,
      });
    }

    // Scheduled jobs
    const cron = own.filter((l) => l.finding.kind === 'cron-job');
    if (cron.length > 0) {
      const id = idFor('scheduler', dir);
      computeNodeDirs.set(id, dir);
      const evidence = cron.map((l) => l.evidence);
      addNode({
        id, type: 'scheduler', name: `${manifestName(dir)} scheduler`,
        attrs: { path: dir === '' ? '.' : dir, jobs: exact(cron.length, 'jobs', 'inferred') },
        confidence: componentConfidence(evidence), evidence,
      });
    }
  }

  // --- 5. Shared infrastructure nodes (project level).
  const components = [...new Set(located.map((l) => l.finding.component))].sort();
  for (const component of components) {
    const prefix = prefixOf(component);
    const type = INFRA_NODE_TYPE[prefix];
    if (!type || component === 'cache:in-process') continue;
    const items = located.filter((l) => l.finding.component === component);
    const evidence = items.map((l) => l.evidence);
    const confidence = componentConfidence(evidence);
    if (confidence.score < MIN_NODE_CONFIDENCE) continue;

    const attrs: ArchitectureNode['attrs'] = {};
    const engine = items.map((l) => l.finding.attrs?.engine).find((e): e is string => typeof e === 'string');
    if (engine) attrs.engine = engine;
    const models = Math.max(0, ...items.map((l) => Number(l.finding.attrs?.models ?? 0)));
    if (type === 'database' && models > 0) attrs.models = exact(models, 'models', 'inferred', { evidence: items.filter((l) => l.finding.attrs?.models).map((l) => l.evidence.id) });

    addNode({ id: component, type, name: nameOf(component), attrs, confidence, evidence });
  }

  // --- 6. Edges from compute nodes to infrastructure.
  const edges: ArchitectureEdge[] = [];
  const computeNodes = nodes.filter((n) => computeNodeDirs.has(n.id));
  const infraNodes = nodes.filter((n) => INFRA_NODE_TYPE[prefixOf(n.id)] !== undefined && !computeNodeDirs.has(n.id));
  const linkedInfra = new Set<string>();

  for (const compute of computeNodes) {
    const dir = computeNodeDirs.get(compute.id)!;
    const scope = strongScope(dir);

    for (const infra of infraNodes) {
      const category = prefixOf(infra.id);
      const inScope = scope.filter((l) => l.finding.component === infra.id);
      const infraItems = located.filter((l) => l.finding.component === infra.id);
      const scopeHasCategory = scope.some((l) => CATEGORY_PREFIXES[category]?.includes(prefixOf(l.finding.component)));
      const hasHintEvidence = infraItems.some((l) => ['env-key', 'compose', 'config', 'dockerfile', 'iac'].includes(l.evidence.method));

      const linked =
        inScope.length > 0 ||
        (hasHintEvidence && scopeHasCategory) ||
        (computeNodes.length === 1 && infraItems.length > 0);
      if (!linked) continue;

      if (infra.type === 'queue') {
        const consumes = inScope.some((l) => l.finding.kind === 'consumer');
        const produces = inScope.some((l) => l.finding.kind === 'producer');
        if (compute.type === 'worker') {
          if (consumes || !produces) edges.push({ from: compute.id, to: infra.id, kind: 'consume', attrs: {} });
          if (produces) edges.push({ from: compute.id, to: infra.id, kind: 'enqueue', attrs: {} });
        } else if (compute.type === 'service') {
          if (produces || !consumes) edges.push({ from: compute.id, to: infra.id, kind: 'enqueue', attrs: {} });
        } else {
          edges.push({ from: compute.id, to: infra.id, kind: edgeKindFor(infra, 'use'), attrs: {} });
        }
      } else if (compute.type === 'worker' || compute.type === 'scheduler') {
        edges.push({ from: compute.id, to: infra.id, kind: edgeKindFor(infra, 'use'), attrs: {} });
      } else {
        edges.push({ from: compute.id, to: infra.id, kind: edgeKindFor(infra, 'use'), attrs: {} });
      }
      linkedInfra.add(infra.id);
    }
  }

  if (computeNodes.length > 0) {
    for (const infra of infraNodes) {
      if (!linkedInfra.has(infra.id) && infra.type !== 'external') {
        warnings.push(`${infra.id} was detected but could not be linked to a specific service (evidence only at project level).`);
      }
    }
  }

  // --- 7. Cross-checks that deserve a human's attention.
  const databases = nodes.filter((n) => n.type === 'database');
  if (databases.length > 1) {
    warnings.push(`Multiple databases detected: ${databases.map((n) => nameOf(n.id)).join(', ')}.`);
  }
  const prismaEngines = new Set(located.filter((l) => l.finding.kind === 'prisma-datasource').map((l) => String(l.finding.attrs?.engine)));
  const envEngines = new Set(located.filter((l) => l.finding.kind === 'env-url' && l.finding.component.startsWith('database:')).map((l) => String(l.finding.attrs?.engine)));
  for (const envEngine of envEngines) {
    if (prismaEngines.size > 0 && !prismaEngines.has(envEngine)) {
      warnings.push(`Prisma datasource says ${[...prismaEngines].join('/')} but an environment file uses a ${envEngine} URL. Check which is current.`);
    }
  }
  const otherRuntimes = [...new Set(located.filter((l) => prefixOf(l.finding.component) === 'runtime' && nameOf(l.finding.component) !== 'node' && nameOf(l.finding.component) !== 'http').map((l) => nameOf(l.finding.component)))];
  if (otherRuntimes.length > 0) {
    warnings.push(`Non-Node runtime(s) referenced: ${otherRuntimes.join(', ')}. Only Node.js backends are analysed in depth.`);
  }
  if (input.manifests.size === 0) warnings.push('No package.json found: dependencies could not be read, so detection relies on source imports only.');
  if (input.buildOutputSeen && input.sourceFilesParsed === 0) warnings.push('Only build output (dist/build/out) was found. Scan the source repository instead.');
  if (input.coverage.parseFailures > 0) warnings.push(`${input.coverage.parseFailures} file(s) could not be parsed and were skipped.`);
  if (input.coverage.truncated) warnings.push('The scan stopped at a file or time limit; results may be incomplete.');

  // --- 8. Project facts.
  const monorepo = input.pnpmWorkspace || [...input.manifests.values()].some((m) => m.workspaces.length > 0);
  const languages = Object.entries(input.languages).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 5).map(([name]) => name);
  const deployHints = [...new Set(located.filter((l) => prefixOf(l.finding.component) === 'deploy').map((l) => nameOf(l.finding.component)))].sort();

  const architecture: ArchitectureModel = {
    nodes: nodes.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
    edges: dedupeEdges(edges),
    evidence: [...evidenceById.values()].sort((a, b) => (a.id < b.id ? -1 : 1)),
    coverage: { ...input.coverage },
    project: {
      name: input.manifests.get('')?.name,
      packageManager: input.manifests.get('')?.packageManager ?? input.packageManager,
      languages,
      monorepo,
      deployHints,
    },
  };

  const confidence = architectureConfidence(architecture, {
    hasManifest: input.manifests.size > 0,
    sourceFilesParsed: input.sourceFilesParsed,
    parseFailures: input.coverage.parseFailures,
    buildOutputSeen: input.buildOutputSeen,
  });

  return { architecture, warnings: [...new Set(warnings)], confidence };
}

function dedupeEdges(edges: ArchitectureEdge[]): ArchitectureEdge[] {
  const seen = new Set<string>();
  const result: ArchitectureEdge[] = [];
  for (const e of edges) {
    const key = `${e.from}|${e.to}|${e.kind}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(e);
    }
  }
  return result.sort((a, b) => `${a.from}|${a.to}|${a.kind}`.localeCompare(`${b.from}|${b.to}|${b.kind}`));
}

/** The component (matching `filter`) with the most independent supporting evidence in scope. */
function pickBest(scope: Located[], filter: (component: string) => boolean): string | undefined {
  const components = [...new Set(scope.map((l) => l.finding.component).filter(filter))];
  let best: { component: string; score: number } | undefined;
  for (const component of components.sort()) {
    const score = componentConfidence(scope.filter((l) => l.finding.component === component).map((l) => l.evidence)).score;
    if (!best || score > best.score) best = { component, score };
  }
  return best && best.score >= MIN_NODE_CONFIDENCE ? best.component : undefined;
}

function pickPort(own: Located[]): number | undefined {
  const ports = own.filter((l) => l.finding.component === 'runtime:http' && typeof l.finding.attrs?.port === 'number');
  // A port passed to listen() in code beats an EXPOSE line in a Dockerfile.
  const fromCode = ports.find((l) => l.finding.method === 'ast');
  return (fromCode ?? ports[0])?.finding.attrs?.port as number | undefined;
}

function pickNodeVersion(own: Located[], root: Located[]): string | undefined {
  const versions = [...own, ...root]
    .filter((l) => l.finding.component === 'runtime:node' && l.finding.attrs?.version !== undefined)
    .sort((a, b) => b.evidence.strength - a.evidence.strength);
  const v = versions[0]?.finding.attrs?.version;
  return v === undefined ? undefined : String(v);
}
