import { createRequire } from 'node:module';
import { parse } from '@babel/parser';
import { DIALECTS, PACKAGES, SOURCE_PREFILTER, lookupPackage, packageNameOf } from './catalog.js';
import type { Finding } from './extract.js';

const require = createRequire(import.meta.url);
// @babel/traverse is CommonJS; its default export needs interop under NodeNext.
const traverse = require('@babel/traverse').default as (ast: unknown, visitors: Record<string, unknown>) => void;

export interface SourceCall {
  kind: string;
  component: string;
  line: number;
  attrs?: Record<string, string | number | boolean>;
}

/** Everything the scanner learns from one source file. Small and JSON-serialisable so it can be cached. */
export interface SourceFacts {
  modules: Array<{ name: string; line: number }>;
  calls: SourceCall[];
  routes: number;
}

export const EMPTY_FACTS: SourceFacts = { modules: [], calls: [], routes: 0 };

export const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.mts', '.cts']);

const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete', 'all', 'options', 'head']);
const HTTP_DECORATORS = new Set(['Get', 'Post', 'Put', 'Patch', 'Delete', 'All', 'Options', 'Head']);
const ROUTER_RECEIVER = /^(app|router|route|routes|server|api|fastify|instance|hono|koa|plugin|.*[rR]outer|.*[Aa]pp)$/;

const ROUTER_PACKAGES = new Set(['express', 'fastify', 'hono', 'koa', '@koa/router', 'koa-router', 'express-promise-router', '@hapi/hapi']);
/** Functions exported by router packages that do NOT return a router (middleware factories). */
const NOT_A_ROUTER = new Set(['json', 'urlencoded', 'static', 'raw', 'text']);

const KYSELY_DIALECTS: Record<string, string> = {
  PostgresDialect: 'postgres', MysqlDialect: 'mysql', SqliteDialect: 'sqlite', MssqlDialect: 'sqlserver',
};

/** True when a file is worth parsing (cheap textual pre-filter). */
export function worthParsing(content: string): boolean {
  return SOURCE_PREFILTER.test(content);
}

/** Degraded import detection for files Babel cannot parse. Skips `import type` and relative specifiers. */
export function regexModules(content: string): SourceFacts['modules'] {
  const modules: SourceFacts['modules'] = [];
  content.split(/\r?\n/).forEach((line, index) => {
    const patterns = [
      /^\s*import\s+(?!type\b)(?:[^'"]*?\sfrom\s+)?['"]([^'"]+)['"]/,
      /\brequire\(\s*['"]([^'"]+)['"]\s*\)/,
    ];
    for (const pattern of patterns) {
      const match = pattern.exec(line);
      if (match && packageNameOf(match[1])) modules.push({ name: match[1], line: index + 1 });
    }
  });
  return modules;
}

/** True for minified or generated bundles, which are large, slow to parse and carry no architecture signal. */
export function looksMinified(content: string): boolean {
  if (content.length < 20_000) return false;
  const lines = content.split('\n').length;
  return content.length / lines > 500;
}

interface NodeLike {
  type: string;
  loc?: { start: { line: number } } | null;
  [key: string]: any;
}

const lineOfNode = (node: NodeLike): number => node.loc?.start.line ?? 1;

/** Port from `listen(3000)` or Fastify-style `listen({ port: 3000 })`; undefined for anything computed. */
function listenPort(arg: NodeLike | undefined): number | undefined {
  if (!arg) return undefined;
  if (arg.type === 'NumericLiteral') return arg.value as number;
  if (arg.type === 'ObjectExpression') {
    for (const prop of arg.properties as NodeLike[]) {
      const key = prop.key?.type === 'Identifier' ? (prop.key.name as string) : stringValue(prop.key);
      if (key === 'port' && prop.value?.type === 'NumericLiteral') return prop.value.value as number;
    }
  }
  return undefined;
}

function stringValue(node: NodeLike | null | undefined): string | undefined {
  if (!node) return undefined;
  if (node.type === 'StringLiteral') return node.value as string;
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0 && node.quasis.length === 1) return node.quasis[0].value.cooked as string;
  return undefined;
}

/**
 * Extracts architecture-relevant facts from a JS/TS file.
 * `failed` is true only when the file could not be parsed at all; recoverable syntax errors still yield facts.
 */
