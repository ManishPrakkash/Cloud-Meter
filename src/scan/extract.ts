import type { EvidenceInput } from '../model/evidence.js';
import { DIALECTS, ENV_KEYS, IMAGES, PACKAGES, URL_SCHEMES } from './catalog.js';

/** A raw observation before it becomes Evidence. `attrs` carries structured facts (engine, port, counts...). */
export type Finding = EvidenceInput & { attrs?: Record<string, string | number | boolean> };

export interface ManifestInfo {
  name?: string;
  workspaces: string[];
  packageManager?: string;
  nodeEngine?: string;
  startScript?: boolean;
  /** Names of dependencies (all sections) - used to resolve workspace-internal dependencies. */
  dependencyNames: string[];
}

/** 1-based line number of the first occurrence of `needle` in `content` (1 if not found). */
export function lineOf(content: string, needle: string): number {
  const index = content.indexOf(needle);
  if (index < 0) return 1;
  let line = 1;
  for (let i = 0; i < index; i++) if (content.charCodeAt(i) === 10) line++;
  return line;
}

const DEP_SECTIONS: Array<[section: string, strength: number]> = [
  ['dependencies', 0.5],
  ['optionalDependencies', 0.4],
  ['peerDependencies', 0.3],
  ['devDependencies', 0.25],
];

// ---------------------------------------------------------------------------------------------------------------------
// package.json
// ---------------------------------------------------------------------------------------------------------------------

export function extractManifest(file: string, content: string): { findings: Finding[]; info?: ManifestInfo; parseError?: string } {
  let pkg: Record<string, unknown>;
  try {
    const parsed = JSON.parse(content);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('not an object');
    pkg = parsed as Record<string, unknown>;
  } catch (error) {
    return { findings: [], parseError: `${file}: ${(error as Error).message}` };
  }

  const findings: Finding[] = [];
  const dependencyNames: string[] = [];

  for (const [section, strength] of DEP_SECTIONS) {
    const deps = pkg[section];
    if (typeof deps !== 'object' || deps === null) continue;
    for (const [name, version] of Object.entries(deps as Record<string, unknown>)) {
      dependencyNames.push(name);
      const tech = PACKAGES[name];
      if (!tech) continue;
      findings.push({
        component: tech.component,
        kind: 'dependency',
        file,
        method: 'manifest',
        range: { startLine: lineOf(content, `"${name}"`), endLine: lineOf(content, `"${name}"`) },
        strength,
        note: `${section}: ${name}@${String(version)}`,
        attrs: { package: name, section, category: tech.category, ...(tech.engine ? { engine: tech.engine } : {}), ...(tech.role ? { role: tech.role } : {}) },
      });
    }
  }

  const workspacesField = pkg.workspaces;
  const workspaces = Array.isArray(workspacesField)
    ? workspacesField.filter((w): w is string => typeof w === 'string')
    : Array.isArray((workspacesField as { packages?: unknown } | undefined)?.packages)
      ? ((workspacesField as { packages: unknown[] }).packages).filter((w): w is string => typeof w === 'string')
      : [];

  const scripts = (pkg.scripts ?? {}) as Record<string, unknown>;
  const engines = (pkg.engines ?? {}) as Record<string, unknown>;
  const nodeEngine = typeof engines.node === 'string' ? engines.node : undefined;

  if (nodeEngine) {
    findings.push({
      component: 'runtime:node', kind: 'engines', file, method: 'manifest', strength: 0.5,
      range: { startLine: lineOf(content, '"engines"'), endLine: lineOf(content, '"engines"') },
      note: `engines.node ${nodeEngine}`, attrs: { version: nodeEngine },
    });
  }

  const packageManager = typeof pkg.packageManager === 'string' ? pkg.packageManager.split('@')[0] : undefined;

  return {
    findings,
    info: {
      name: typeof pkg.name === 'string' ? pkg.name : undefined,
      workspaces,
      packageManager,
      nodeEngine,
      startScript: typeof scripts.start === 'string',
      dependencyNames,
    },
  };
}

// ---------------------------------------------------------------------------------------------------------------------
// .env files: names and URL schemes only. Values are never stored.
// ---------------------------------------------------------------------------------------------------------------------

const MAX_ENV_BYTES = 64 * 1024;

