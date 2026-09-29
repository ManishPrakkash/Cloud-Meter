/**
 * Data-driven knowledge of what technologies exist and how they show up in a codebase.
 * Adding a technology means adding a row here; detection logic never changes.
 */

export type Category =
  | 'framework' | 'frontend' | 'orm' | 'db-driver' | 'cache' | 'queue' | 'scheduler'
  | 'storage' | 'realtime' | 'api' | 'external' | 'serverless';

export interface Tech {
  /** Component id used in evidence and nodes, e.g. "framework:express", "database:postgres". */
  component: string;
  category: Category;
  /** Database engine implied by this package (drivers and ODMs). */
  engine?: string;
  /** Extra hint recorded on the finding (e.g. "consumer" for sqs-consumer). */
  role?: string;
}

const t = (component: string, category: Category, extra: Partial<Tech> = {}): Tech => ({ component, category, ...extra });

/** npm package name -> technology. Scoped packages use their full name; subpaths are stripped before lookup. */
export const PACKAGES: Record<string, Tech> = {
  // --- HTTP frameworks (deployable servers)
  express: t('framework:express', 'framework'),
  fastify: t('framework:fastify', 'framework'),
  koa: t('framework:koa', 'framework'),
  hono: t('framework:hono', 'framework'),
  '@nestjs/core': t('framework:nestjs', 'framework'),
  next: t('framework:nextjs', 'framework'),
  '@remix-run/node': t('framework:remix', 'framework'),
  '@remix-run/serve': t('framework:remix', 'framework'),
  nuxt: t('framework:nuxt', 'framework'),
  '@sveltejs/kit': t('framework:sveltekit', 'framework'),
  '@hapi/hapi': t('framework:hapi', 'framework'),
  restify: t('framework:restify', 'framework'),
  '@adonisjs/core': t('framework:adonis', 'framework'),

  // --- Front-end only (static hosting candidates)
  react: t('frontend:react', 'frontend'),
  'react-scripts': t('frontend:react', 'frontend'),
  vue: t('frontend:vue', 'frontend'),
  '@angular/core': t('frontend:angular', 'frontend'),
  svelte: t('frontend:svelte', 'frontend'),

  // --- API styles
  graphql: t('api:graphql', 'api'),
  '@apollo/server': t('api:graphql', 'api'),
  'apollo-server': t('api:graphql', 'api'),
  'graphql-yoga': t('api:graphql', 'api'),
  '@nestjs/graphql': t('api:graphql', 'api'),
  '@grpc/grpc-js': t('api:grpc', 'api'),
  '@trpc/server': t('api:trpc', 'api'),

  // --- ORMs / query builders
  '@prisma/client': t('orm:prisma', 'orm'),
  'drizzle-orm': t('orm:drizzle', 'orm'),
  kysely: t('orm:kysely', 'orm'),
  typeorm: t('orm:typeorm', 'orm'),
  '@nestjs/typeorm': t('orm:typeorm', 'orm'),
  sequelize: t('orm:sequelize', 'orm'),
  '@nestjs/sequelize': t('orm:sequelize', 'orm'),
  mongoose: t('orm:mongoose', 'orm', { engine: 'mongodb' }),
  '@nestjs/mongoose': t('orm:mongoose', 'orm', { engine: 'mongodb' }),
  '@mikro-orm/core': t('orm:mikro-orm', 'orm'),
  knex: t('orm:knex', 'orm'),
  objection: t('orm:objection', 'orm'),

  // --- Database drivers
  pg: t('database:postgres', 'db-driver', { engine: 'postgres' }),
  'pg-promise': t('database:postgres', 'db-driver', { engine: 'postgres' }),
  postgres: t('database:postgres', 'db-driver', { engine: 'postgres' }),
  '@neondatabase/serverless': t('database:postgres', 'db-driver', { engine: 'postgres' }),
  '@vercel/postgres': t('database:postgres', 'db-driver', { engine: 'postgres' }),
  mysql2: t('database:mysql', 'db-driver', { engine: 'mysql' }),
  mysql: t('database:mysql', 'db-driver', { engine: 'mysql' }),
  mariadb: t('database:mysql', 'db-driver', { engine: 'mysql' }),
  '@planetscale/database': t('database:mysql', 'db-driver', { engine: 'mysql' }),
  mongodb: t('database:mongodb', 'db-driver', { engine: 'mongodb' }),
  'better-sqlite3': t('database:sqlite', 'db-driver', { engine: 'sqlite' }),
  sqlite3: t('database:sqlite', 'db-driver', { engine: 'sqlite' }),
  '@libsql/client': t('database:sqlite', 'db-driver', { engine: 'sqlite' }),
  mssql: t('database:sqlserver', 'db-driver', { engine: 'sqlserver' }),
  tedious: t('database:sqlserver', 'db-driver', { engine: 'sqlserver' }),
  '@aws-sdk/client-dynamodb': t('database:dynamodb', 'db-driver', { engine: 'dynamodb' }),
  '@aws-sdk/lib-dynamodb': t('database:dynamodb', 'db-driver', { engine: 'dynamodb' }),
  dynamoose: t('database:dynamodb', 'db-driver', { engine: 'dynamodb' }),
  '@elastic/elasticsearch': t('database:elasticsearch', 'db-driver', { engine: 'elasticsearch' }),
  '@opensearch-project/opensearch': t('database:opensearch', 'db-driver', { engine: 'opensearch' }),

  // --- Cache / sessions
  ioredis: t('cache:redis', 'cache'),
  redis: t('cache:redis', 'cache'),
  '@redis/client': t('cache:redis', 'cache'),
  '@upstash/redis': t('cache:redis', 'cache'),
  'connect-redis': t('cache:redis', 'cache'),
  memcached: t('cache:memcached', 'cache'),
  memjs: t('cache:memcached', 'cache'),
  '@nestjs/cache-manager': t('cache:in-process', 'cache'),
  'cache-manager': t('cache:in-process', 'cache'),
  'node-cache': t('cache:in-process', 'cache'),
  'lru-cache': t('cache:in-process', 'cache'),

  // --- Queues / messaging
  bullmq: t('queue:bullmq', 'queue'),
  '@nestjs/bullmq': t('queue:bullmq', 'queue'),
  bull: t('queue:bull', 'queue'),
  '@nestjs/bull': t('queue:bull', 'queue'),
  'bee-queue': t('queue:bee-queue', 'queue'),
  agenda: t('queue:agenda', 'queue'),
  '@aws-sdk/client-sqs': t('queue:sqs', 'queue'),
  'sqs-consumer': t('queue:sqs', 'queue', { role: 'consumer' }),
  amqplib: t('queue:rabbitmq', 'queue'),
  'amqp-connection-manager': t('queue:rabbitmq', 'queue'),
  kafkajs: t('queue:kafka', 'queue'),
  '@confluentinc/kafka-javascript': t('queue:kafka', 'queue'),
  '@google-cloud/pubsub': t('queue:pubsub', 'queue'),
  '@aws-sdk/client-sns': t('queue:sns', 'queue'),
  '@nestjs/microservices': t('queue:nest-microservices', 'queue'),

  // --- Scheduled work
  'node-cron': t('scheduler:cron', 'scheduler'),
  cron: t('scheduler:cron', 'scheduler'),
  'node-schedule': t('scheduler:cron', 'scheduler'),
  '@nestjs/schedule': t('scheduler:cron', 'scheduler'),

  // --- Object storage / uploads / media
  '@aws-sdk/client-s3': t('object-store:s3', 'storage'),
  '@aws-sdk/lib-storage': t('object-store:s3', 'storage'),
  'aws-sdk': t('object-store:s3', 'storage', { role: 'aws-sdk-v2' }),
  'multer-s3': t('object-store:s3', 'storage'),
  '@google-cloud/storage': t('object-store:gcs', 'storage'),
  multer: t('storage:uploads', 'storage'),
  formidable: t('storage:uploads', 'storage'),
  busboy: t('storage:uploads', 'storage'),
  sharp: t('storage:media-processing', 'storage'),
  'fluent-ffmpeg': t('storage:media-processing', 'storage'),
  puppeteer: t('storage:media-processing', 'storage'),
  playwright: t('storage:media-processing', 'storage'),

  // --- Long-lived connections
  'socket.io': t('realtime:websocket', 'realtime'),
  ws: t('realtime:websocket', 'realtime'),
  '@nestjs/websockets': t('realtime:websocket', 'realtime'),
  uWebSockets: t('realtime:websocket', 'realtime'),

  // --- Serverless
  'serverless-http': t('serverless:lambda', 'serverless'),
  '@vendia/serverless-express': t('serverless:lambda', 'serverless'),
  '@codegenie/serverless-express': t('serverless:lambda', 'serverless'),
  '@types/aws-lambda': t('serverless:lambda', 'serverless'),
  'aws-lambda': t('serverless:lambda', 'serverless'),

  // --- External services
  stripe: t('external:stripe', 'external'),
  '@paypal/checkout-server-sdk': t('external:paypal', 'external'),
  twilio: t('external:twilio', 'external'),
  '@sendgrid/mail': t('external:sendgrid', 'external'),
  nodemailer: t('external:smtp', 'external'),
  '@aws-sdk/client-ses': t('external:ses', 'external'),
  resend: t('external:resend', 'external'),
  openai: t('external:openai', 'external'),
  '@anthropic-ai/sdk': t('external:anthropic', 'external'),
  '@google/genai': t('external:gemini', 'external'),
  '@google/generative-ai': t('external:gemini', 'external'),
  auth0: t('external:auth0', 'external'),
  '@clerk/backend': t('external:clerk', 'external'),
  '@clerk/nextjs': t('external:clerk', 'external'),
  'firebase-admin': t('external:firebase', 'external'),
  '@aws-sdk/client-cognito-identity-provider': t('external:cognito', 'external'),
  '@sentry/node': t('external:sentry', 'external'),
  '@slack/web-api': t('external:slack', 'external'),
};

