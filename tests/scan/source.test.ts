import { describe, it, expect } from 'vitest';
import {
  extractSourceFacts, factsToFindings, looksMinified, nextRouteCount, worthParsing, type SourceFacts,
} from '../../src/scan/source.js';

const facts = (code: string): SourceFacts => extractSourceFacts(code).facts;
const modules = (code: string) => facts(code).modules.map((m) => m.name);
const calls = (code: string) => facts(code).calls.map((c) => `${c.component}:${c.kind}`);

describe('module detection', () => {
  it('finds ES imports, require, dynamic import, and re-exported subpaths with line numbers', () => {
    const code = [
      "import express from 'express';",
      "const pg = require('pg');",
      "const { Pool } = require(\"mysql2\");",
      "const s3 = await import('@aws-sdk/client-s3');",
      "import { x } from '@nestjs/core/some/deep';",
    ].join('\n');
    const result = facts(code).modules;
    expect(result.map((m) => m.name)).toEqual(['express', 'pg', 'mysql2', '@aws-sdk/client-s3', '@nestjs/core/some/deep']);
    expect(result.map((m) => m.line)).toEqual([1, 2, 3, 4, 5]);
  });

  it('ignores relative, absolute and node: specifiers', () => {
    expect(modules("import a from './a'; import b from '../b'; import c from 'node:fs'; import d from '/abs';")).toEqual([]);
  });

  it('ignores type-only imports (they do not exist at runtime)', () => {
    expect(modules("import type { Request } from 'express'; import { type A, type B } from 'fastify';")).toEqual([]);
    expect(modules("import { Router } from 'express';")).toEqual(['express']);
  });

  it('does not treat a variable named require or a non-literal argument as a module', () => {
    expect(modules('const name = "express"; require(name);')).toEqual([]);
  });
});

describe('application bootstrap and listeners', () => {
  it('detects Express, Fastify, Koa, Hono and Nest bootstrap calls', () => {
    expect(calls("import express from 'express'; const app = express();")).toContain('framework:express:app-bootstrap');
    expect(calls("import Fastify from 'fastify'; const app = Fastify({ logger: true });")).toContain('framework:fastify:app-bootstrap');
    expect(calls("import Koa from 'koa'; const app = new Koa();")).toContain('framework:koa:app-bootstrap');
    expect(calls("import { Hono } from 'hono'; const app = new Hono();")).toContain('framework:hono:app-bootstrap');
    expect(calls("import { NestFactory } from '@nestjs/core'; NestFactory.create(AppModule);")).toContain('framework:nestjs:app-bootstrap');
  });

  it('handles renamed imports and CommonJS bindings', () => {
    expect(calls("import ex from 'express'; ex();")).toContain('framework:express:app-bootstrap');
    expect(calls("const e = require('express'); e();")).toContain('framework:express:app-bootstrap');
  });

  it('does not report a bootstrap when the identifier is not bound to the framework', () => {
    expect(calls('function express() {} express();')).toEqual([]);
  });

  it('captures the listen port only for literal numbers', () => {
    const literal = facts("import express from 'express'; express().listen(4000);").calls.find((c) => c.kind === 'listen');
    expect(literal?.attrs).toEqual({ port: 4000 });
    expect(facts('app.listen(process.env.PORT);').calls.find((c) => c.kind === 'listen')).toBeUndefined();
  });
});

describe('queues, workers and jobs', () => {
  it('distinguishes BullMQ consumers from producers', () => {
    const code = "import { Queue, Worker } from 'bullmq'; new Queue('a'); new Worker('a', async () => {});";
    expect(calls(code)).toEqual(expect.arrayContaining(['queue:bullmq:producer', 'queue:bullmq:consumer']));
  });

  it('detects Bull, SQS, Kafka and RabbitMQ usage', () => {
    expect(calls("import Bull from 'bull'; const q = new Bull('x'); q.process(async () => {});")).toEqual(expect.arrayContaining(['queue:bull:producer', 'queue:bull:consumer']));
    expect(calls("import { Consumer } from 'sqs-consumer'; Consumer.create({});")).toContain('queue:sqs:consumer');
    expect(calls("import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs'; new SendMessageCommand({});")).toContain('queue:sqs:producer');
    expect(calls("import { Kafka } from 'kafkajs'; const k = new Kafka({}); k.consumer({}); k.producer();")).toEqual(expect.arrayContaining(['queue:kafka:consumer', 'queue:kafka:producer']));
    expect(calls("import amqp from 'amqplib'; ch.consume('q', cb); ch.sendToQueue('q', b);")).toEqual(expect.arrayContaining(['queue:rabbitmq:consumer', 'queue:rabbitmq:producer']));
  });

  it('does not report a consumer for an unrelated .consume() method', () => {
    expect(calls('stream.consume(); worker.process();')).toEqual([]);
  });

  it('detects scheduled jobs from node-cron, node-schedule, cron and Nest decorators', () => {
    expect(calls("import cron from 'node-cron'; cron.schedule('* * * * *', f);")).toContain('scheduler:cron:cron-job');
    expect(calls("import schedule from 'node-schedule'; schedule.scheduleJob('x', f);")).toContain('scheduler:cron:cron-job');
    expect(calls("import { CronJob } from 'cron'; new CronJob('* * * * *', f);")).toContain('scheduler:cron:cron-job');
    expect(calls("class S { @Cron('45 * * * * *') run() {} }")).toContain('scheduler:cron:cron-job');
  });
});