export function extractSourceFacts(content: string): { facts: SourceFacts; failed: boolean } {
  let ast: NodeLike;
  try {
    // The TypeScript grammar is a superset of what plain JS files need, so one configuration covers both.
    ast = parse(content, {
      sourceType: 'unambiguous',
      plugins: ['typescript', 'jsx', 'decorators-legacy'],
      errorRecovery: true,
    }) as unknown as NodeLike;
  } catch {
    // Unrecoverable syntax: keep what a line-based scan can still see (imports) and report the failure.
    return { facts: { modules: regexModules(content), calls: [], routes: 0 }, failed: true };
  }

  const modules: SourceFacts['modules'] = [];
  const calls: SourceCall[] = [];
  let routes = 0;
  /** local identifier -> npm package it was imported/required from */
  const bindings = new Map<string, string>();

  const addModule = (specifier: string, line: number) => {
    if (packageNameOf(specifier)) modules.push({ name: specifier, line });
  };

  // Pass 1: imports, requires and the local names they bind.
  traverse(ast, {
    ImportDeclaration(path: { node: NodeLike }) {
      const node = path.node;
      const source = stringValue(node.source);
      if (!source) return;
      const specifiers = (node.specifiers ?? []) as NodeLike[];
      const typeOnly = node.importKind === 'type' || (specifiers.length > 0 && specifiers.every((s) => s.importKind === 'type'));
      if (typeOnly) return;
      addModule(source, lineOfNode(node));
      const pkg = packageNameOf(source);
      if (!pkg) return;
      for (const spec of specifiers) {
        if (spec.local?.name) bindings.set(spec.local.name as string, pkg);
      }
    },
    CallExpression(path: { node: NodeLike; parent: NodeLike }) {
      const { node, parent } = path;
      const callee = node.callee as NodeLike;
      // require('x')
      if (callee.type === 'Identifier' && callee.name === 'require' && node.arguments.length >= 1) {
        const source = stringValue(node.arguments[0]);
        if (source) {
          addModule(source, lineOfNode(node));
          const pkg = packageNameOf(source);
          if (pkg && parent.type === 'VariableDeclarator') {
            const id = parent.id as NodeLike;
            if (id.type === 'Identifier') bindings.set(id.name as string, pkg);
            if (id.type === 'ObjectPattern') {
              for (const prop of id.properties as NodeLike[]) {
                const value = prop.value as NodeLike | undefined;
                if (value?.type === 'Identifier') bindings.set(value.name as string, pkg);
              }
            }
          }
        }
      }
      // import('x')
      if (callee.type === 'Import' && node.arguments.length >= 1) {
        const source = stringValue(node.arguments[0]);
        if (source) addModule(source, lineOfNode(node));
      }
    },
  });

  const importsPkg = (pkg: string) => [...bindings.values()].includes(pkg) || modules.some((m) => packageNameOf(m.name) === pkg);
  const boundTo = (node: NodeLike | undefined): string | undefined =>
    node && node.type === 'Identifier' ? bindings.get(node.name as string) : undefined;

  const addCall = (kind: string, component: string, node: NodeLike, attrs?: SourceCall['attrs']) =>
    calls.push({ kind, component, line: lineOfNode(node), ...(attrs ? { attrs } : {}) });

  const usesTypeorm = importsPkg('typeorm') || importsPkg('@nestjs/typeorm');
  const usesSequelize = importsPkg('sequelize') || importsPkg('@nestjs/sequelize');
  const usesKnex = importsPkg('knex');

  // Variables that hold a router/app object (`const api = express.Router()`, `const server = Fastify()`).
  // Route registrations are only counted on these (or on conventionally named receivers), so HTTP-client
  // calls such as `axios.get('/x', cfg)` are never mistaken for routes.
  const routerVars = new Set<string>();
  traverse(ast, {
    VariableDeclarator(path: { node: NodeLike }) {
      const { id } = path.node;
      let init = path.node.init as NodeLike | null | undefined;
      if (id?.type !== 'Identifier' || !init) return;
      if (init.type === 'AwaitExpression') init = init.argument as NodeLike;
      if (init.type !== 'CallExpression' && init.type !== 'NewExpression') return;
      const callee = init.callee as NodeLike;
      let pkg: string | undefined;
      if (callee.type === 'Identifier' && !NOT_A_ROUTER.has(callee.name as string)) {
        pkg = bindings.get(callee.name as string);
      } else if (callee.type === 'MemberExpression' && callee.property?.type === 'Identifier' && ['Router', 'default'].includes(callee.property.name as string)) {
        pkg = boundTo(callee.object as NodeLike);
      }
      if (pkg && ROUTER_PACKAGES.has(pkg)) routerVars.add(id.name as string);
    },
  });

  // Pass 2: bootstrap calls, consumers/producers, listen ports, routes, dialect options.
  traverse(ast, {
    CallExpression(path: { node: NodeLike }) {
      const node = path.node;
      const callee = node.callee as NodeLike;

      if (callee.type === 'Identifier') {
        const pkg = boundTo(callee);
        if (pkg === 'express') addCall('app-bootstrap', 'framework:express', node);
        else if (pkg === 'fastify') addCall('app-bootstrap', 'framework:fastify', node);
        else if (pkg === 'redis' && callee.name === 'createClient') addCall('client', 'cache:redis', node);
        else if (pkg === 'knex') addCall('client', 'orm:knex', node);
        else if (pkg === 'socket.io') addCall('server', 'realtime:websocket', node);
      }

      if (callee.type === 'MemberExpression' && callee.property?.type === 'Identifier') {
        const method = callee.property.name as string;
        const object = callee.object as NodeLike;
        const objectName = object.type === 'Identifier' ? (object.name as string) : undefined;
        const objectPkg = boundTo(object);

        if (objectName === 'NestFactory' && (method === 'create' || method === 'createMicroservice')) {
          addCall('app-bootstrap', 'framework:nestjs', node);
        } else if (method === 'listen' && listenPort(node.arguments[0]) !== undefined) {
          addCall('listen', 'runtime:http', node, { port: listenPort(node.arguments[0])! });
        } else if (objectPkg === 'sqs-consumer' && method === 'create') {
          addCall('consumer', 'queue:sqs', node);
        } else if (objectPkg === 'node-cron' && method === 'schedule') {
          addCall('cron-job', 'scheduler:cron', node);
        } else if (objectPkg === 'node-schedule' && method === 'scheduleJob') {
          addCall('cron-job', 'scheduler:cron', node);
        } else if (importsPkg('kafkajs') && (method === 'consumer' || method === 'producer')) {
          addCall(method === 'consumer' ? 'consumer' : 'producer', 'queue:kafka', node);
        } else if (importsPkg('amqplib') && (method === 'consume' || method === 'sendToQueue' || method === 'publish')) {
          addCall(method === 'consume' ? 'consumer' : 'producer', 'queue:rabbitmq', node);
        } else if (importsPkg('bull') && method === 'process') {
          addCall('consumer', 'queue:bull', node);
        }

        if (
          HTTP_METHODS.has(method) && node.arguments.length >= 2 && objectName && (routerVars.has(objectName) || ROUTER_RECEIVER.test(objectName))
          && (stringValue(node.arguments[0]) ?? '').startsWith('/')
        ) {
          routes++;
        }
      }
    },

    NewExpression(path: { node: NodeLike }) {
      const node = path.node;
      const callee = node.callee as NodeLike;
      const args = (node.arguments ?? []) as NodeLike[];

      if (callee.type === 'Identifier') {
        const pkg = boundTo(callee);
        const name = callee.name as string;
        if (pkg === 'koa') addCall('app-bootstrap', 'framework:koa', node);
        else if (pkg === 'hono') addCall('app-bootstrap', 'framework:hono', node);
        else if (pkg === '@prisma/client' && name === 'PrismaClient') addCall('client', 'orm:prisma', node);
        else if (pkg === 'kysely' && name === 'Kysely') addCall('client', 'orm:kysely', node);
        else if (pkg === 'bullmq' && name === 'Worker') addCall('consumer', 'queue:bullmq', node);
        else if (pkg === 'bullmq' && name === 'Queue') addCall('producer', 'queue:bullmq', node);
        else if (pkg === 'bull') addCall('producer', 'queue:bull', node);
        else if (pkg === 'ioredis') addCall('client', 'cache:redis', node);
        else if (pkg === 'socket.io' && name === 'Server') addCall('server', 'realtime:websocket', node);
        else if (pkg === 'ws' && (name === 'WebSocketServer' || name === 'Server')) addCall('server', 'realtime:websocket', node);
        else if (pkg === 'cron' && name === 'CronJob') addCall('cron-job', 'scheduler:cron', node);
        else if (pkg === '@aws-sdk/client-sqs' && name === 'ReceiveMessageCommand') addCall('consumer', 'queue:sqs', node);
        else if (pkg === '@aws-sdk/client-sqs' && name === 'SendMessageCommand') addCall('producer', 'queue:sqs', node);
        else if (pkg === 'agenda') addCall('consumer', 'queue:agenda', node);

        if (KYSELY_DIALECTS[name]) {
          calls.push({ kind: 'dialect', component: `database:${KYSELY_DIALECTS[name]}`, line: lineOfNode(node), attrs: { engine: KYSELY_DIALECTS[name], via: 'kysely' } });
        }
      } else if (callee.type === 'MemberExpression' && callee.object?.type === 'Identifier') {
        const pkg = boundTo(callee.object);
        if (pkg === 'ws' && callee.property?.name === 'Server') addCall('server', 'realtime:websocket', node);
        if (pkg === 'ioredis' && callee.property?.name === 'Cluster') addCall('client', 'cache:redis', node);
      }

      // new Sequelize({ dialect: 'postgres' }) / new DataSource({ type: 'mysql' })
      void args;
    },

    ObjectProperty(path: { node: NodeLike }) {
      const node = path.node;
      const key = node.key?.type === 'Identifier' ? (node.key.name as string) : stringValue(node.key);
      const value = stringValue(node.value)?.toLowerCase();
      if (!key || !value) return;
      const engine = DIALECTS[value];
      if (!engine) return;
      if (key === 'dialect' && usesSequelize) {
        calls.push({ kind: 'dialect', component: `database:${engine}`, line: lineOfNode(node), attrs: { engine, via: 'sequelize' } });
      } else if (key === 'type' && usesTypeorm) {
        calls.push({ kind: 'dialect', component: `database:${engine}`, line: lineOfNode(node), attrs: { engine, via: 'typeorm' } });
      } else if (key === 'client' && usesKnex) {
        calls.push({ kind: 'dialect', component: `database:${engine}`, line: lineOfNode(node), attrs: { engine, via: 'knex' } });
      }
    },

    Decorator(path: { node: NodeLike }) {
      const expression = path.node.expression as NodeLike;
      const name = expression.type === 'CallExpression' && expression.callee?.type === 'Identifier'
        ? (expression.callee.name as string)
        : expression.type === 'Identifier' ? (expression.name as string) : undefined;
      if (!name) return;
      if (name === 'Controller') addCall('controller', 'framework:nestjs', path.node);
      else if (HTTP_DECORATORS.has(name)) routes++;
      else if (name === 'WebSocketGateway') addCall('server', 'realtime:websocket', path.node);
      else if (name === 'Cron' || name === 'Interval' || name === 'Timeout') addCall('cron-job', 'scheduler:cron', path.node);
    },
  });

  return { facts: { modules, calls, routes }, failed: false };
}

