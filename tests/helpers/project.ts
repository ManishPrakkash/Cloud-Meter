import fs from 'node:fs/promises';
import path from 'node:path';

export interface FixtureOptions {
  deps?: Record<string, string>;
  env?: string;
  files?: Record<string, string>;
}

/** Writes a small but real backend project to disk so detection runs on actual files. */
export async function writeProject(dir: string, options: FixtureOptions = {}): Promise<void> {
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(
    path.join(dir, 'package.json'),
    JSON.stringify({ name: 'fixture-app', version: '1.0.0', dependencies: options.deps ?? {} }, null, 2)
  );
  if (options.env !== undefined) {
    await fs.writeFile(path.join(dir, '.env'), options.env);
  }
  for (const [name, content] of Object.entries(options.files ?? {})) {
    const target = path.join(dir, name);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content);
  }
}

/** Express + Prisma + PostgreSQL: the common "API with a relational database" shape. */
export function expressPrismaPostgres(): FixtureOptions {
  return {
    deps: { express: '^4.19.0', '@prisma/client': '^5.0.0' },
    env: 'DATABASE_URL=postgresql://user:pw@localhost:5432/app\n',
    files: {
      'src/index.ts': "import express from 'express';\nconst app = express();\napp.listen(3000);\n",
    },
  };
}

/** Express only, no database: exercises the "stateless API" path. */
export function expressOnly(): FixtureOptions {
  return {
    deps: { express: '^4.19.0' },
    files: { 'src/index.ts': "import express from 'express';\nconst app = express();\napp.listen(3000);\n" },
  };
}

/** Express + Mongoose + MongoDB. */
export function expressMongo(): FixtureOptions {
  return {
    deps: { express: '^4.19.0', mongoose: '^8.0.0' },
    env: 'MONGO_URL=mongodb://localhost:27017/app\n',
    files: { 'src/index.ts': "import express from 'express';\nconst app = express();\napp.listen(3000);\n" },
  };
}
