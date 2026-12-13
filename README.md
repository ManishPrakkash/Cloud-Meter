<p align="center">
  <h1 align="center">☁️ Cloud-Meter</h1>
  <p align="center">
    <strong>Production-grade AI-Assisted Infrastructure Estimator and IaC Generator</strong>
  </p>
  <p align="center">
    Analyze your backend codebase, interview your team for scale, estimate AWS pricing, <br/>
    and automatically generate deterministic Terraform IaC.
  </p>
  <p align="center">
    <a href="https://www.npmjs.com/package/cloud-meter"><img src="https://img.shields.io/npm/v/cloud-meter.svg?style=flat-square" alt="npm version" /></a>
    <a href="https://github.com/ManishPrakkash/Cloud-Meter/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/cloud-meter.svg?style=flat-square" alt="license" /></a>
    <img src="https://img.shields.io/node/v/cloud-meter.svg?style=flat-square" alt="node version" />
  </p>
</p>

---

## Why Cloud-Meter?

Estimating infrastructure costs and setting up initial Terraform definitions is tedious and error-prone. Cloud-Meter statically analyzes your codebase to understand your framework and database, conducts a guided interview for scale metrics (using AI to refine the model), accurately estimates your AWS monthly costs, and safely generates deployment-ready Terraform files.

## Quick Start

```bash
# Install globally (recommended)
npm install -g cloud-meter

# Run it — the CLI will guide you
cloud-meter
```

Or use without installing:

```bash
npx cloud-meter
```

## How It Works

### Step 1: Estimate & Size
```bash
cloud-meter estimate .
```
Cloud-Meter will:
1. **Discover** your topology via AST parsing (detecting Express, Next.js, Prisma, Postgres, etc.).
2. **Interview** you for Monthly Active Users (MAU) and Traffic Patterns.
3. **Analyze** your workload via Google Gemini AI to refine context.
4. **Size** your architecture with a built-in AWS SKU mapping (integer-cent arithmetic, `us-east-1` prices).
5. **Enforce** financial guardrails if a budget is exceeded.

> **What the estimate covers:** compute (Fargate) and database (RDS / DocumentDB) only. Load balancer, NAT gateway,
> storage, logging and data transfer are **not** included yet, so the generated Terraform will cost more than the estimate.
> Prices are a static `us-east-1` table; other regions are priced with `us-east-1` rates and flagged. Treat the number
> as a rough baseline, not a quote.

### Step 2: Generate Terraform
```bash
cloud-meter generate .
```
Cloud-Meter will:
1. **Read** your verified workload model from `.cloud-meter/workload.json`.
2. **Compile** a VPC + Fargate (+ RDS or DocumentDB when the app has a database) stack from EJS templates. Apps without a database or without compute are supported.
3. **Publish atomically**: nothing is written unless every file rendered, and files it does not own (Terraform state, `.terraform/`, your own `.tf` files) are never touched.
4. **Validate** with the local `terraform` CLI when it is installed (run `terraform init` first for a full check).

The container image in the generated task definition is a placeholder; set your own image before `terraform apply`.

## CI/CD Integration (Headless Mode)

Cloud-Meter is designed to run seamlessly in automated pipelines (GitHub Actions, GitLab CI, etc.). 

### The Budget Gate
You can enforce strict architectural budgets by creating a `cloud-meter.config.json` in your project root:

```json
{
  "maxMonthlyBudget": 150.00
}
```

### Headless Execution
Use the `--ci` flag to bypass all interactive prompts. Pass your scale variables explicitly. If the estimate exceeds `maxMonthlyBudget`, Cloud-Meter exits with code `1`, failing your pipeline *before* expensive infrastructure is deployed. An invalid config file fails closed (exit `2`); it never silently skips the check.

```bash
# Fail fast if architecture costs > $150/mo
cloud-meter estimate . --ci --mau 50000 --pattern spikey --region us-east-1

# Automatically overwrite old Terraform files in CI
cloud-meter generate . --force
```

### Exit codes

| Code | Meaning |
|---|---|
| `0` | Success |
| `1` | A gate failed (budget exceeded) |
| `2` | Bad flags, bad input, invalid config, or a missing prerequisite (e.g. run `estimate` before `generate`; `generate` without `--force` when the output folder exists in a non-interactive shell) |
| `3` | Unexpected internal error (set `CLOUD_METER_DEBUG=1` for a stack trace) |
| `130` | Interrupted with Ctrl+C |

In interactive prompts, **Esc** cancels the current step and **Ctrl+C** quits.

### JSON Reporting
Need to parse the estimate down the line? Use `--json` to output machine-readable payloads for `jq`.

```bash
cloud-meter estimate . --ci --mau 50000 --pattern spikey --json > estimate.json
```

## Describing your workload

Cost depends on load, and load depends on numbers only you know. `estimate` asks for them in the smallest useful way, and never hides what it had to guess.

| Mode | How | What it asks |
|---|---|---|
| **Quick** (default) | `cloud-meter estimate .` | 5 questions: monthly users, requests per user per day, traffic shape, availability tier, region. Press Enter to use a documented default. |
| **Detailed** | `--detailed` | + response size, CDN share, and, only if your code has them, database size and growth, queries per request, uploads, background jobs. |
| **Expert** | `--workload workload.json` | Nothing: values or `low`/`expected`/`high` ranges come from a file. |
| **CI** | `--ci --mau 50k ...` | Nothing: flags only. |
| **Infer** | `--infer` | Nothing: documented defaults for everything. Confidence stays low and says so. |