/** Docker image (repository name without registry/tag) -> component. */
export const IMAGES: Record<string, { component: string; engine?: string }> = {
  postgres: { component: 'database:postgres', engine: 'postgres' },
  postgis: { component: 'database:postgres', engine: 'postgres' },
  pgvector: { component: 'database:postgres', engine: 'postgres' },
  timescaledb: { component: 'database:postgres', engine: 'postgres' },
  mysql: { component: 'database:mysql', engine: 'mysql' },
  mariadb: { component: 'database:mysql', engine: 'mysql' },
  mongo: { component: 'database:mongodb', engine: 'mongodb' },
  redis: { component: 'cache:redis' },
  valkey: { component: 'cache:redis' },
  memcached: { component: 'cache:memcached' },
  rabbitmq: { component: 'queue:rabbitmq' },
  kafka: { component: 'queue:kafka' },
  redpanda: { component: 'queue:kafka' },
  minio: { component: 'object-store:s3' },
  localstack: { component: 'external:localstack' },
  elasticsearch: { component: 'database:elasticsearch', engine: 'elasticsearch' },
  opensearch: { component: 'database:opensearch', engine: 'opensearch' },
  dynamodb_local: { component: 'database:dynamodb', engine: 'dynamodb' },
};

/** URL scheme in an environment value -> component. Only the scheme is ever read; the rest of the value is discarded. */
export const URL_SCHEMES: Record<string, { component: string; engine?: string }> = {
  postgres: { component: 'database:postgres', engine: 'postgres' },
  postgresql: { component: 'database:postgres', engine: 'postgres' },
  mysql: { component: 'database:mysql', engine: 'mysql' },
  mariadb: { component: 'database:mysql', engine: 'mysql' },
  mongodb: { component: 'database:mongodb', engine: 'mongodb' },
  'mongodb+srv': { component: 'database:mongodb', engine: 'mongodb' },
  redis: { component: 'cache:redis' },
  rediss: { component: 'cache:redis' },
  amqp: { component: 'queue:rabbitmq' },
  amqps: { component: 'queue:rabbitmq' },
  sqlite: { component: 'database:sqlite', engine: 'sqlite' },
};