export function extractEnv(file: string, content: string): Finding[] {
  if (content.length > MAX_ENV_BYTES) return [];
  const findings: Finding[] = [];
  const isExample = /\.(example|sample|template|dist)$/i.test(file) || /example|sample/i.test(file);
  const factor = isExample ? 0.7 : 1;
  const seen = new Set<string>();

  content.split(/\r?\n/).forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) return;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!match) return;
    const [, key, rawValue] = match;
    const lineNo = index + 1;

    // Read only the scheme of URL-like values; everything after it is discarded immediately.
    const value = rawValue.trim().replace(/^["'`]/, '');
    const schemeMatch = /^([a-z][a-z0-9+.-]*):(\/\/)?/i.exec(value);
    let scheme = schemeMatch ? schemeMatch[1].toLowerCase() : undefined;
    if (scheme && !schemeMatch![2] && !['sqlite', 'file'].includes(scheme)) scheme = undefined; // "host:port" is not a scheme
    if (scheme === 'file' && !/(DATABASE|DB)/i.test(key)) scheme = undefined;
    if (scheme === 'file') scheme = 'sqlite';

    const fromScheme = scheme ? URL_SCHEMES[scheme] : undefined;
    if (fromScheme && !seen.has(`${fromScheme.component}:${key}`)) {
      seen.add(`${fromScheme.component}:${key}`);
      findings.push({
        component: fromScheme.component, kind: 'env-url', file, method: 'env-key',
        range: { startLine: lineNo, endLine: lineNo }, strength: 0.35 * factor,
        note: `${key} uses the ${scheme} scheme`,
        attrs: { key, scheme: scheme!, ...(fromScheme.engine ? { engine: fromScheme.engine } : {}) },
      });
    }

    for (const { pattern, component } of ENV_KEYS) {
      if (pattern.test(key) && !seen.has(`${component}:${key}`)) {
        seen.add(`${component}:${key}`);
        findings.push({
          component, kind: 'env-key', file, method: 'env-key', range: { startLine: lineNo, endLine: lineNo },
          strength: 0.3 * factor, note: `${key} is defined`, attrs: { key },
        });
      }
    }
  });

  return findings;
}

// ---------------------------------------------------------------------------------------------------------------------
// Prisma schema
// ---------------------------------------------------------------------------------------------------------------------

export function extractPrisma(file: string, content: string): Finding[] {
  const findings: Finding[] = [];
  const models = (content.match(/^\s*model\s+\w+\s*\{/gm) ?? []).length;
  const enums = (content.match(/^\s*enum\s+\w+\s*\{/gm) ?? []).length;
  const indexes = (content.match(/@@index|@@unique|@unique|@id|@@id/g) ?? []).length;
  const relations = (content.match(/@relation\(/g) ?? []).length;

  findings.push({
    component: 'orm:prisma', kind: 'schema', file, method: 'config', strength: 0.8,
    range: { startLine: 1, endLine: 1 },
    note: `${models} models, ${enums} enums`,
    attrs: { models, enums, indexes, relations },
  });

  const datasource = /datasource\s+\w+\s*\{([^}]*)\}/s.exec(content);
  if (datasource) {
    const provider = /provider\s*=\s*"([^"]+)"/.exec(datasource[1]);
    const line = lineOf(content, 'datasource');
    if (provider) {
      const engine = DIALECTS[provider[1].toLowerCase()];
      if (engine) {
        findings.push({
          component: `database:${engine}`, kind: 'prisma-datasource', file, method: 'config', strength: 0.85,
          range: { startLine: line, endLine: line }, note: `datasource provider "${provider[1]}"`,
          attrs: { engine, provider: provider[1], models },
        });
      }
    }
  }
  return findings;
}

// ---------------------------------------------------------------------------------------------------------------------
// docker-compose
// ---------------------------------------------------------------------------------------------------------------------

/** "bitnami/postgresql:16" -> "postgresql"; "ghcr.io/x/redis-stack:latest" -> "redis-stack". */
export function imageBaseName(image: string): string {
  const withoutTag = image.split('@')[0].replace(/:[^/:]+$/, '');
  return (withoutTag.split('/').pop() ?? '').toLowerCase();
}

const IMAGE_ALIASES: Record<string, string> = {
  postgresql: 'postgres', mongodb: 'mongo', 'mysql-server': 'mysql', 'redis-stack': 'redis', 'redis-stack-server': 'redis',
};

const TOOLING_SUFFIX = /(exporter|express|commander|admin|(^|[-_])u?i([-_]|$)|gui|backup|operator|migrat|proxy|manager|sidecar|init|cli|client|web|insight)/;