describe('realtime, caches and clients', () => {
  it('detects WebSocket servers', () => {
    expect(calls("import { Server } from 'socket.io'; new Server(http);")).toContain('realtime:websocket:server');
    expect(calls("import { WebSocketServer } from 'ws'; new WebSocketServer({ port: 1 });")).toContain('realtime:websocket:server');
    expect(calls("import WebSocket from 'ws'; new WebSocket.Server({});")).toContain('realtime:websocket:server');
    expect(calls('@WebSocketGateway() class G {}')).toContain('realtime:websocket:server');
  });

  it('does not treat a WebSocket CLIENT as a server', () => {
    expect(calls("import WebSocket from 'ws'; new WebSocket('wss://x');")).toEqual([]);
  });

  it('detects Redis clients and Prisma / Kysely clients', () => {
    expect(calls("import Redis from 'ioredis'; new Redis();")).toContain('cache:redis:client');
    expect(calls("import { createClient } from 'redis'; createClient();")).toContain('cache:redis:client');
    expect(calls("import { PrismaClient } from '@prisma/client'; new PrismaClient();")).toContain('orm:prisma:client');
    expect(calls("import { Kysely } from 'kysely'; new Kysely({});")).toContain('orm:kysely:client');
  });
});

describe('database dialects', () => {
  it('reads dialect options for TypeORM, Sequelize and Knex only when that ORM is imported', () => {
    const dialects = (code: string) => facts(code).calls.filter((c) => c.kind === 'dialect').map((c) => c.attrs);
    expect(dialects("import { DataSource } from 'typeorm'; new DataSource({ type: 'postgres' });")).toEqual([{ engine: 'postgres', via: 'typeorm' }]);
    expect(dialects("import { Sequelize } from 'sequelize'; new Sequelize({ dialect: 'mysql' });")).toEqual([{ engine: 'mysql', via: 'sequelize' }]);
    expect(dialects("import knex from 'knex'; knex({ client: 'pg' });")).toEqual([{ engine: 'postgres', via: 'knex' }]);
    // same property names in an unrelated file must not be mistaken for a database
    expect(dialects("const cfg = { type: 'postgres', dialect: 'mysql', client: 'pg' };")).toEqual([]);
  });

  it('reads Kysely dialect classes', () => {
    const found = facts("import { Kysely, PostgresDialect } from 'kysely'; new Kysely({ dialect: new PostgresDialect({}) });").calls;
    expect(found.some((c) => c.component === 'database:postgres' && c.attrs?.via === 'kysely')).toBe(true);
  });

  it('infers the Drizzle engine from the import subpath', () => {
    const findings = factsToFindings('db.ts', facts("import { drizzle } from 'drizzle-orm/node-postgres'; import { pgTable } from 'drizzle-orm/pg-core';"));
    expect(findings.filter((f) => f.component === 'database:postgres')).toHaveLength(1);
    expect(factsToFindings('db.ts', facts("import { drizzle } from 'drizzle-orm/mysql2';")).some((f) => f.component === 'database:mysql')).toBe(true);
    expect(factsToFindings('db.ts', facts("import { drizzle } from 'drizzle-orm/better-sqlite3';")).some((f) => f.component === 'database:sqlite')).toBe(true);
  });
});

describe('route counting', () => {
  it('counts Nest decorators', () => {
    expect(facts("class C { @Get() a() {} @Post('x') b() {} @Delete(':id') c() {} }").routes).toBe(3);
  });

  it('counts Express/Fastify/Hono style route registrations on router-like receivers', () => {
    const code = "router.get('/a', h); app.post('/b', mw, h); fastify.put('/c', opts, h); routes.delete('/d', h);";
    expect(facts(code).routes).toBe(4);
  });

  it('does NOT count HTTP client calls or non-path arguments', () => {
    const code = "axios.get('/users', cfg); fetch('/x'); http.get('/y', cb); app.get('title'); app.get(name, h); router.get('/only-one-arg');";
    expect(facts(code).routes).toBe(0);
  });

  it('counts Next.js file-system routes from the path and exports', () => {
    expect(nextRouteCount('src/app/api/users/route.ts', 'export async function GET() {}\nexport const POST = async () => {};')).toBe(2);
    expect(nextRouteCount('app/route.js', 'export default 1')).toBe(1);
    expect(nextRouteCount('pages/api/health.ts', 'export default function handler() {}')).toBe(1);
    expect(nextRouteCount('src/components/Button.tsx', 'export function GET() {}')).toBe(0);
  });
});