/** Environment variable NAMES (no values) that imply a component. */
export const ENV_KEYS: Array<{ pattern: RegExp; component: string }> = [
  { pattern: /^(AWS_)?S3_(BUCKET|BUCKET_NAME)$/i, component: 'object-store:s3' },
  { pattern: /^(SQS_QUEUE_URL|AWS_SQS_.*)$/i, component: 'queue:sqs' },
  { pattern: /^KAFKA_(BROKERS?|BOOTSTRAP_SERVERS)$/i, component: 'queue:kafka' },
  { pattern: /^(RABBITMQ|AMQP)_(URL|URI|HOST)$/i, component: 'queue:rabbitmq' },
  { pattern: /^REDIS_(URL|HOST|URI)$/i, component: 'cache:redis' },
  { pattern: /^MEMCACHED_(HOST|SERVERS)$/i, component: 'cache:memcached' },
  { pattern: /^STRIPE_(SECRET_KEY|API_KEY|WEBHOOK_SECRET)$/i, component: 'external:stripe' },
  { pattern: /^TWILIO_(ACCOUNT_SID|AUTH_TOKEN)$/i, component: 'external:twilio' },
  { pattern: /^SENDGRID_API_KEY$/i, component: 'external:sendgrid' },
  { pattern: /^OPENAI_API_KEY$/i, component: 'external:openai' },
  { pattern: /^ANTHROPIC_API_KEY$/i, component: 'external:anthropic' },
  { pattern: /^SENTRY_DSN$/i, component: 'external:sentry' },
];