const DRIZZLE_SUBPATH_ENGINE: Array<[RegExp, string]> = [
  [/\/(pg-core|node-postgres|postgres-js|neon-http|neon-serverless|vercel-postgres|pglite|aws-data-api\/pg)/, 'postgres'],
  [/\/(mysql-core|mysql2|planetscale-serverless|tidb-serverless)/, 'mysql'],
  [/\/(sqlite-core|better-sqlite3|libsql|bun-sqlite|d1|expo-sqlite)/, 'sqlite'],
];

/** Converts cached facts into findings. Kept separate from extraction so catalog changes never invalidate the cache. */
export function factsToFindings(file: string, facts: SourceFacts): Finding[] {
  const findings: Finding[] = [];
  const seen = new Set<string>();

  for (const { name, line } of facts.modules) {
    const tech = lookupPackage(name);
    if (tech) {
      const key = `${tech.component}|import`;
      if (!seen.has(key)) {
        seen.add(key);
        const pkg = packageNameOf(name)!;
        findings.push({
          component: tech.component, kind: 'import', file, method: 'ast', range: { startLine: line, endLine: line },
          note: `imports ${pkg}`,
          attrs: { package: pkg, category: tech.category, ...(tech.engine ? { engine: tech.engine } : {}), ...(tech.role ? { role: tech.role } : {}) },
        });
      }
    }
    if (name.startsWith('drizzle-orm/')) {
      const engine = DRIZZLE_SUBPATH_ENGINE.find(([re]) => re.test(name))?.[1];
      if (engine && !seen.has(`database:${engine}|drizzle`)) {
        seen.add(`database:${engine}|drizzle`);
        findings.push({
          component: `database:${engine}`, kind: 'orm-dialect', file, method: 'ast', strength: 0.75,
          range: { startLine: line, endLine: line }, note: `imports ${name}`, attrs: { engine, via: 'drizzle' },
        });
      }
    }
  }

  for (const call of facts.calls) {
    const key = `${call.component}|${call.kind}|${JSON.stringify(call.attrs ?? {})}`;
    if (seen.has(key)) continue;
    seen.add(key);
    findings.push({
      component: call.component, kind: call.kind, file, method: 'ast', strength: 0.8,
      range: { startLine: call.line, endLine: call.line }, note: describeCall(call),
      ...(call.attrs ? { attrs: call.attrs } : {}),
    });
  }

  return findings;
}

function describeCall(call: SourceCall): string {
  const port = call.attrs?.port !== undefined ? ` on port ${call.attrs.port}` : '';
  return `${call.kind.replace(/-/g, ' ')}${port}`;
}

/** File-system routing (Next.js app router / pages API): counted from the path and exports, no parsing needed. */
export function nextRouteCount(rel: string, content: string): number {
  if (/(^|\/)app\/(.+\/)?route\.(t|j)sx?$/.test(rel)) {
    const methods = content.match(/export\s+(?:async\s+)?(?:function|const)\s+(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/g);
    return Math.max(1, methods?.length ?? 0);
  }
  if (/(^|\/)pages\/api\/.+\.(t|j)sx?$/.test(rel)) return 1;
  return 0;
}

export { PACKAGES };