describe('robustness', () => {
  it('recovers from small syntax errors and still returns facts', () => {
    const result = extractSourceFacts("import express from 'express';\nconst x = 1 +;\nexpress();");
    expect(result.facts.modules.map((m) => m.name)).toContain('express');
  });

  it('on unrecoverable syntax, falls back to a line-based import scan and reports the failure', () => {
    const result = extractSourceFacts("import express from 'express';\nimport type { X } from 'fastify';\nconst = ;\nconst pg = require('pg');\nimport './local';");
    expect(result.failed).toBe(true);
    expect(result.facts.modules).toEqual([{ name: 'express', line: 1 }, { name: 'pg', line: 4 }]);
  });

  it('reports a total parse failure without throwing', () => {
    const result = extractSourceFacts('\u0000\u0001 <<<< not code {{{{ ((((');
    expect(() => result).not.toThrow();
    expect(result.facts.modules).toEqual([]);
  });

  it('parses TSX, decorators and modern syntax', () => {
    const code = "import React from 'react'; @Injectable() class A { x = <div/>; } const y = a?.b ?? c; export default A;";
    expect(extractSourceFacts(code).failed).toBe(false);
  });

  it('handles an empty file', () => {
    expect(facts('')).toEqual({ modules: [], calls: [], routes: 0 });
  });

  it('pre-filters files that mention no known package', () => {
    expect(worthParsing("const a = 1; console.log('hello');")).toBe(false);
    expect(worthParsing("import express from 'express'")).toBe(true);
    expect(worthParsing('await NestFactory.create(AppModule)')).toBe(true);
  });

  it('recognises minified bundles', () => {
    expect(looksMinified('a'.repeat(50_000))).toBe(true);
    expect(looksMinified('const a = 1;\n'.repeat(5_000))).toBe(false);
    expect(looksMinified('tiny')).toBe(false);
  });
});

describe('factsToFindings', () => {
  it('turns facts into deduplicated, AST-method findings pointing at the right line', () => {
    const code = "import express from 'express';\nimport { Router } from 'express';\nconst app = express();\napp.listen(3000);";
    const findings = factsToFindings('src/main.ts', facts(code));
    const imports = findings.filter((f) => f.kind === 'import');
    expect(imports).toHaveLength(1);
    expect(imports[0]).toMatchObject({ component: 'framework:express', method: 'ast', file: 'src/main.ts', range: { startLine: 1, endLine: 1 } });
    expect(findings.find((f) => f.kind === 'listen')?.attrs).toEqual({ port: 3000 });
  });

  it('never contains source text', () => {
    const findings = factsToFindings('a.ts', facts("const password = 'hunter2'; import express from 'express'; express();"));
    expect(JSON.stringify(findings)).not.toContain('hunter2');
  });
});

describe('listen() ports', () => {
  it('reads Fastify-style option objects and ignores computed ports', () => {
    const port = (code: string) => facts(code).calls.find((c) => c.kind === 'listen')?.attrs?.port;
    expect(port('app.listen({ port: 4000, host: "0.0.0.0" })')).toBe(4000);
    expect(port("app.listen({ 'port': 4001 })")).toBe(4001);
    expect(port('app.listen({ port: Number(process.env.PORT) })')).toBeUndefined();
    expect(port('app.listen(PORT)')).toBeUndefined();
    expect(port('app.listen()')).toBeUndefined();
  });
});

describe('route receivers are tracked by assignment, not only by name', () => {
  it('counts routes on variables created by express(), Router(), express.Router(), Fastify(), new Hono()', () => {
    const code = [
      "import express, { Router } from 'express';",
      "import Fastify from 'fastify';",
      "import { Hono } from 'hono';",
      "const a = express.Router(); a.get('/a', h);",
      "const b = Router(); b.post('/b', h);",
      "const c = Fastify(); c.get('/c', h);",
      "const d = new Hono(); d.get('/d', h);",
      "const e = express(); e.put('/e', h);",
    ].join('\n');
    expect(facts(code).routes).toBe(5);
  });

  it('does not count HTTP clients or middleware factories', () => {
    const code = [
      "import express, { json } from 'express';",
      "import axios from 'axios';",
      "const client = axios.create(); client.get('/x', cfg);",
      "const parser = json(); parser.get('/y', h);",
      "const thing = express.json(); thing.get('/z', h);",
    ].join('\n');
    expect(facts(code).routes).toBe(0);
  });

  it('understands CommonJS router creation', () => {
    expect(facts("const express = require('express'); const r = express.Router(); r.get('/x', h); r.post('/y', h);").routes).toBe(2);
  });
});
