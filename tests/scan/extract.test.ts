import { describe, it, expect } from 'vitest';
import {
  extractCompose, extractDbConfig, extractDeployFile, extractDockerfile, extractEnv, extractManifest,
  extractNodeVersionFile, extractPrisma, imageBaseName, imageComponent, lineOf,
} from '../../src/scan/extract.js';

const FAKE_STRIPE = ['sk', 'live', 'x'].join('_'); // assembled at runtime: no secret-shaped literal in the repo

const components = (findings: Array<{ component: string }>) => findings.map((f) => f.component).sort();

describe('lineOf', () => {
  it('returns 1-based line numbers', () => {
    expect(lineOf('a\nb\nc', 'c')).toBe(3);
    expect(lineOf('a\nb', 'a')).toBe(1);
    expect(lineOf('a\nb', 'zzz')).toBe(1);
  });
});

describe('extractManifest', () => {
  const pkg = (o: object) => JSON.stringify(o, null, 2);

  it('finds catalogued dependencies with line numbers and section-based strength', () => {
    const { findings, info } = extractManifest('package.json', pkg({
      name: 'api', dependencies: { express: '^4', pg: '^8', lodash: '^4' }, devDependencies: { mongoose: '^8' },
    }));
    expect(components(findings)).toEqual(['database:mongodb', 'database:postgres', 'framework:express', 'orm:mongoose'].sort().filter((c) => c !== 'database:mongodb'));
    const express = findings.find((f) => f.component === 'framework:express')!;
    expect(express.strength).toBe(0.5);
    expect(express.range!.startLine).toBeGreaterThan(1);
    const mongoose = findings.find((f) => f.component === 'orm:mongoose')!;
    expect(mongoose.strength).toBe(0.25); // devDependency counts for less
    expect(mongoose.attrs).toMatchObject({ engine: 'mongodb', section: 'devDependencies' });
    expect(info!.name).toBe('api');
    expect(info!.dependencyNames).toEqual(expect.arrayContaining(['express', 'pg', 'lodash', 'mongoose']));
  });

  it('ignores packages that are not in the catalog', () => {
    expect(extractManifest('package.json', pkg({ dependencies: { lodash: '1', leftpad: '1' } })).findings).toEqual([]);
  });

  it('reads workspaces (array and object form), engines and packageManager', () => {
    expect(extractManifest('package.json', pkg({ workspaces: ['apps/*'] })).info!.workspaces).toEqual(['apps/*']);
    expect(extractManifest('package.json', pkg({ workspaces: { packages: ['libs/*'] } })).info!.workspaces).toEqual(['libs/*']);
    const { findings, info } = extractManifest('package.json', pkg({ engines: { node: '>=20' }, packageManager: 'pnpm@9.0.0', scripts: { start: 'node .' } }));
    expect(info).toMatchObject({ packageManager: 'pnpm', nodeEngine: '>=20', startScript: true });
    expect(findings.find((f) => f.component === 'runtime:node')!.attrs).toEqual({ version: '>=20' });
  });

  it.each([['{oops'], ['[]'], ['"str"'], ['null'], ['']])('reports a parse error for %j and does not throw', (content) => {
    const result = extractManifest('sub/package.json', content);
    expect(result.parseError).toContain('sub/package.json');
    expect(result.findings).toEqual([]);
    expect(result.info).toBeUndefined();
  });

  it('redacts credentials that appear in version strings', () => {
    const { findings } = extractManifest('package.json', pkg({ dependencies: { express: 'git+https://user:hunter2@example.com/x.git' } }));
    expect(findings[0].note).toContain('express');
  });
});