export function imageComponent(image: string): { component: string; engine?: string } | undefined {
  const base = imageBaseName(image);
  const canonical = IMAGE_ALIASES[base] ?? base;
  if (IMAGES[canonical]) return IMAGES[canonical];

  // Prefix match on a word boundary: "mongodb-community-server" -> mongo, but "postgresql-exporter-ui" must not match.
  const prefixKeys = [...Object.keys(IMAGES), ...Object.keys(IMAGE_ALIASES)];
  const key = prefixKeys.find((k) => base.startsWith(k) && !/[a-z0-9]/.test(base.charAt(k.length) || '-'));
  if (!key) return undefined;
  // Admin UIs, exporters and helpers share the database's name but are not the database.
  if (TOOLING_SUFFIX.test(base.slice(key.length))) return undefined;
  return IMAGES[IMAGE_ALIASES[key] ?? key];
}

export function extractCompose(file: string, content: string): Finding[] {
  const findings: Finding[] = [];
  const seen = new Set<string>();
  let hasBuild = false;

  content.split(/\r?\n/).forEach((line, index) => {
    if (/^\s+build\s*:/.test(line)) hasBuild = true;
    const match = /^\s*image\s*:\s*["']?([^\s"'#]+)/.exec(line);
    if (!match) return;
    const found = imageComponent(match[1]);
    if (!found || seen.has(found.component)) return;
    seen.add(found.component);
    findings.push({
      component: found.component, kind: 'compose-image', file, method: 'compose', strength: 0.7,
      range: { startLine: index + 1, endLine: index + 1 }, note: `image ${imageBaseName(match[1])}`,
      attrs: { image: imageBaseName(match[1]), ...(found.engine ? { engine: found.engine } : {}) },
    });
  });

  findings.push({
    component: 'deploy:docker-compose', kind: 'deploy-config', file, method: 'compose', strength: 0.6,
    note: hasBuild ? 'compose file builds an application image' : 'compose file (infrastructure only)',
    attrs: { buildsApp: hasBuild },
  });
  return findings;
}

// ---------------------------------------------------------------------------------------------------------------------
// Dockerfile
// ---------------------------------------------------------------------------------------------------------------------

const OTHER_LANGUAGE_IMAGES: Record<string, string> = {
  python: 'Python', golang: 'Go', openjdk: 'Java', eclipse_temurin: 'Java', 'eclipse-temurin': 'Java',
  ruby: 'Ruby', php: 'PHP', rust: 'Rust', dotnet: '.NET', 'aspnet': '.NET',
};

export function extractDockerfile(file: string, content: string): Finding[] {
  const findings: Finding[] = [];
  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    const from = /^\s*FROM\s+(?:--platform=\S+\s+)?(\S+)/i.exec(line);
    if (from) {
      const image = from[1];
      const base = imageBaseName(image);
      const tag = /:([^/:]+)$/.exec(image.split('@')[0])?.[1] ?? '';
      if (base === 'node') {
        const version = /^(\d+)/.exec(tag)?.[1];
        findings.push({
          component: 'runtime:node', kind: 'dockerfile-from', file, method: 'dockerfile', strength: 0.6,
          range: { startLine: index + 1, endLine: index + 1 }, note: `FROM ${image}`,
          attrs: version ? { version } : {},
        });
      } else if (OTHER_LANGUAGE_IMAGES[base]) {
        findings.push({
          component: `runtime:${OTHER_LANGUAGE_IMAGES[base].toLowerCase()}`, kind: 'dockerfile-from', file, method: 'dockerfile', strength: 0.6,
          range: { startLine: index + 1, endLine: index + 1 }, note: `FROM ${image}`, attrs: { language: OTHER_LANGUAGE_IMAGES[base] },
        });
      }
    }
    const expose = /^\s*EXPOSE\s+(\d{2,5})/i.exec(line);
    if (expose) {
      findings.push({
        component: 'runtime:http', kind: 'expose', file, method: 'dockerfile', strength: 0.6,
        range: { startLine: index + 1, endLine: index + 1 }, note: `EXPOSE ${expose[1]}`, attrs: { port: Number(expose[1]) },
      });
    }
  });

  findings.push({ component: 'deploy:docker', kind: 'deploy-config', file, method: 'dockerfile', strength: 0.6, note: 'Dockerfile present' });
  return findings;
}

// ---------------------------------------------------------------------------------------------------------------------
// ORM / query-builder config files
// ---------------------------------------------------------------------------------------------------------------------

