import fs from 'node:fs/promises';
import path from 'node:path';

export type FileMap = Record<string, string>;

/** Writes a map of relative path -> content under `dir`, creating folders as needed. */
export async function writeFiles(dir: string, files: FileMap): Promise<void> {
  for (const [rel, content] of Object.entries(files)) {
    const target = path.join(dir, rel);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content);
  }
}

const pkg = (o: object) => JSON.stringify(o, null, 2);

/** NestJS + Prisma/Postgres + BullMQ worker + Redis; Dockerfile and compose present. */
export const nestPrismaPostgres: FileMap = {
  'package.json': pkg({
    name: 'orders-api', engines: { node: '>=20' },
    dependencies: { '@nestjs/core': '^10', '@nestjs/common': '^10', '@prisma/client': '^5', bullmq: '^5', ioredis: '^5' },
    devDependencies: { prisma: '^5', jest: '^29' },
  }),
  'prisma/schema.prisma': 'datasource db {\n  provider = "postgresql"\n  url = env("DATABASE_URL")\n}\nmodel Order { id Int @id\n items Item[] }\nmodel Item { id Int @id\n order Order @relation(fields:[orderId], references:[id])\n orderId Int @@index([orderId]) }\nmodel User { id Int @id }\n',
  'src/main.ts': "import { NestFactory } from '@nestjs/core';\nimport { AppModule } from './app.module';\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();\n",
  'src/orders/orders.controller.ts': "import { Controller, Get, Post, Delete } from '@nestjs/common';\n@Controller('orders')\nexport class OrdersController {\n  @Get() list() {}\n  @Post() create() {}\n  @Delete(':id') remove() {}\n}\n",
  'src/jobs/email.worker.ts': "import { Worker } from 'bullmq';\nnew Worker('email', async (job) => {});\n",
  'src/cache.ts': "import Redis from 'ioredis';\nexport const redis = new Redis(process.env.REDIS_URL);\n",
  'Dockerfile': 'FROM node:20-alpine\nWORKDIR /app\nEXPOSE 3000\nCMD ["node","dist/main.js"]\n',
  'docker-compose.yml': 'services:\n  db:\n    image: postgres:16\n  cache:\n    image: redis:7\n',
  '.env': 'DATABASE_URL=postgresql://user:SuperSecretPw@db.internal:5432/orders\nREDIS_URL=redis://:AnotherSecret@cache:6379\n',
};

/** Express + Mongoose declared only in package.json/imports (no .env, no compose). */
export const expressMongooseDepsOnly: FileMap = {
  'package.json': pkg({ name: 'blog', dependencies: { express: '^4', mongoose: '^8' } }),
  'src/index.ts': "import express from 'express';\nimport mongoose from 'mongoose';\nconst app = express();\napp.get('/posts', (req, res) => res.json([]));\napp.post('/posts', (req, res) => res.json({}));\nmongoose.connect(process.env.MONGO_URL!);\napp.listen(8080);\n",
};

/** Next.js app router + Prisma on MySQL. */
export const nextFullstackPrisma: FileMap = {
  'package.json': pkg({ name: 'shop', dependencies: { next: '14', react: '18', '@prisma/client': '^5' } }),
  'prisma/schema.prisma': 'datasource db {\n  provider = "mysql"\n  url = env("DATABASE_URL")\n}\nmodel Product { id Int @id }\n',
  'src/app/page.tsx': "export default function Page() { return <main>hi</main>; }\n",
  'src/app/api/products/route.ts': "export async function GET() { return Response.json([]); }\nexport async function POST() { return Response.json({}); }\n",
  'src/app/api/health/route.ts': "export const GET = () => new Response('ok');\n",
};

/** Fastify + Drizzle on MySQL (dialect from drizzle.config.ts and the import subpath). */
export const fastifyDrizzleMysql: FileMap = {
  'package.json': pkg({ name: 'events', dependencies: { fastify: '^4', 'drizzle-orm': '^0.30', mysql2: '^3' } }),
  'drizzle.config.ts': "export default { dialect: 'mysql', schema: './src/schema.ts' };\n",
  'src/db.ts': "import { drizzle } from 'drizzle-orm/mysql2';\nimport mysql from 'mysql2/promise';\nexport const db = drizzle(mysql.createPool({}));\n",
  'src/server.ts': "import Fastify from 'fastify';\nconst app = Fastify();\napp.get('/events', async () => []);\napp.post('/events', async () => ({}));\napp.listen({ port: 4000 });\n",
};