/** Prisma / Drizzle / TypeORM / Sequelize / Knex dialect names -> database engine. */
export const DIALECTS: Record<string, string> = {
  postgresql: 'postgres', postgres: 'postgres', pg: 'postgres', pgsql: 'postgres', cockroachdb: 'postgres',
  mysql: 'mysql', mysql2: 'mysql', mariadb: 'mysql',
  mongodb: 'mongodb', mongo: 'mongodb',
  sqlite: 'sqlite', sqlite3: 'sqlite', 'better-sqlite3': 'sqlite', libsql: 'sqlite', turso: 'sqlite',
  sqlserver: 'sqlserver', mssql: 'sqlserver',
};

/** Returns the npm package name for an import specifier: "@aws-sdk/client-s3/commands" -> "@aws-sdk/client-s3". */
export function packageNameOf(specifier: string): string | undefined {
  if (!specifier || specifier.startsWith('.') || specifier.startsWith('/') || specifier.startsWith('node:')) return undefined;
  const parts = specifier.split('/');
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
}

export function lookupPackage(specifier: string): Tech | undefined {
  const name = packageNameOf(specifier);
  return name ? PACKAGES[name] : undefined;
}

const ESCAPED = Object.keys(PACKAGES).map((name) => name.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
/** Cheap pre-filter: only files that mention a catalogued package (or a few extra tokens) are parsed with Babel. */
export const SOURCE_PREFILTER = new RegExp(
  `(?:${ESCAPED.join('|')}|NestFactory|@Controller|@Get|@Post|listen\\(|typeorm|sequelize|knex)`
);

/** Server-side HTTP frameworks. A package that uses one is a deployable service. */
export const SERVER_FRAMEWORKS = new Set([
  'framework:express', 'framework:fastify', 'framework:koa', 'framework:hono', 'framework:nestjs', 'framework:nextjs',
  'framework:remix', 'framework:nuxt', 'framework:sveltekit', 'framework:hapi', 'framework:restify', 'framework:adonis',
]);