export function extractDbConfig(file: string, name: string, content: string): Finding[] {
  const patterns: Array<[RegExp, string]> = [];
  if (/^drizzle\.config\./i.test(name)) patterns.push([/\b(?:dialect|driver)\s*:\s*['"`]([\w-]+)['"`]/, 'orm:drizzle']);
  if (/^knexfile\./i.test(name)) patterns.push([/\bclient\s*:\s*['"`]([\w-]+)['"`]/, 'orm:knex']);
  if (/^ormconfig\./i.test(name)) patterns.push([/["']?type["']?\s*[:=]\s*['"`]([\w-]+)['"`]/, 'orm:typeorm']);

  const findings: Finding[] = [];
  for (const [pattern, ormComponent] of patterns) {
    const m = pattern.exec(content);
    if (!m) continue;
    const engine = DIALECTS[m[1].toLowerCase()];
    const line = lineOf(content, m[0]);
    findings.push({
      component: ormComponent, kind: 'orm-config', file, method: 'config', strength: 0.8,
      range: { startLine: line, endLine: line }, note: `${name} present`,
    });
    if (engine) {
      findings.push({
        component: `database:${engine}`, kind: 'orm-config-dialect', file, method: 'config', strength: 0.8,
        range: { startLine: line, endLine: line }, note: `dialect "${m[1]}"`, attrs: { engine, dialect: m[1] },
      });
    }
  }
  return findings;
}

// ---------------------------------------------------------------------------------------------------------------------
// Serverless / deployment hints
// ---------------------------------------------------------------------------------------------------------------------

export function extractDeployFile(file: string, name: string, content: string): Finding[] {
  const lower = name.toLowerCase();
  const hint = (id: string, note: string, strength = 0.6): Finding => ({
    component: `deploy:${id}`, kind: 'deploy-config', file, method: 'config', strength, note,
  });

  if (/^serverless\.(ya?ml)$/.test(lower) && /^\s*(functions|provider)\s*:/m.test(content)) {
    const functions = (content.match(/^\s+handler\s*:/gm) ?? []).length;
    return [
      { component: 'serverless:lambda', kind: 'serverless-framework', file, method: 'iac', strength: 0.85, note: `${functions} function handler(s)`, attrs: { functions } },
      hint('serverless-framework', 'serverless.yml'),
    ];
  }
  if (/^(template|sam)\.(ya?ml|json)$/.test(lower) && /AWS::Serverless|AWSTemplateFormatVersion/.test(content)) {
    const functions = (content.match(/AWS::Serverless::Function|AWS::Lambda::Function/g) ?? []).length;
    return functions > 0
      ? [{ component: 'serverless:lambda', kind: 'sam-template', file, method: 'iac', strength: 0.85, note: `${functions} Lambda function(s)`, attrs: { functions } }, hint('aws-sam', 'SAM/CloudFormation template')]
      : [hint('cloudformation', 'CloudFormation template')];
  }
  if (lower === 'cdk.json') return [hint('aws-cdk', 'cdk.json')];
  if (lower.endsWith('.tf')) return [hint('terraform', name, 0.5)];
  if (lower === 'vercel.json') return [hint('vercel', 'vercel.json')];
  if (lower === 'netlify.toml') return [hint('netlify', 'netlify.toml')];
  if (lower === 'fly.toml') return [hint('fly', 'fly.toml')];
  if (lower === 'render.yaml') return [hint('render', 'render.yaml')];
  if (lower === 'railway.json' || lower === 'railway.toml') return [hint('railway', name)];
  if (lower === 'procfile') return [hint('heroku', 'Procfile')];
  if (lower === 'app.yaml' && /^\s*runtime\s*:/m.test(content)) return [hint('app-engine', 'app.yaml')];
  return [];
}

export function extractNodeVersionFile(file: string, name: string, content: string): Finding[] {
  const lower = name.toLowerCase();
  let version: string | undefined;
  if (lower === '.nvmrc' || lower === '.node-version') {
    version = /^v?(\d+)/.exec(content.trim())?.[1];
  } else if (lower === '.tool-versions') {
    version = /^nodejs\s+v?(\d+)/m.exec(content)?.[1];
  }
  return version
    ? [{ component: 'runtime:node', kind: 'version-file', file, method: 'config', strength: 0.6, note: `${name} pins Node ${version}`, attrs: { version } }]
    : [];
}

export const LOCKFILES: Record<string, string> = {
  'package-lock.json': 'npm', 'npm-shrinkwrap.json': 'npm', 'yarn.lock': 'yarn', 'pnpm-lock.yaml': 'pnpm', 'bun.lockb': 'bun', 'bun.lock': 'bun',
};

export const LANGUAGE_BY_EXT: Record<string, string> = {
  '.ts': 'TypeScript', '.tsx': 'TypeScript', '.mts': 'TypeScript', '.cts': 'TypeScript',
  '.js': 'JavaScript', '.jsx': 'JavaScript', '.mjs': 'JavaScript', '.cjs': 'JavaScript',
  '.py': 'Python', '.go': 'Go', '.java': 'Java', '.kt': 'Kotlin', '.rb': 'Ruby', '.php': 'PHP', '.rs': 'Rust', '.cs': '.NET',
};