/** pnpm monorepo: web (Next), api (Express + shared db package), worker (BullMQ + shared db package). */
export const monorepo: FileMap = {
  'package.json': pkg({ name: 'acme', private: true, workspaces: ['apps/*', 'packages/*'], devDependencies: { typescript: '^5' } }),
  'pnpm-workspace.yaml': "packages:\n  - 'apps/*'\n  - 'packages/*'\n",
  'pnpm-lock.yaml': 'lockfileVersion: 9\n',
  '.env': 'DATABASE_URL=postgres://u:p@localhost/acme\n',
  'apps/web/package.json': pkg({ name: '@acme/web', dependencies: { next: '14', react: '18' } }),
  'apps/web/src/app/page.tsx': "export default function P() { return null; }\n",
  'apps/api/package.json': pkg({ name: '@acme/api', dependencies: { express: '^4', '@acme/db': 'workspace:*' } }),
  'apps/api/src/index.ts': "import express from 'express';\nimport { prisma } from '@acme/db';\nconst app = express();\napp.get('/users', (req, res) => res.json([]));\napp.listen(3001);\n",
  'apps/worker/package.json': pkg({ name: '@acme/worker', dependencies: { bullmq: '^5', '@acme/db': 'workspace:*' } }),
  'apps/worker/src/index.ts': "import { Worker } from 'bullmq';\nnew Worker('jobs', async () => {});\n",
  'packages/db/package.json': pkg({ name: '@acme/db', dependencies: { '@prisma/client': '^5', pg: '^8' } }),
  'packages/db/prisma/schema.prisma': 'datasource db {\n  provider = "postgresql"\n  url = env("DATABASE_URL")\n}\nmodel User { id Int @id }\n',
  'packages/db/src/index.ts': "import { PrismaClient } from '@prisma/client';\nexport const prisma = new PrismaClient();\n",
};

/** Serverless Framework + DynamoDB + an Express app wrapped for Lambda. */
export const serverless: FileMap = {
  'package.json': pkg({ name: 'lambda-api', dependencies: { express: '^4', 'serverless-http': '^3', '@aws-sdk/client-dynamodb': '^3' } }),
  'serverless.yml': 'service: lambda-api\nprovider:\n  name: aws\nfunctions:\n  api:\n    handler: src/handler.api\n  cron:\n    handler: src/handler.cron\n',
  'src/handler.ts': "import serverless from 'serverless-http';\nimport express from 'express';\nimport { DynamoDBClient } from '@aws-sdk/client-dynamodb';\nconst app = express();\nexport const api = serverless(app);\n",
};

/** Background worker only: no HTTP framework. */
export const workerOnly: FileMap = {
  'package.json': pkg({ name: 'mailer', dependencies: { bullmq: '^5', ioredis: '^5', pg: '^8' } }),
  'src/worker.ts': "import { Worker } from 'bullmq';\nimport { Pool } from 'pg';\nnew Worker('mail', async () => {});\n",
};

/** SPA with no server. */
export const frontendOnly: FileMap = {
  'package.json': pkg({ name: 'landing', dependencies: { react: '18', 'react-dom': '18' }, devDependencies: { vite: '^5' } }),
  'src/main.tsx': "import React from 'react';\nexport const x = 1;\n",
};

/** Several unrelated server frameworks in one package. */
export const ambiguousMixed: FileMap = {
  'package.json': pkg({ name: 'legacy', dependencies: { express: '^4', fastify: '^4', koa: '^2' } }),
  'src/a.ts': "import express from 'express';\nexpress();\n",
  'src/b.ts': "import Fastify from 'fastify';\nFastify();\n",
  'src/c.ts': "import Koa from 'koa';\nnew Koa();\n",
};

/** Only compiled output; the source repository is missing. */
export const compiledOnly: FileMap = {
  'dist/index.js': "const express = require('express');\nconst app = express();\napp.listen(3000);\n",
  'dist/db.js': "const { Pool } = require('pg');\n",
};

/** Broken package.json next to valid source. */
export const brokenPackageJson: FileMap = {
  'package.json': '{ "name": "broken", "dependencies": { "express": ',
  'src/index.ts': "import express from 'express';\nexpress().listen(3000);\n",
};

/** A Python service: outside the supported runtime. */
export const pythonService: FileMap = {
  'requirements.txt': 'flask\npsycopg2\n',
  'app.py': "from flask import Flask\napp = Flask(__name__)\n",
  'Dockerfile': 'FROM python:3.12\nEXPOSE 5000\n',
};

/** Prisma says MySQL, .env says Postgres. */
export const conflictingDatabase: FileMap = {
  'package.json': pkg({ name: 'conflict', dependencies: { express: '^4', '@prisma/client': '^5' } }),
  'prisma/schema.prisma': 'datasource db {\n  provider = "mysql"\n  url = env("DATABASE_URL")\n}\nmodel A { id Int @id }\n',
  '.env': 'DATABASE_URL=postgresql://u:p@h/db\n',
  'src/index.ts': "import express from 'express';\nexpress();\n",
};

export const ALL_FIXTURES: Record<string, FileMap> = {
  nestPrismaPostgres, expressMongooseDepsOnly, nextFullstackPrisma, fastifyDrizzleMysql, monorepo, serverless,
  workerOnly, frontendOnly, ambiguousMixed, compiledOnly, brokenPackageJson, pythonService, conflictingDatabase,
};