Flags answer questions in advance (`estimate . --mau 50k` asks only the rest): `--mau`, `--requests-per-user`, `--shape steady|business-hours|spiky`, `--tier development|production|high-availability|mission-critical`, `--region`. Numbers accept `50k`, `1.5m`, `700,000`.

Every value you do not provide is filled from a versioned table of defaults, each with a range and a written reason, and listed under **Assumptions** in the output. Inputs are turned into request rates (average, peak, burst), concurrency and data transfer, with the uncertainty carried through, so a "peak 292 rps" comes with its range. Impossible combinations (more daily than monthly users, a busiest hour quieter than the average hour, absurd request counts) are rejected with all problems listed. `--allow-extreme` turns "implausibly large" errors into warnings.

```json
{
  "region": "eu-central-1",
  "tier": "production",
  "shape": "business-hours",
  "inputs": {
    "mau": 700000,
    "requestsPerUserPerDay": { "low": 20, "expected": 50, "high": 80 },
    "cdnOffloadShare": 0.5
  }
}
```
Unknown keys in the file are errors (a typo never silently falls back to a default). Allowed inputs: `mau, dau, stickiness, requestsPerUserPerDay, activeHoursPerDay, peakHourShare, burstFactor, avgLatencyMs, avgResponseKB, cdnOffloadShare, readShare, queriesPerRequest, dbSizeGB, dbGrowthGBPerMonth, uploadsPerMonth, avgUploadMB, jobsPerMinute, avgJobSeconds`.

The workload is saved with its assumptions to `.cloud-meter/workload.v2.json` and included in `--json` output. **Current limitation:** resources are still sized by simple user-count tiers, so the workload is recorded and explained but does not yet change the price.

## See what was detected (`scan`)

```bash
cloud-meter scan .              # services, workers, data stores, queues and how they connect
cloud-meter scan . --explain    # plus the evidence (file, line, method) behind every detection
cloud-meter scan . --json       # the full architecture model as JSON
```
`scan` runs entirely on your machine. It reads `package.json` files, source imports and calls (parsed, not pattern-matched), `docker-compose`, Dockerfiles, Prisma/Drizzle/TypeORM configs, serverless templates and `.env` files.
From `.env` files it reads **only variable names and URL schemes** (for example `postgresql`); values, hosts and credentials are never stored or printed. No source code is stored, only file paths, line numbers and hashes.

Every component carries a confidence label (`HIGH` / `MEDIUM` / `LOW`). Confidence comes from how many *independent* kinds of evidence agree (dependency, import, config, compose, env), never from a match count, and it is never reported as 100%. Monorepos are understood: each deployable app or worker is its own node, and shared workspace packages (for example a `packages/db`) are followed so only the apps that use them are linked to the database.
Results are cached in `.cloud-meter/cache/scan.json` (use `--no-cache` to skip) and are identical with or without the cache. Measured on generated repos: about 7 s for 5,000 files cold and 0.3 s warm.

## Runtime what-if simulator (`analyze`)

```bash
cloud-meter analyze http://localhost:3000
```
Measures the CPU and memory of a **local** process and combines them with a **modelled** request rate that you adjust with the arrow keys.
It does not send requests, so latency and success-rate figures are model outputs, not measurements. Use a real load-testing tool to validate capacity.

## AWS pricing catalog

Inspect the bundled offline catalog or refresh a local cache from the AWS Bulk Price List:

```bash
cloud-meter pricing status
cloud-meter pricing list --region us-east-1 --service fargate,alb
cloud-meter pricing update --region us-east-1
cloud-meter pricing update --region us-east-1 --include-nat  # large AmazonEC2 CSV download
```

`pricing update` refreshes the local cache; NAT Gateway rates are excluded unless requested with `--include-nat`.
These catalog commands are currently separate from the existing `estimate` cost calculations.

## Supported Patterns

- **Frameworks:** Express, Next.js, NestJS, Fastify, Koa, Hono (also recognised: Remix, Nuxt, SvelteKit, Hapi, Restify, Adonis)
- **Databases:** PostgreSQL, MySQL, MongoDB, SQLite (from drivers such as `pg`/`mysql2`/`mongodb`, ORM configs, Prisma datasource, compose images and `.env` URL schemes); DynamoDB, SQL Server and Elasticsearch are detected and shown by `scan` but not yet priced
- **ORMs:** Prisma, Drizzle, Kysely, TypeORM, Sequelize, Mongoose
- **Also detected by `scan`:** Redis, queues (BullMQ, Bull, SQS, Kafka, RabbitMQ), cron jobs, WebSockets, S3 and uploads, serverless functions, and external services (Stripe, SES, Twilio, ...)
- **Generated AWS resources:** ECS Fargate + ALB + NAT, RDS (PostgreSQL/MySQL) or DocumentDB
- **Cloud providers:** AWS only (`--provider gcp|azure` is rejected)

## Development

```bash
# Install
npm install

# Build
npm run build

# Link locally
npm link

# Type check
npm run typecheck

# Run tests
npm test
```

## License

[MIT](./LICENSE) © Manish Prakkash