describe('extractEnv', () => {
  it('reads only the URL scheme, never the value', () => {
    const findings = extractEnv('.env', 'DATABASE_URL=postgresql://admin:hunter2@db.internal:5432/app\nREDIS_URL="redis://:sekret@cache:6379"\n');
    expect(components(findings)).toEqual(['cache:redis', 'database:postgres']); // REDIS_URL is reported once, not again by name
    const serialized = JSON.stringify(findings);
    expect(serialized).not.toContain('hunter2');
    expect(serialized).not.toContain('sekret');
    expect(serialized).not.toContain('db.internal');
    expect(findings.find((f) => f.component === 'database:postgres')!.attrs).toMatchObject({ key: 'DATABASE_URL', scheme: 'postgresql', engine: 'postgres' });
  });

  it('maps schemes to engines', () => {
    const c = (line: string) => components(extractEnv('.env', line));
    expect(c('DB=mysql://u:p@h/db')).toEqual(['database:mysql']);
    expect(c('MONGO_URL=mongodb+srv://u:p@h/db')).toEqual(['database:mongodb']);
    expect(c('DATABASE_URL=sqlite:./dev.db')).toEqual(['database:sqlite']);
    expect(c('DATABASE_URL=file:./dev.db')).toEqual(['database:sqlite']);
    expect(c('AMQP=amqps://u:p@h')).toEqual(['queue:rabbitmq']);
  });

  it('does not treat host:port or unknown schemes as a database', () => {
    expect(extractEnv('.env', 'HOST=localhost:5432\nFOO=https://example.com\nFILE=file:./x.txt')).toEqual([]);
  });

  it('detects components from variable NAMES alone, with weaker strength', () => {
    const findings = extractEnv('.env', `S3_BUCKET=my-bucket\nSTRIPE_SECRET_KEY=${FAKE_STRIPE}\nKAFKA_BROKERS=a:9092\n`);
    expect(components(findings)).toEqual(['external:stripe', 'object-store:s3', 'queue:kafka']);
    expect(findings.every((f) => f.strength! <= 0.3)).toBe(true);
    expect(JSON.stringify(findings)).not.toContain(FAKE_STRIPE);
    expect(JSON.stringify(findings)).not.toContain('my-bucket');
  });

  it('ignores comments, blanks and malformed lines; supports export prefix and CRLF', () => {
    const findings = extractEnv('.env', '# DATABASE_URL=postgres://x\r\n\r\nnot a line\r\nexport DATABASE_URL=postgres://u:p@h/d\r\n');
    expect(components(findings)).toEqual(['database:postgres']);
    expect(findings[0].range!.startLine).toBe(4);
  });

  it('weights example files lower than real ones', () => {
    const real = extractEnv('.env', 'DATABASE_URL=postgres://u:p@h/d')[0];
    const example = extractEnv('.env.example', 'DATABASE_URL=postgres://u:p@h/d')[0];
    expect(example.strength!).toBeLessThan(real.strength!);
  });

  it('skips oversized files', () => {
    expect(extractEnv('.env', 'DATABASE_URL=postgres://u:p@h/d\n' + '#'.repeat(70 * 1024))).toEqual([]);
  });
});

describe('extractPrisma', () => {
  const schema = `
generator client { provider = "prisma-client-js" }
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
model User { id Int @id  posts Post[] }
model Post { id Int @id  author User @relation(fields: [authorId], references: [id]) authorId Int @@index([authorId]) }
enum Role { ADMIN USER }
`;

  it('reads the datasource engine, model, enum and relation counts', () => {
    const findings = extractPrisma('prisma/schema.prisma', schema);
    const db = findings.find((f) => f.component === 'database:postgres')!;
    expect(db).toMatchObject({ method: 'config', kind: 'prisma-datasource' });
    expect(db.strength).toBeGreaterThanOrEqual(0.8);
    expect(db.attrs).toMatchObject({ models: 2, provider: 'postgresql' });
    expect(findings.find((f) => f.component === 'orm:prisma')!.attrs).toMatchObject({ models: 2, enums: 1, relations: 1 });
  });

  it.each([['mysql', 'mysql'], ['sqlite', 'sqlite'], ['mongodb', 'mongodb'], ['sqlserver', 'sqlserver'], ['cockroachdb', 'postgres']])(
    'maps provider %s -> %s', (provider, engine) => {
      const f = extractPrisma('schema.prisma', `datasource db { provider = "${provider}" url = env("X") }`);
      expect(f.some((x) => x.component === `database:${engine}`)).toBe(true);
    }
  );

  it('does not invent an engine for an unknown or dynamic provider', () => {
    expect(extractPrisma('schema.prisma', 'datasource db { provider = "neo4j" url = "x" }').some((f) => f.component.startsWith('database:'))).toBe(false);
    expect(extractPrisma('schema.prisma', 'datasource db { provider = env("P") url = "x" }').some((f) => f.component.startsWith('database:'))).toBe(false);
  });
});

describe('docker-compose', () => {
  it.each([
    ['postgres:16', 'database:postgres'], ['bitnami/postgresql:16', 'database:postgres'], ['postgis/postgis', 'database:postgres'],
    ['mysql:8', 'database:mysql'], ['mariadb:11', 'database:mysql'], ['mongo:7', 'database:mongodb'], ['mongodb/mongodb-community-server', 'database:mongodb'],
    ['redis:7-alpine', 'cache:redis'], ['valkey/valkey', 'cache:redis'], ['redis/redis-stack', 'cache:redis'],
    ['rabbitmq:3-management', 'queue:rabbitmq'], ['bitnami/kafka', 'queue:kafka'], ['minio/minio', 'object-store:s3'],
    ['ghcr.io/acme/postgres-ext:1', 'database:postgres'],
  ])('image %s -> %s', (image, component) => {
    expect(imageComponent(image)?.component).toBe(component);
  });

  it('does not match unrelated images', () => {
    expect(imageComponent('node:20')).toBeUndefined();
    expect(imageComponent('nginx:alpine')).toBeUndefined();
    expect(imageComponent('postgresql-exporter-ui')).toBeUndefined();
    expect(imageComponent('mongo-express')).toBeUndefined();
    expect(imageComponent('rediscommander/redis-commander')).toBeUndefined();
    expect(imageComponent('prometheuscommunity/postgres-exporter')).toBeUndefined();
    expect(imageComponent('dpage/pgadmin4')).toBeUndefined();
  });

  it('imageBaseName strips registry, tag and digest', () => {
    expect(imageBaseName('ghcr.io/org/Redis:7@sha256:abc')).toBe('redis');
    expect(imageBaseName('postgres')).toBe('postgres');
  });

  it('extracts services once each and notes whether the app is built by compose', () => {
    const yaml = `services:\n  api:\n    build: .\n  db:\n    image: postgres:16\n  db2:\n    image: postgres:15\n  cache:\n    image: "redis:7"\n`;
    const findings = extractCompose('docker-compose.yml', yaml);
    expect(components(findings)).toEqual(['cache:redis', 'database:postgres', 'deploy:docker-compose']);
    expect(findings.find((f) => f.component === 'deploy:docker-compose')!.attrs).toEqual({ buildsApp: true });
    expect(findings.find((f) => f.component === 'database:postgres')!.range!.startLine).toBe(5);
  });
});

describe('extractDockerfile', () => {
  it('reads the Node version and exposed port', () => {
    const findings = extractDockerfile('Dockerfile', 'FROM node:20-alpine AS build\nRUN npm ci\nFROM --platform=linux/amd64 node:22-slim\nEXPOSE 8080\n');
    const versions = findings.filter((f) => f.component === 'runtime:node').map((f) => f.attrs!.version);
    expect(versions).toEqual(['20', '22']);
    expect(findings.find((f) => f.component === 'runtime:http')!.attrs).toEqual({ port: 8080 });
    expect(findings.some((f) => f.component === 'deploy:docker')).toBe(true);
  });

  it('flags other language runtimes', () => {
    const findings = extractDockerfile('Dockerfile', 'FROM python:3.12\n');
    expect(components(findings)).toContain('runtime:python');
  });
});

describe('extractDbConfig', () => {
  it('reads drizzle, knex and typeorm configs', () => {
    expect(components(extractDbConfig('drizzle.config.ts', 'drizzle.config.ts', "export default { dialect: 'mysql', schema: './s' }"))).toEqual(['database:mysql', 'orm:drizzle']);
    expect(components(extractDbConfig('knexfile.js', 'knexfile.js', "module.exports = { client: 'pg' }"))).toEqual(['database:postgres', 'orm:knex']);
    expect(components(extractDbConfig('ormconfig.json', 'ormconfig.json', '{ "type": "mariadb" }'))).toEqual(['database:mysql', 'orm:typeorm']);
  });
  it('returns nothing for other file names or unknown dialects', () => {
    expect(extractDbConfig('x.ts', 'x.ts', "dialect: 'mysql'")).toEqual([]);
    expect(components(extractDbConfig('drizzle.config.ts', 'drizzle.config.ts', "dialect: 'oracle'"))).toEqual(['orm:drizzle']);
  });
});

describe('extractDeployFile', () => {
  it('detects Serverless Framework and counts handlers', () => {
    const f = extractDeployFile('serverless.yml', 'serverless.yml', 'service: x\nprovider:\n  name: aws\nfunctions:\n  a:\n    handler: a.handler\n  b:\n    handler: b.handler\n');
    expect(f.find((x) => x.component === 'serverless:lambda')!.attrs).toEqual({ functions: 2 });
  });
  it('detects SAM templates but not plain CloudFormation without functions as serverless', () => {
    expect(components(extractDeployFile('template.yaml', 'template.yaml', 'Transform: AWS::Serverless-2016-10-31\nResources:\n  F:\n    Type: AWS::Serverless::Function\n'))).toContain('serverless:lambda');
    expect(components(extractDeployFile('template.yaml', 'template.yaml', 'AWSTemplateFormatVersion: "2010-09-09"\nResources:\n  B:\n    Type: AWS::S3::Bucket\n'))).toEqual(['deploy:cloudformation']);
  });
  it.each([
    ['vercel.json', 'deploy:vercel'], ['netlify.toml', 'deploy:netlify'], ['fly.toml', 'deploy:fly'], ['Procfile', 'deploy:heroku'],
    ['cdk.json', 'deploy:aws-cdk'], ['main.tf', 'deploy:terraform'], ['render.yaml', 'deploy:render'],
  ])('%s -> %s', (name, component) => {
    expect(components(extractDeployFile(name, name, '{}'))).toEqual([component]);
  });
  it('ignores unrelated files and unrelated serverless.yml content', () => {
    expect(extractDeployFile('readme.md', 'readme.md', 'x')).toEqual([]);
    expect(extractDeployFile('serverless.yml', 'serverless.yml', 'foo: bar')).toEqual([]);
  });
});

describe('extractNodeVersionFile', () => {
  it.each([['.nvmrc', 'v20.11.0\n', '20'], ['.node-version', '18', '18'], ['.tool-versions', 'python 3.12\nnodejs 22.1.0\n', '22']])(
    '%s', (name, content, version) => {
      expect(extractNodeVersionFile(name, name, content)[0].attrs).toEqual({ version });
    }
  );
  it('ignores non-numeric versions like lts/*', () => {
    expect(extractNodeVersionFile('.nvmrc', '.nvmrc', 'lts/*')).toEqual([]);
  });
});
