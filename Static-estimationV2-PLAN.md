# Cloud-Meter — Static Estimation V2: Discovery Answers and Implementation Plan

Status: **PLAN ONLY. No code was changed.** Waiting for approval (see §Z: decisions I need from you).
Inputs: `Static-estimationV2.md` (the brief), `AUDIT.md` (current-state audit, Parts A–C), and hands-on CLI testing of v0.1.1.
Conventions: **[V]** = verified by running the CLI, **[R]** = read in code, **[P]** = proposal, **[?]** = needs a decision or verification.
AWS prices quoted below are **illustrative, from memory, and must never be hard-coded**. The pricing engine (§K) exists precisely to replace them.

---

## Part 0 — Answers to §3 "Inspect the existing codebase"

### A. What already works
- CLI shell: commander routing, lazy imports, `--json` clean stdout **[V]**, `--ci` non-interactive path **[V]**.
- Integer-cent arithmetic, region-fallback flag, budget-exceeded exit(1) for a positive number **[V]**.
- The static walker (`detectors/topology-detector.ts`): recursive scan, Babel AST parse with error recovery, ignore-list, depth cap **[R]**. Reusable as a *file walker + parser host*, not as a decision-maker.
- Prompt plumbing incl. new Esc/Ctrl+C handling (`ui/prompts.ts`, `ui/interrupt.ts`), lifecycle manager **[R]**.
- EJS-based Terraform compiler and the 3-tier network/security layout as a *starting point* **[R]**.
- Build pipeline, EC2 catalog generator concept (CSV to typed TS), vitest setup, 30 passing unit tests **[V]**.

### B. What is hard-coded
5 SKUs and their prices, one region (`us-east-1`), 10,000-MAU threshold, +20 % DB spikey buffer, fixed `desired_count=1`, app port 3000, 20 GB DB storage, `admin` DB user, single NAT, resource names, Gemini model name, framework/ORM/DB enums, confidence formula `min(100, matches*15)`, simulation constants in `analyze` (0.35 % CPU/RPS, 0.15 MB/RPS, 99.9 % success) **[R]**.

### C. Hidden assumptions
1. MAU alone determines capacity. 2. One app = one service = one framework. 3. Database is always required if not SQLite/unknown, always RDS single-AZ, storage irrelevant. 4. Fargate is always the compute. 5. Network cost (ALB, NAT, transfer) is zero in the estimate but *present* in the Terraform **[V]**. 6. All traffic is uniform 24 h. 7. Prices are current and region-independent. 8. Absence of a signal (e.g. mongoose) means absence of the component **[V]**. 9. User-supplied overrides are valid enums. 10. `workload.json` is trustworthy input to `generate`.

### D. Reuse
`bin.ts` routing shell, `ui/prompts.ts`, `ui/interrupt.ts`, `runtime/lifecycle.ts`, file-walk + Babel host from the topology detector (refactored), `core/paths.ts`, `reporting/formatter.ts` (as one renderer), `iac/compiler.ts` engine (template rendering), build scripts pattern, test harness.

### E. Redesign
`core/interviewer.ts` (question engine driven by information value), `config/index.ts` (schema-validated, fail-closed), `analysis/budget.ts` (multi-gate, typed errors instead of `process.exit`), `ai/advisor.ts` (optional narrator only), `iac/templates/*` (conditional, plan-driven), `ui/welcome.ts` (text errors).

### F. Replace completely
`pricing/aws-sizer.ts`, `pricing/catalog.ts`, `pricing/calculator.ts` (hand-typed table and step-function sizing), `WorkloadModel` in `types.ts` (MAU-only), `TopologyResult` (three enums), the confidence formula. In `analyze`: the simulated `LoadGenerator` is out of scope for this plan but must be relabelled or replaced separately (AUDIT §5), because V2's "runtime bridge" cannot consume fabricated metrics.

### G. Where the current design produces wrong estimates
Missing ALB/NAT/storage/logs (understates by roughly $50–70+/mo on a small stack) **[V]**; unknown DB when driver is `pg`/`mongoose` (drops the DB entirely) **[V]**; MAU 10k vs 10M same answer **[V]**; NaN/negative MAU accepted **[V]**; non-`us-east-1` priced as `us-east-1` while Terraform targets the requested region **[V]**; Fargate rates ~12 % low **[R+calc]**; spikey traffic handled by a DB-only multiplier; no HA notion.

### H. Technical debt
Dead code (`persistTopologyOverride`, `analysis.json` read, unused path helpers); `process.exit` inside library code; no schema/version on persisted files; regexless substring PID matching; swallow-all `catch {}` hiding scan failures; templates unconditional on `app_port`/`db_port` **[V]**; no e2e CLI tests; stale README/welcome text; new majors of several deps unpinned.

---

## Part 1 — The core product question (§4, §72 answered first)

**What would make Cloud-Meter valuable to someone who already knows AWS?** Not the number. Cloud engineers can build a spreadsheet. The value is:

1. **Estimates before any infrastructure exists, from the application itself.** Infracost and the AWS Pricing Calculator need Terraform or hand-entered resources. Cloud-Meter reads the *app* and produces the resource list. This is the gap.
2. **Every number is traceable**: `src/queue/worker.ts:41 → BullMQ consumer → background-job workload → +1 worker service → $X`. Engineers trust what they can audit.
3. **Honest uncertainty**: low/expected/high, with the top 3 assumptions that move the result, and a "verify before deploy" list. No fake precision.
4. **Break-even and trade-off analysis**, not "best": Lambda vs Fargate crossover RPS, single- vs multi-AZ delta, NAT vs VPC endpoints, RDS vs Aurora. Shows *why* a cost exists and what lever changes it.
5. **Cost review in pull requests**: architecture diff + cost regression gate ("this PR adds SQS + worker: +$46/mo, +28 %"). This is the CI-native feature that creates habit.
6. **One model, three tools**: estimate, Terraform and (later) runtime validation consume the same Architecture Model, so the numbers and the infrastructure can never disagree.
7. **Private by default**: local analysis, no source upload, works offline with a pinned price snapshot.

Everything below serves these seven. Features that do not (e.g. more CLI flags, a single score) are deliberately excluded.

---

## Part 2 — Product principles adopted (§71)
All 25 are adopted. Three shape the architecture most: **(21)** one Architecture Model feeds estimate and Terraform; **(22)** every quantity carries provenance; **(3, 19)** the core is deterministic and AI is optional narration only.

---

## Part 3 — What "static" can and cannot know (§5, §30, §34, §35)

### 3.1 Evidence record (every detection emits one)
```
Evidence {
  id, component, kind,            // e.g. "queue:bullmq"
  file, range {startLine,endLine}, // never stores source text; stores a content hash only
  method: manifest | lockfile | ast | config | env-key | dockerfile | compose | iac | heuristic | user,
  strength: 0..1,                  // prior reliability of the METHOD, not of the conclusion
  polarity: supports | contradicts,
  note
}
```

### 3.2 What is inferable statically (and how reliably)

| Area | Detectable | Method | Reliability |
|---|---|---|---|
| Language/runtime/PM | TS/JS, Node version (`engines`, `.nvmrc`, Dockerfile `FROM`), npm/pnpm/yarn/bun | manifest, lockfile | High |
| Frameworks (multiple) | Express, Fastify, Koa, Hono, NestJS, Next.js, Remix, Nuxt/others | deps + AST bootstrap call (`NestFactory.create`, `express()`) + dir conventions | High for deps, Medium for "actually used" |
| Services/monorepo | workspaces, apps/*, per-package entrypoints, Dockerfile per service, compose services | manifest + fs | High |
| API style | REST routes, GraphQL (schema/resolvers), gRPC (`.proto`), tRPC, WebSocket/socket.io, SSE | AST + deps + files | Medium–High |
| Route inventory | count, HTTP methods, path params, handler files | AST (Express/Fastify/Nest decorators/Next file routes) | Medium–High |
| DB engine | pg/mysql2/mongodb/mongoose/better-sqlite3/prisma datasource/drizzle dialect/typeorm `type`/knex client/compose image | manifest + config + AST + compose | High when 2 signals agree |
| ORM/models | Prisma `model` count, relations, `@@index`, enums; TypeORM `@Entity`; Drizzle tables; migrations dir size | parse schema files | High for Prisma |
| Query patterns | pagination (`take/skip/limit`), `findMany` without `take`, `include` depth, raw SQL, transactions, aggregations | AST | Medium (patterns, not runtime cost) |
| Connection pooling | Prisma `connection_limit`, `pg.Pool({max})`, PgBouncer/RDS Proxy hints | AST + env key | Medium |
| Cache | ioredis/redis/memcached/`cache-manager`/`@nestjs/cache-manager`, session stores | deps + AST | High for presence, Low for hit ratio |
| Queues/jobs | BullMQ/bull/agenda/`node-cron`/`@nestjs/schedule`/AWS SQS SDK/kafkajs/amqplib | deps + AST (`new Worker`, `@Cron`) | High presence |
| Storage | `@aws-sdk/client-s3`, multer/formidable/busboy, `fs.writeFile` to disk, sharp/ffmpeg | deps + AST | High presence, Low volume |
| External services | stripe, twilio, sendgrid/ses, auth0/cognito/clerk, openai/anthropic, webhooks routes | deps + AST | High presence |
| Networking | WebSocket, long-poll, CORS origins, trust-proxy, CloudFront/nginx configs, healthcheck routes | AST + files | Medium |
| Deployment hints | Dockerfile, compose, `serverless.yml`, SAM, CDK, Terraform, Vercel/Netlify/Fly configs | files | High |
| Anti-patterns | see 3.3 | AST | see below |

### 3.3 Anti-patterns: which are honest to detect statically
| Anti-pattern | Detectable? | Confidence | Note |
|---|---|---|---|
| Unbounded pagination (`findMany()` no `take`) | Yes | Medium | flag as "possible" |
| N+1 (query inside `for`/`map` over query result) | Partly | Low–Medium | only obvious loops; label "suspected" |
| Upload through API server (multer memory storage, no presigned URL) | Yes | Medium | |
| Sync heavy work in request path (sharp/pdf/puppeteer in handler, no queue) | Partly | Low–Medium | |
| No cache with heavy read endpoints | Weak | Low | absence is not evidence |
| DB public exposure | Only via IaC/compose (`0.0.0.0`, port map) | Medium | |
| Excessive connections (pool max × replicas) | Partly | Medium | computed, not detected |
| Missing CDN for public assets | Weak | Low | |
| High fan-out / external calls per request | Partly | Low | count outbound HTTP calls in one handler |
Rule: anything Low is shown as a **question to verify**, never as a finding.

### 3.4 Static vs runtime boundary (explicit in output)
Every report starts with **`STATIC ESTIMATE — requires runtime validation`**. Each workload quantity is tagged `source: user | inferred | default | measured`. Only `measured` (future, from `analyze`) may raise confidence above MEDIUM. The report lists the quantities static analysis cannot know (CPU/request, latency, IOPS, cache hit ratio, connection saturation) as *assumptions with ranges*, never as facts.

---

## Part 4 — Confidence model (§6, §52)

### 4.1 Five separate dimensions (no single score as the product)
| Dimension | Answers | Computed from |
|---|---|---|
| Architecture confidence | did we identify the components correctly? | evidence per component |
| Workload confidence | do we know the load? | share of cost-driving inputs that are user/measured vs default |
| Mapping confidence | are the AWS resources a sound translation? | rule coverage, unsupported components, conflicts |
| Pricing confidence | are the prices right? | snapshot age, exact SKU match, region support |
| Overall | can I trust the total? | **weakest link**, not an average |

Output labels: `HIGH / MEDIUM / LOW / UNKNOWN` (thresholds below), with a numeric 0–100 shown only in `--json`, never as a headline percentage.

### 4.2 Component confidence (evidence combination)
For each component, `c = 1 - Π(1 - s_i)` over *independent supporting* evidence (independence = different methods/files), then multiply by `Π(1 - k_j)` for contradicting evidence. Same-method duplicates count once (ten `import express` lines do not add up). Thresholds: ≥0.85 HIGH, 0.6–0.85 MEDIUM, 0.3–0.6 LOW, <0.3 UNKNOWN. Examples of `s`: dependency in manifest 0.5, lockfile-resolved 0.6, AST bootstrap call 0.7, Prisma datasource 0.8, compose image 0.7, `.env` key 0.35, directory name 0.15, user assertion 1.0 (but flagged `user`).

### 4.3 Workload confidence
`W = Σ(weight_d × q_d) / Σ weight_d` where drivers `d` = {requests/user/day, peak factor, response size, DB size, queries/request, …} weighted by their **measured cost sensitivity** (from §26), and `q_d` = 1.0 measured, 0.8 user-provided, 0.4 code-inferred, 0.1 default. Because weights are cost sensitivity, an unknown low-impact input does not tank confidence.

### 4.4 Contradictions and edge cases
| Case | Behaviour |
|---|---|
| Detector says NestJS, user says Next.js | keep both as candidates; **user wins the primary label** but the conflict is stored (`contradicts` evidence) and shown; confidence for that component capped at MEDIUM until the next scan agrees |
| Multiple frameworks | model as multiple services (e.g. Next.js web + NestJS api); never collapse to one enum |
| Monorepo | one service node per deployable (own `package.json` with start script/Dockerfile/entrypoint); shared packages are not services |
| `package.json` missing | language from file extensions; frameworks from imports only; Architecture confidence capped at LOW; ask user to confirm |
| Only compiled JS (`dist/`, bundles) | detect via imports in bundle text (regex only), source maps if present; cap LOW; warn "analyse source, not build output" |
| Incomplete source (partial checkout) | report `coverage`: files scanned/parse failures/ignored bytes; low coverage lowers Architecture confidence |
| Scan errors | never swallowed silently; counted and surfaced |
| 100 % | never displayed; max label HIGH; max numeric 95 |

---

## Part 5 — Canonical data model (§65, §66 answered: **YES**, adopt an Architecture Model)

### 5.1 Pipeline
```
Source ─▶ Scanners ─▶ Evidence[] ─▶ Architecture Model (graph) ─┐
                                                                ├▶ Resource Requirements ─▶ AWS Plan ─▶ Pricing ─▶ Estimate
User answers / overrides / defaults ─▶ Workload Model ──────────┘        │                                   │
                                                                          └────────▶ Scenarios ─▶ Ranges/Sensitivity/Drivers ─▶ Report/JSON
AWS Plan ─▶ Terraform generator (same plan)            Runtime metrics (later) ─▶ Workload Model (source: measured)
```

### 5.2 Quantity: the provenance primitive
```ts
Quantity<T=number> {
  low: T; expected: T; high: T;          // three-point; equal when exact
  unit: string;                          // 'rps' | 'ms' | 'GB' | ...
  source: 'measured'|'user'|'inferred'|'default';
  evidence?: string[];                   // Evidence ids
  assumption?: string;                   // Assumption id, human text lives in assumptions[]
}
```
Every number in the workload, sizing and estimate is a `Quantity`. This *is* the provenance store (§34): the chain code → pattern → inference → requirement → resource → price is a walk over ids.

### 5.3 Architecture Model (graph)
```ts
ArchitectureModel { schema:'cm.arch/1', nodes: Node[], edges: Edge[], project: {...}, coverage: {...} }
Node { id, type: 'service'|'worker'|'scheduler'|'database'|'cache'|'queue'|'object-store'|'cdn'
             |'external'|'lb'|'function', name, attrs: Record<string,Quantity|string|boolean>,
       confidence: Confidence, evidence: string[] }
Edge { from, to, kind: 'http'|'sql'|'cache'|'enqueue'|'consume'|'storage'|'egress', attrs }
```
Multiple databases/caches/queues are simply multiple nodes. Frontend-only, serverless and worker-only apps are just different graphs.

### 5.4 Workload Model (three layers, §9)
1. **Developer inputs** (what people know): MAU, DAU/stickiness, requests/user/day, peak-hour share or pattern, read/write mix, payload sizes, uploads/user, DB size, retention.
2. **Normalized** (derived): avgRPS, peakRPS, burstRPS, concurrency, egress GB/mo, ingest GB/mo, queries/sec, jobs/min.
3. **Per-node load**: each graph node gets its own load (e.g. worker gets jobs/min, DB gets qps and connections).
Each field is a `Quantity`.

### 5.5 Other models
- **Pricing Model**: `PriceBook {source, snapshotId, fetchedAt, currency:'USD', region}` + `PriceLine {service, sku, unit, usd, attributes}`; lookups return `{price, priceLineRef}` so estimates cite the exact line.
- **AWS Plan** (the shared artifact): list of `Resource {kind, awsService, config, count:{min,typical,peak}, dependsOn, fromNode, rationale}`. **Terraform reads this**, so estimate ≡ infrastructure.
- **Estimate Model**: per resource → `CostLine {resource, dimension, quantity, unit, unitPrice, usd:Quantity, priceRef, formulaId}`; grouped totals; drivers %.
- **Scenario Model**: `Scenario {id, label, deltas over Workload/Plan policy, plan, estimate, risks[], availability}`; scenarios are *policy variations* applied to the same architecture and workload.
- **Confidence Model** and **Evidence Model**: §3.1, §4.

---

## Part 6 — Workload input modes and questions (§10, §11, §38, §39)

### 6.1 Modes
| Mode | Who | Behaviour |
|---|---|---|
| **Quick** (default, = Hybrid "Mode D") | most developers | static scan fills what it can; ask ≤5 questions that move cost most |
| **Detailed** | architects | +~10 questions (payloads, DB size/growth, uploads, retention, DR) |
| **Expert** | power users | no prompts; a `cloud-meter.workload.yaml`/JSON file with `Quantity` ranges and overrides |
| **CI** | pipelines | no prompts; inputs from config + flags; missing required input = exit code 2 (usage) |
| Code-inferred only (`--infer`) | exploratory | zero questions; all workload `source: inferred/default`; Workload confidence forced LOW and stated |

**Default: Quick/Hybrid.** Rationale: static-only workload is guesswork; a small number of questions that dominate cost give the best accuracy per keystroke.

### 6.2 Question catalogue (every question justified, §11)
| # | Question | Why | Calculation changed | AWS services affected | If unknown → default | Confidence impact |
|---|---|---|---|---|---|---|
| Q1 | Monthly active users (or DAU) | primary volume driver | requests/day → RPS | all usage-based | must supply or `--infer`; else exit/LOW | Workload ±large |
| Q2 | Requests per active user per day | multiplies volume | avgRPS/peakRPS | Fargate/Lambda/ALB/RDS | 30 (range 10–100) | large |
| Q3 | Traffic shape: steady / business-hours / spiky / event-driven | peak factor & burst | peakRPS, min/peak tasks | compute, ALB LCU, DB | business-hours (peak share 12 %/h; range 8–20 %) | large |
| Q4 | Environment tier: dev / production / high-availability / mission-critical | drives redundancy policy | AZ count, Multi-AZ, min tasks, NAT count, backups | ALB, NAT, RDS, Fargate | production | large |
| Q5 | Region | price + service availability | price book | all | `us-east-1` | Pricing |
| Q6 | (Only if DB detected) Current/expected DB size and monthly growth | storage, memory working set | RDS storage, instance memory, backups | RDS/Aurora | 10 GB, +2 GB/mo (range 1–100 GB) | medium |
| Q7 | (Only if uploads detected) uploads/month and avg file size | S3 storage, transfer, API bandwidth | S3, egress, compute memory | S3, CloudFront, NAT | 10k × 2 MB | medium |
| Q8 | (Only if queue/worker detected) jobs/min & avg duration | worker sizing | worker tasks | Fargate, SQS | 5/min × 2 s | medium |
| Q9 | Public assets / API responses served heavily to browsers? (CDN) | egress path | CloudFront vs direct egress | CloudFront, data transfer | no CDN | medium |
| Q10 | Budget ceiling (optional) | gates | none in the estimate | reports | none | none |
Questions Q6–Q9 appear **only** when evidence says the component exists. Detailed mode adds: avg response size, read/write ratio, queries/request, retention, DR/RPO/RTO, log verbosity. Every skipped question becomes an **assumption** in the report with its range.

### 6.3 Interactive flow (exact)
```
☁ Cloud-Meter · Static Estimate                           (Esc: back · Ctrl+C: quit)

1/4  Architecture review                                   [~2 s scan, N files]
     Services   api (NestJS 10, Node 20)  · web (Next.js 14)
     Data       PostgreSQL (Prisma, 23 models) · Redis (BullMQ)
     Storage    S3 (uploads via multer)                    Queue  BullMQ → worker
     Confidence  Architecture: HIGH   Coverage: 97 % (412 files, 3 parse failures)
     Uncertain   ! Redis host may be external (.env key only)
     ▸ Continue   Review evidence   Correct

2/4  Workload            ▸ Quick estimate · Detailed · Infer from code · I don't know
     MAU ›  700000     Requests/user/day › 50 (suggested 30)   Shape › business-hours

3/4  Deployment          Development · ▸ Production · High availability · Mission critical
     Region ›  us-east-1

4/4  Review assumptions  (defaults you did not set, shown with ranges) → [Accept] [Edit]

Result → report (see §Report)
```
"I don't know" chooses defaults and marks Workload confidence LOW instead of blocking. `--json`/CI never prompts.

### 6.4 Corrections (§7)
- Overridable fields: any component (add/remove/change type), service boundaries, framework/DB/engine, and any workload Quantity.
- Persist in `.cloud-meter/overrides.json` (**user-owned config, committable**), keyed by component id + a `fingerprint` of the evidence that led to the detection.
- Precedence: **user > static > default**, but a user override never erases evidence; conflicts remain visible.
- Staleness: if the override's fingerprint no longer matches (e.g. the user said "MySQL" and now schema says Postgres), prompt "override may be stale" (interactive) or emit a WARNING with exit code unaffected in CI unless `--strict-overrides`.

---

## Part 7 — Traffic model (§12)

### 7.1 Formulas (deterministic; each input a `Quantity`)
```
DAU            = MAU × stickiness                      (default 0.25, range 0.10–0.50) unless DAU given
requests/day   = DAU × reqPerUserPerDay
avgRPS         = requests/day / activeSecondsPerDay     (24h: 86400; business-hours: activeHours×3600)
peakRPS        = requests/day × peakHourShare / 3600    (peakHourShare default per shape: steady 0.06, business 0.12, spiky 0.20)
burstRPS       = peakRPS × burstFactor                  (steady 1.3, business 1.5, spiky 3–10) for ≤ burstDuration
concurrency    = peakRPS × avgLatencySec                (Little's Law; latency default 80 ms API, range 30–400)
egressGB/mo    = requests/day × 30 × avgResponseKB / 1e6 × (1 - cdnOffloadShare)
```
Sustained vs burst: sizing uses **peakRPS with headroom** for steady capacity, and burstRPS only sets the autoscaling maximum and burst-credit checks.

### 7.2 Input validation ("do not silently accept impossible combinations")
| Case | Behaviour |
|---|---|
| MAU ≤ 0, NaN, non-integer text | hard error, exit 2 (`--ci`), re-prompt (interactive) |
| DAU > MAU | error |
| reqPerUser/day > 5,000 or avgRPS > 50,000 | warn "implausible", require `--allow-extreme` or explicit confirm |
| MAU > 1e9 | error (exceeds supported scale; suggest Detailed/Expert mode) |
| peakRPS < avgRPS | error (inconsistent) |
| Unit mistakes (MAU 70 vs 700000 and a 3-order jump vs code-inferred hint) | show sanity summary "≈ N req/s, ≈ X GB/mo" before pricing so mistakes are visible |
Sanity summary is always printed: "700k MAU × 50 req/day ⇒ avg 101 rps, peak 486 rps".

---

## Part 8 — Resource sizing engines (§13–§16, §19–§22)

All sizing functions are pure: `(WorkloadNode, ArchitectureNode, PolicyTier, PriceBook) → Resource + Quantity`. Constants that are judgement (CPU ms/request etc.) live in a **versioned assumptions file** with citations/notes, never inline.

### 8.1 Compute (Fargate first; Lambda and EC2 evaluated as alternatives)
```
cpuSecPerReq     = endpointClassMix · {light 0.006, crud 0.02, heavy 0.12}   (Node; ranges ×0.5–×2.5)   [assumption, LOW confidence]
neededVCPU_peak  = peakRPS × cpuSecPerReq / targetUtil          (targetUtil 0.55 production, 0.7 cost-optimized)
taskShape        = smallest Fargate shape with vCPU·k ≥ neededVCPU and memory ≥ memNeeded  (prefer more/smaller tasks for HA)
memNeeded        = baseRSS(0.25 GB Node/Nest, 0.4 Next SSR) + concurrency × perReqMB(0.5, range 0.2–3) + headroom 25 %
tasks_peak       = ceil(neededVCPU_peak / taskVCPU)
tasks_typical    = ceil(avgRPS-based need)      tasks_min = policy (dev 1, prod 2 across AZs, HA 3+)
monthly          = Σ over time-profile: task-hours × (vCPU×rate_vCPU + GB×rate_GB)   (profile from traffic shape, not peak × 730)
```
Output is always **min / typical / peak** tasks (§15), plus scale policy (target-tracking CPU 60 %, cooldowns) and the note that autoscaling delay means peak capacity must be pre-warmed by `min`.
- **Node single-thread rule**: a Node task uses ≤ ~1 vCPU effectively unless clustering is detected; do not pick 4-vCPU tasks for a single-process Node app (mapping-confidence penalty otherwise).
- **Lambda alternative** (offered only when constraints pass: no long-lived connections, request time <15 min, payload limits, cold-start tolerance): `cost = reqs×perReq + GBs×duration×memGB×rate`, evaluated across the traffic profile; output includes **crossover RPS** where Fargate becomes cheaper.
- **EC2/ECS-on-EC2**: considered for sustained, high-utilization workloads; packing model (bin-pack task shapes on instance types from the price book), shown as a scenario only when sustained utilization is high (its saving is the point). Extra ops complexity is listed as a trade-off.
- **Predicted vs validated**: every compute line is labelled `predicted (static)`; runtime/Compute Optimizer data (future) can relabel it `validated`.

### 8.2 Database (RDS/Aurora)
Not "Postgres → t4g.medium". Inputs and rules:
```
qps_peak       = peakRPS × queriesPerRequest          (default 3; range 1–8; inferred from route→query counts where possible)
read/write     = from HTTP method mix (GET share ≈ read) unless known
connections    = Σ tasks_peak × poolSize              (poolSize from code/env; Prisma default = 2·CPU+1 [verify per version])
requireMaxConn = connections × 1.2
memWorkingSet  = min(dbSizeGB, hotFraction × dbSizeGB)   (hotFraction default 0.2, range 0.05–0.6)
instance       = smallest class where: maxConnections(class) ≥ requireMaxConn
                                   AND memory ≥ max(memWorkingSet, minMem) 
                                   AND vCPU ≥ qps_peak / qpsPerVCPU  (qpsPerVCPU default 800, range 300–2500 — LOW confidence)
family         = burstable (t4g) only if dev or sustained CPU < baseline; else m/r-class (flag credit exhaustion risk for t-class in prod)
storage        = (dbSize + growth×horizon) × 1.3 ; type gp3 baseline; IOPS/throughput add-ons only if estimated need > baseline
HA tier        = Multi-AZ (roughly doubles instance & storage cost), read replica if read share high & qps high (Detailed mode)
backups        = retention days × daily change ≈ dbSize×changeRate ; free up to 100 % of storage per region (verify), rest per-GB
```
Also: RDS Proxy suggested when `connections` approach the class limit or Lambda is used. Aurora is a **scenario alternative** when read replicas/HA growth are required (compare with I/O-Optimized vs Standard pricing modes). Mandatory user input when DB is present: none (defaults apply) but DB size is asked in Detailed mode because storage/memory depend on it.

### 8.3 Networking (§19)
| Component | Include when | Model |
|---|---|---|
| ALB | any public HTTP service on ECS (not Lambda function URLs) | hourly + LCUs = max(newConn/25, activeConn/3000, processedGB/h ÷ 1, ruleEvals) — cost driven by the **max** dimension |
| NAT gateway | tasks in private subnets need internet (external APIs, pulling images without endpoints) | hourly × AZ count (HA: one per AZ) + per-GB processed = external egress GB + image pulls + S3/ECR traffic if no endpoints |
| VPC endpoints | policy option | replaces NAT GB for S3/ECR/Logs; adds hourly per endpoint per AZ; show break-even |
| Data transfer out | egress > free tier | per-GB tiers by region, minus CDN offload |
| Cross-AZ | multi-AZ tasks ↔ DB/cache | per-GB each direction between AZs; estimated from qps × avg row payload × share crossing AZs |
| CloudFront | CDN answer yes / static assets detected | requests + egress; replaces some direct egress |
NAT is **included by default in production tiers**, excluded in dev tier only if the user says tasks are public-subnet, and the assumption is printed either way.

### 8.4 Storage (§20, §21)
Initial + monthly growth × retention horizon for: DB storage, S3 objects (uploads×size, lifecycle), EBS (if EC2), snapshots/backups, ephemeral (Fargate 20 GB default free; extra billed). DR options as scenario toggles (cross-region snapshot copy, warm standby) in Detailed/Expert mode only; RPO/RTO map to tiers: dev none; prod daily backup 7 d; HA PITR + Multi-AZ; mission-critical adds cross-region backup.

### 8.5 Observability (§22)
Not free. Model: log GB/mo = requests × avgLogBytes/request (default 400 B; range 150–2000) + app-level logs; CloudWatch ingest per GB + storage per GB-month × retention; metrics: custom metrics count; alarms count by tier; traces optional (X-Ray/ADOT) as Detailed toggle. Retention default 30 days.

### 8.6 Availability tiers → policy (§16)
| Tier | AZs | Compute min | LB | DB | NAT | Backups | Other |
|---|---|---|---|---|---|---|---|
| Development | 1 | 1 | optional | single-AZ, smallest | 0–1 | 1 d | no alarms |
| Production | 2 | 2 | ALB | single-AZ (Multi-AZ optional) | 1–2 | 7 d | basic alarms |
| High availability | 3 (or 2) | 3 | ALB | Multi-AZ, replica optional | 1 per AZ | 14 d + PITR | health-check/deploy strategy |
| Mission critical | multi-AZ + DR plan | ≥3, over-provision N+1 | ALB + WAF (opt) | Multi-AZ + cross-region backup | per AZ | 35 d + cross-region | RPO/RTO documented |
Tier is a **policy object**, so Scenarios are just alternate policies.

---

## Part 9 — Scenarios, ranges, sensitivity, drivers (§17, §24–§29)

### 9.1 Scenarios (no "best" label)
Generated from the same Architecture + Workload:
- **A Cost-optimized** (policy: dev-ish redundancy in prod-safe minimums, Fargate right-size, endpoints vs NAT if cheaper)
- **B Balanced** (production tier)
- **C High availability** (HA tier)
- Alternates shown only if constraint checks pass: **Serverless** (Lambda+RDS Proxy/API GW), **Aurora**, **ECS-on-EC2**.
Each scenario prints: architecture summary, monthly Low/Expected/High, performance assumption (peak headroom), availability characteristics (AZ failure tolerance, RPO/RTO implication), top risks, top 3 cost drivers. A "recommendation" only appears when the user supplies criteria (`--optimize cost|resilience|simplicity`, or a budget); otherwise the report says which scenario wins *under each criterion*.

### 9.2 Range calculation (§25)
Three-point propagation, deterministic: evaluate the whole pipeline at the **low**, **expected**, **high** assumption vectors (models are monotone in load, so endpoint evaluation gives valid bounds; non-monotone step functions are handled because the full pipeline, including instance-class selection, is re-run at each vector). Two reported bounds:
- **Bounds**: all-low ↔ all-high (very wide; labelled "extreme bounds").
- **Likely range**: combine per-driver deviations with root-sum-square across independent drivers → tighter and explicit about the method. If someone wants probabilities, an optional Monte Carlo (seeded PRNG for reproducibility) can be added in a later phase; not V1.
Range width also feeds Cost confidence: `width = (high−low)/expected` >150 % ⇒ cost confidence LOW.

### 9.3 Sensitivity (§26, §27)
- **Scale scenarios**: re-run the full pipeline at traffic ×1, ×2, ×5, ×10 (step functions preserved — the tables show jumps honestly, e.g. "task count 4→9", "DB class change at ×5").
- **Elasticity per driver**: `E_d = (ΔCost/Cost) / (Δd/d)` at ±25 % around expected, one-at-a-time; rank as a tornado list (HIGH ≥0.6, MEDIUM 0.2–0.6, LOW <0.2 of total-cost elasticity). This gives the "Traffic HIGH, Storage MEDIUM …" panel and also *feeds Workload-confidence weights* (§4.3).
- What-if via CLI: `--scale 2,5,10`, `--scenario ha,cost`, `--set workload.peakShare=0.2`.

### 9.4 Cost drivers (§28)
Each `CostLine` carries `usd.expected`; drivers = sort by share, rolled up by service and by *cause* (e.g. "NAT per-GB from external API calls"). Reliable because it is a straight sum over lines with `formulaId` and inputs recorded; nothing is inferred after the fact.

### 9.5 Explanations (§33, §34)
Each resource/cost line renders:
```
Fargate (api)      $412 (range $280–$690)
 Why       peak 486 rps × 20 ms CPU ÷ 0.55 util ⇒ 17.7 vCPU ⇒ 18 × 1-vCPU tasks at peak; typical 6; min 2
 Assumptions  cpu 20 ms/req [default, crud mix]  · peak share 12 %/h [default]  · MAU 700k [user]
 Evidence   src/orders/orders.controller.ts:14 (NestJS controller) · Dockerfile:1 (node:20)
 Confidence Medium (workload inferred)      Verify  run `cloud-meter analyze` and compare CPU ms/req
```
Storage: `provenance[]` inside JSON = ordered list of ids (evidence → assumption → formula → priceLine); the terminal shows it only with `--explain`.

### 9.6 Trade-off statements
Templates keyed by (scenario pair) computed from numbers: "Single-AZ → Multi-AZ DB: +$X/mo (+Y %), removes AZ-failure downtime for database; RPO unchanged." No free-text generated by AI.

---

## Part 10 — AWS service matrix (§18, §F of deliverable)

### 10.1 Prioritisation
- **V1**: ECS Fargate, ALB, NAT Gateway, data transfer, RDS PostgreSQL/MySQL (single/Multi-AZ, gp3), S3, CloudWatch Logs, ECR (small), Secrets Manager (per-secret).
- **V1.1**: Lambda (+ API Gateway HTTP API), ElastiCache Redis/Valkey, SQS, CloudFront, KMS, Aurora PostgreSQL/MySQL, VPC endpoints.
- **V2**: ECS-on-EC2/EC2, DynamoDB, OpenSearch, MSK/Kafka, SNS/EventBridge, WAF, Cognito, multi-region.

### 10.2 Matrix (V1 detail; V1.1 abbreviated)
| Service | Detection (evidence) | Sizing inputs → formula | Pricing dimensions | Confidence | Edge cases |
|---|---|---|---|---|---|
| **ECS Fargate** | Dockerfile, ECS task JSON, framework server bootstrap, worker entrypoints | §8.1 (peak/typical/min tasks, shape) | vCPU-h, GB-h, ephemeral GB-h; ARM vs x86; Spot (opt-in only) | Compute: MEDIUM at best statically | multiple services; worker-only; Next SSR memory; cluster mode |
| **ALB** | any HTTP service behind public access | LCU = max(new conn/s ÷25, active conn ÷3000, GB/h processed, rule evals) | hourly + LCU-h | MEDIUM | WebSockets (long conns dominate), gRPC, no-LB dev tier |
| **NAT Gateway** | private tasks + external API/SDK/package pulls detected; else assumed prod | count = AZs by tier; GB = ext egress + non-endpoint AWS traffic | hourly per NAT + per-GB | LOW–MEDIUM (GB unknown) | endpoints alternative; IPv6/egress-only; public subnet dev |
| **Data transfer** | response size × volume; uploads/downloads; CDN | §7 egress formula, free tier applied | tiered $/GB out, inter-AZ, inter-region | LOW–MEDIUM | CDN offload; free 100 GB/mo (verify); regional differences |
| **RDS PG/MySQL** | driver/ORM/compose/env/prisma datasource | §8.2 | instance-h, storage GB-mo, IOPS/throughput (if beyond baseline), backup GB-mo beyond free, Multi-AZ, replica, Proxy | MEDIUM (engine HIGH, size LOW) | serverless v2 alt; Mongo → DocumentDB (different engine, not RDS); SQLite → no DB resource |
| **S3** | SDK client, multer-s3, upload routes, presigned URL calls | storage GB, PUT/GET/LIST request counts from uploads & downloads | GB-mo by class, requests, lifecycle, transfer | MEDIUM presence / LOW volume | versioning multiplies storage; local-disk uploads (needs S3 or EFS) |
| **CloudWatch** | always in prod; log libs detected | logs GB = req × bytes; retention | ingest $/GB, storage $/GB-mo, metrics, alarms, dashboards | LOW–MEDIUM | verbose debug logging; Container Insights extra |
| **ECR** | Dockerfile | image GB × retained tags | storage GB-mo, transfer | MEDIUM | negligible; include for completeness |
| **Secrets Manager** | env secrets, DB creds | count of secrets | per secret-mo + per 10k API calls | MEDIUM | alternative SSM Parameter Store |
| **Lambda** (V1.1) | `serverless.yml`, handlers, small stateless HTTP | invocations, duration, memory; crossover vs Fargate | requests, GB-s, provisioned concurrency, ephemeral storage | MEDIUM | 15-min limit, payload, cold start, VPC ENI |
| **ElastiCache** (V1.1) | ioredis/redis/cache-manager/BullMQ | memory = working set/hot keys estimate; node class; replicas by tier | node-h, backup | LOW | serverless option; BullMQ needs persistence semantics |
| **SQS** (V1.1) | `@aws-sdk/client-sqs`, sqs-consumer | messages/mo from jobs | per request (64 KB chunks) | MEDIUM | FIFO; long-poll cost; DLQ |
| **CloudFront** (V1.1) | static asset dirs, CDN answer | GB, requests, function invocations | egress, requests | LOW | origin shield; price classes |
| **KMS** (V1.1) | encryption flags | key count, API calls | key-mo, requests | MEDIUM | default AWS-managed keys are free |
| **Aurora** (V1.1) | scenario, not detection | ACU or instance, I/O mode, storage | instance/ACU-h, storage, I/O | MEDIUM | I/O-Optimized break-even |

Each service module implements one interface: `detect(evidence) → NodeSpec`, `size(load, policy) → Resource`, `price(resource, priceBook) → CostLine[]`, `explain(resource) → text`, and ships its own edge-case tests.

---

## Part 11 — Pricing engine (§23, §60–§62, §K)

### 11.1 Data source decision
| Option | Needs AWS credentials? | Verdict |
|---|---|---|
| **Price List Bulk API** (public JSON files: index → per-service → per-region `current` files) | **No** (plain HTTPS) | **Primary source** (offline-friendly, credential-free) |
| Price List Query API (`GetProducts`) | **Yes** (IAM `pricing:GetProducts`, SDK) | Optional, for targeted refresh only when the user has credentials |
| AWS Pricing Calculator | no public API [per brief] | not used |
| Hand-typed table | — | **removed** |
Large offers (EC2) are hundreds of MB: the **builder script** downloads, filters (Linux, Shared tenancy, On-Demand, selected regions/families) and stores compact JSON.

### 11.2 Layers
```
PricingProvider (interface: get(service, filters) → PriceLine[])
  ├─ VersionedSnapshotProvider   (shipped in package: pricing-snapshot/<yyyy-mm-dd>/<service>-<region>.json.gz; default, offline)
  ├─ CachedCatalogProvider       (~/.cache/cloud-meter/pricing/… ; refreshed by `cloud-meter pricing update`)
  └─ LiveBulkProvider            (fetches bulk files; only when --online/update; verifies publicationDate / version)
```
Resolution order: user-pinned snapshot → cache (if fresher than snapshot) → shipped snapshot. **Estimates never silently hit the network**; `--offline` is the CI default? [P: yes, CI uses the pinned snapshot for determinism; `pricing update` is an explicit step or scheduled job.]

### 11.3 Answers to the pricing questions
| Question | Answer |
|---|---|
| Fetch | HTTPS GET of bulk `index.json` → offer URLs; parse products/terms; retry with backoff; timeouts; size guard; gzip |
| Cache | user cache dir (`%LOCALAPPDATA%` / `~/.cache`), plain files + `manifest.json` (hash, publicationDate, fetchedAt, source URL) |
| Version | snapshot id = AWS `publicationDate` (+ our normaliser version); stored in every estimate |
| Region | price files are per region; the engine maps region code → location name via the index; unsupported → typed error, never fallback to another region silently |
| Currency | USD from AWS. Other currencies only as **display conversion** with user-supplied or cached rate, printed as "converted at 1 USD = X (source, date)"; JSON always keeps USD |
| Price-change detection | compare `publicationDate` / per-offer `version`; `pricing status` shows age; report warns when snapshot > 60 days [?] |
| Offline | use shipped snapshot; report "Pricing: snapshot 2026-MM-DD (offline)" |
| API failure | keep previous cache; exit code unaffected for estimate, WARN; `pricing update` fails non-zero |
| Provenance in output | `pricing: {source, snapshotId, publicationDate, fetchedAt, region, currency, assumptions[]}` and each `CostLine.priceRef` |
| Stale | age thresholds: OK <30 d, WARN 30–90, STALE >90 (Pricing confidence drops: HIGH→MEDIUM→LOW) |
| New/discontinued SKU | lookup by attributes (family, vCPU, memory) not by literal SKU name; missing → "unsupported SKU" recorded, cost line flagged, Mapping confidence lowered |

### 11.4 Purchase models (§61) and currency (§62)
Default **On-Demand only**. Savings Plans / Reserved / Spot are **explicit opt-in scenarios** (`--purchase savings-plan-1y`) computed only for Fargate/EC2/RDS/ElastiCache where the price file has terms, and always displayed beside On-Demand with "commitment risk" text (1-y/3-y lock-in, no-upfront/partial). Free tier: **excluded by default** (accounts differ); optional `--free-tier` for new accounts. Currency: USD native; EUR/GBP/INR display conversion only (see table).

---

## Part 12 — Other answers to numbered sections

**§12–§15** covered in Parts 7–8. **§17** Part 9. **§32 AWS reality check / §48–§49 account integration / Compute Optimizer**: all **post-V2, optional, least-privilege**:
- Reading existing resources/CloudWatch/Cost Explorer/CUR/Compute Optimizer needs read-only IAM (`ce:GetCostAndUsage`, `cloudwatch:GetMetricData`, `compute-optimizer:Get*Recommendations`, `ec2/ecs/rds:Describe*`, tags via `tag:GetResources`); CUR requires an S3 bucket the user configures.
- Design hook now: a `RealityProvider` interface and an `observed` section in the JSON (empty in V2), so `Estimated → Actual → Variance → model correction` (§59) is a data-only addition. Compute Optimizer output is stored under `sources.awsComputeOptimizer` and rendered separately from Cloud-Meter's own model ("AWS says X; Cloud-Meter static model says Y").
**§31 Runtime bridge**: `analyze` will write `observed-metrics.json` (schema-versioned) once it is real (needs the load generator fixed); the Workload Model accepts `Quantity.source='measured'` overrides, and confidence is recomputed. No estimator rewrite required.
**§36–§37 edge cases**: encoded as fixtures/tests in Part 18. Windows first-class: no shell-outs for core logic (Node `fs`/`path` only), `execFile` instead of `exec`, `path.win32`-safe globbing, no `lsof`/`netstat` in the estimation path, colour detection via `NO_COLOR`/`FORCE_COLOR`/TTY, CRLF-tolerant parsing, long-path safe. CI matrix: windows-latest, ubuntu-latest, macos-latest × Node 18/20/22, plus a Docker run.
**§43–§46 CI/CD**: gates in Part 14. **Architecture diff (§46)**: V1.1 — the `ArchitectureModel` is diffable by node id/type, so `+ SQS`, `~ DB engine` output is cheap; ship in the phase after cost regression, not V1.
**§47 Security & privacy**: Part 16.
**§50 Well-Architected**: only checks provable from code+plan; each as `{check, evidence, confidence, impact, recommendation}`. V2 ships a small set: Security (DB not publicly accessible; secrets not in code/env files committed; encryption at rest on data stores; no plaintext DB password output), Reliability (single instance without health check; single-AZ DB in production tier; no backups), Cost Optimization (NAT-heavy egress vs endpoints, over-large tasks vs load, unbounded log retention), Performance (unbounded pagination, missing pool limits, sync heavy work), Operational Excellence (no logging/alarms configured, no IaC), Sustainability (ARM/Graviton available). Everything else is out of scope and stated as such.
**§52 Metrics**: five dimensions in §4; plus *Production Readiness* = checklist pass rate (Well-Architected subset), and *Cost Efficiency* only when a runtime baseline exists. No single composite score.
**§53 AI**: Part 15.
**§54 Dependencies**: Part 17.
**§55 Performance of the tool**: Part 13.
**§62–§64**: currency above; region: unsupported region ⇒ error listing supported regions and how to add (`pricing update --region`); service not available in region ⇒ resource flagged unavailable and scenario excluded. Multi-region: model nodes carry a `region` attribute and the plan is a set of per-region sub-plans; V2 supports **single region**, data model accepts more (active/passive adds replica + cross-region transfer lines later).
**§68 generation safety**: before writing any `.tf`, `generate` computes the plan's fingerprint (resource kinds, counts, sizes) from the *plan file* and checks the generated Terraform against it (e.g. parse the rendered HCL for `desired_count`, instance class, AZ count via a tiny structured-output layer or by generating from the plan values and asserting equality on the same variables). Mismatch ⇒ abort, nothing written; write to temp dir then atomic rename.
**§69 Backend service**: keep the engine a library (`@cloud-meter/engine` internal module boundary) with a thin CLI; everything that touches source code stays local forever. A hosted service, if ever built, only receives **structured, anonymised profiles** (no code, no paths) and serves price snapshots, benchmark data and optional calibration models; it is optional and off by default.

---

## Part 13 — Performance of Cloud-Meter itself (§55)
- Traversal: `readdir` with `withFileTypes`, bounded concurrency (e.g. 8–16 async workers), honour `.gitignore` + default ignores (node_modules, dist, build, .next, .turbo, coverage, vendor, out, .git, large data dirs), skip binaries by extension + size cap, per-file size cap (e.g. 1 MB; larger flagged not parsed), total time budget with partial-result flag.
- Tiered scanning: (1) manifests/configs (cheap, decisive), (2) targeted regex/`import` scans, (3) full AST **only** for files that pass a cheap prefilter (imports of relevant modules, route/controller patterns). Most files never hit Babel.
- Incremental cache: `.cloud-meter/cache/scan.json` keyed by (path, size, mtime, hash of relevant content, analyzer version); unchanged files reuse evidence. CI can restore the cache or run cold deterministically.
- Determinism: sorted traversal, stable ordering of evidence, no timestamps in the hashed portion of outputs.
- Monorepo: detect workspaces first, scan packages independently (parallel), aggregate.
- Targets (to be verified by benchmarks, not promises): small repo <2 s, 5k-file repo <15 s cold / <3 s warm, memory <500 MB with cap.

---

## Part 14 — CLI, reports, JSON, config, CI

### 14.1 Report (terminal), layout
```
☁ CLOUD-METER · Static Estimate (STATIC — requires runtime validation)
Project  orders-platform      Scan 2.1 s · 412 files · coverage 97 %
Pricing  AWS Bulk snapshot 2026-.. · us-east-1 · USD · on-demand · age 12 d

Architecture   api NestJS/Node20 · web Next.js · PostgreSQL(Prisma) · Redis(BullMQ) · S3
Confidence     Architecture HIGH · Workload LOW · Mapping MEDIUM · Pricing HIGH   ⇒ Overall LOW (workload)

Workload       MAU 700k [user] · 50 req/user/day [default*] · avg 101 rps · peak 486 rps · egress 1.4 TB/mo

Estimate (Balanced, Production tier)          expected   likely range     bounds
  Compute   Fargate api+web+worker              $…       $… – $…
  Database  RDS PG  (Multi-AZ off)              $…
  Load balancer / NAT / Data transfer           $… / $… / $…
  Storage / Observability / Backups             $… / $… / $…
  ─────────────────────────────────────────
  Total                                         $…       $… – $…       $… – $…

Scenarios   Cost-optimized $…   Balanced $…   High availability $…   (Serverless $… [eligible])
Scaling     ×2 $…  ×5 $…  ×10 $…   (steps: api tasks 18→36→90; DB class change at ×5)
Sensitivity Traffic HIGH · Database HIGH · Network HIGH · Storage LOW
Top drivers 1 RDS compute 31 %  2 NAT 22 %  3 Fargate 19 % …
Risks       ⚠ DB scaling uncertainty (conn limit at ×5)  ⚠ NAT per-GB depends on unknown external API volume
Verify      1 peak RPS  2 DB size/growth  3 external egress  4 run `cloud-meter analyze`
Budget      $500 → ✓ within budget (Balanced)   ✗ HA $610 exceeds
```
Modes: default summary, `--explain` (per-line why/assumptions/evidence), `--json`, `--markdown` (PR comments), `--quiet`. Colour off automatically for `NO_COLOR`/non-TTY.

### 14.2 JSON v2 (stable, versioned)
```jsonc
{
  "schema": "cloud-meter.estimate/2",        // semver of the schema; additive changes = minor
  "tool": { "version": "…", "analyzerVersion": "…", "engine": "v2" },
  "generatedAt": "…",                        // excluded from "reproducibilityHash"
  "reproducibilityHash": "sha256(...)",      // over architecture+workload+plan policy+priceSnapshot+tool versions
  "project": { "name": "", "rootHash": "", "coverage": { "filesScanned": 0, "parseFailures": 0, "skipped": [] } },
  "architecture": { "schema": "cm.arch/1", "nodes": [], "edges": [] },
  "workload": { "schema": "cm.workload/1", "inputs": {}, "derived": {}, "perNode": {} },   // Quantities
  "assumptions": [ { "id": "", "text": "", "quantity": "", "source": "default", "range": [0,0,0] } ],
  "plan": { "schema": "cm.plan/1", "scenario": "balanced", "resources": [] },
  "scenarios": [ { "id": "", "label": "", "policy": {}, "plan": {}, "cost": {}, "risks": [] } ],
  "cost": { "currency": "USD", "total": { "low": 0, "expected": 0, "high": 0, "likely": [0,0] }, "lines": [], "drivers": [], "scaling": [], "sensitivity": [] },
  "confidence": { "architecture": {"label":"HIGH","score":0.9,"reasons":[]}, "workload": {}, "mapping": {}, "pricing": {}, "overall": {} },
  "risks": [], "wellArchitected": [], "verify": [],
  "evidence": [ { "id": "", "component": "", "file": "", "range": [0,0], "method": "", "strength": 0 } ],
  "pricing": { "source": "bulk-snapshot", "snapshotId": "", "publicationDate": "", "fetchedAt": "", "region": "", "currency": "USD", "stale": false },
  "gates": { "budget": {}, "regression": {}, "confidence": {} },
  "observed": null                            // reserved for runtime/AWS-reality bridge
}
```
Versioning: `schema` string; readers accept same major; a migrator per major (`v1 workload.json → v2`) ships in the tool. `estimate --json` prints only this object on stdout (logs to stderr).

### 14.3 Config (`cloud-meter.config.json` or `.yaml`, validated, fail-closed)
```
budget:        { maxMonthly, maxScenario:{name:limit}, maxIncreasePct, maxUncertaintyPct }
gates:         { minConfidence: "MEDIUM", failOnUnsupported: true, failOnRiskHigh: false, regression:{ baseline:"path|git:ref", maxIncreasePct:20 } }
defaults:      { region, tier, purchaseModel:"on-demand", currency:"USD", freeTier:false }
workload:      { mau, dau, requestsPerUserPerDay, shape, peakHourShare, … }  // each scalar or {low,expected,high}
overrides:     { path: ".cloud-meter/overrides.json" }  // component corrections
scan:          { include:[], exclude:[], maxFileBytes, maxFiles, respectGitignore:true }
pricing:       { mode:"snapshot|cache|online", snapshot:"latest|<id>", maxAgeDays:60 }
privacy:       { allowNetwork:false|"pricing-only", ai:{ enabled:false } }
```
Invalid config ⇒ **exit code 2 with a precise message** (never silently ignored — fixes today's fail-open gate).

### 14.4 CI gates and exit codes
Exit: `0` ok · `1` gate failed (budget/regression/confidence/risk) · `2` usage/config/input error · `3` internal error · `4` pricing unavailable & required · `130` interrupted.
Gates (all optional, config- or flag-driven): monthly budget; per-scenario budget; cost-increase vs baseline (percent and absolute); max uncertainty (range width); minimum confidence (overall or per dimension); unsupported architecture; high-risk findings. Output includes the primary drivers when a gate fails.

### 14.5 Cost regression and architecture diff (§45, §46)
Baseline = a previous `estimate.json` (file or `git:ref:path`). Comparison is **only valid** when inputs are comparable, so the tool diffs the *reproducibility inputs*: same workload assumptions and same pricing snapshot ⇒ delta is due to code/architecture; different snapshot ⇒ report "price change vs architecture change" split by recomputing the baseline plan with the new price book (so a price update does not masquerade as a code regression). Architecture diff: by node id/type from the model (`+ queue`, `~ database engine`). Ship regression in V1.x, diff in the following phase.

### 14.6 Persistence (§40, §41)
| File (under `.cloud-meter/`) | Kind | Commit? | Notes |
|---|---|---|---|
| `overrides.json` | user config | **yes** | schema-versioned; fingerprinted |
| `workload.json` (v2) | user inputs | optional | saved answers to skip prompts (`--reuse`) |
| `estimate.json` | reproducible artifact | optional (CI baseline) | contains reproducibilityHash |
| `architecture.json` | derived artifact | no (regenerable) | evidence + graph |
| `plan.json` | derived, **consumed by `generate`** | optional | the shared plan |
| `cache/scan.json`, `cache/pricing/*` | cache | **no** (gitignored) | keyed by analyzer/pricing version |
Reproduce an old estimate: `cloud-meter estimate --from estimate.json --pricing <snapshotId>` re-computes with the recorded versions; if the snapshot isn't available locally it says so and offers `pricing fetch <id>` (only latest is guaranteed retrievable from AWS; therefore snapshots used for baselines should be committed or archived in CI artifacts [?]).
Migration: each file has `schema`; loaders run `migrate(from→to)`; unknown newer majors ⇒ refuse with instructions; corrupt file ⇒ ignore cache/refuse user config, never crash.

---

## Part 15 — AI question (§53)
Answer: **optional narrator, never a calculator.**
- Core estimate, sizing and pricing: deterministic, no AI in the loop.
- Possible value: (1) interpret ambiguous source when static evidence conflicts, (2) draft plain-English explanations, (3) propose *candidate* workload assumptions. All three are **advisory**: outputs are validated against a JSON schema, clamped to ranges, stored as `source:'ai'` (never above `default` weight), and shown as suggestions the user must accept.
- Privacy: off by default; when enabled sends only the structured architecture profile and question text (never source or paths); provider is pluggable (Gemini today; local model later); `--no-ai` and config `ai.enabled=false` are respected in CI. Hallucination control: schema validation, range clamps, refusal to affect totals without user acceptance, and a "why should I trust this" line (inputs used).
- V2 recommendation: keep the existing Gemini integration behind the same interface, add a timeout and consent line; do not expand AI scope until benchmarks show it improves accuracy.

---

## Part 16 — Security and privacy (§47, §N)
| Topic | Decision |
|---|---|
| Analysis location | 100 % local |
| Network in estimate path | none by default (snapshot). Only `pricing update`/`--online` contacts `pricing.us-east-1.amazonaws.com`; AI (if enabled) contacts its provider with the structured profile only |
| Telemetry | none. If ever added: opt-in, documented, anonymous, disabled in CI |
| Credentials | never required for estimate. AWS credentials only for optional account integrations; use the default credential chain, never store them; prefer read-only roles |
| `.env` files | do **not** read values. Scan keys only; for URL-like values read only the scheme prefix (`postgres://`) with a bounded read and discard the rest; never log or persist values; skip by default `*.production*` unless `--scan-env` |
| Secret redaction | any evidence note is passed through a redactor (keys/tokens/URLs with credentials) before storage/print |
| Stored evidence | `file`, line range, method, content hash — **no source snippets** unless the user passes `--evidence-snippets` (then redacted and length-capped) |
| Supply chain | pin dependency majors, lockfile committed, `npm audit` in CI, `--ignore-scripts` guidance, provenance on publish |
| Path safety | validate target path exists and is a directory; refuse to write outside `.cloud-meter/` and `cloud-meter-out/`; no path taken from JSON files without normalisation |
| Generated IaC | validate all values (region, names) against allow-lists; render with a safe encoder (`<%-` only after validation) |

---

## Part 17 — Dependency strategy (§54)
| Package | Why | Problem solved | Size/startup | Risk/maintenance | Alternative | Decision |
|---|---|---|---|---|---|---|
| `zod` (or `valibot`) | runtime schema validation of config/JSON/persisted files/AI output | fail-closed input, versioned schemas | zod ~50–60 KB min; valibot smaller | very active | hand-written guards | **Add** (valibot if size matters) |
| `yaml` | expert workload/config in YAML | ergonomic inputs | small | active | JSON only | **Optional** (skip in V1) |
| `picomatch`/`fast-glob` or Node 22 `fs.glob` | ignore patterns + `.gitignore` semantics | correct ignore | small | active | `ignore` pkg | **Add `ignore`** (tiny, gitignore-accurate) |
| `p-limit` | bounded concurrency | scan speed/determinism | tiny | active | hand-rolled | **Add or hand-roll** (10 lines) |
| `@aws-sdk/client-pricing` | Query API | needs creds | big | maintained | plain `fetch` on Bulk files | **Do not add** (Bulk via `fetch` + `zlib`) |
| `undici`/global `fetch` | HTTP | Node ≥18 has `fetch` | 0 | built-in | — | **Use built-in** |
| `tree-sitter` | multi-language parsing | native builds hurt Windows/CI | heavy | native modules | Babel for JS/TS only | **Do not add** in V2 |
| `ts-morph` | already unused, heavy | — | large | — | Babel | **Removed already** |
| `@babel/*` | JS/TS AST | keep | medium | active | `oxc-parser`, `swc` (native) | **Keep**, prefilter to limit use |
| `hdr-histogram-js` | real load latency (analyze, later) | real percentiles | small | modest | own | later |
| `cli-table3`, `chalk`, `ora`, `commander`, `@inquirer/prompts` | UX | keep | already in | active | — | keep |
| `ejs` | templates | keep for now; consider none/HCL builder | small | fine | JSON/HCL emit | keep, re-evaluate for plan-driven modules |
Rule: no new dependency without this table row filled in a PR.

---

## Part 18 — Testing, fixtures, accuracy (§56–§59)

### 18.1 Test layers
1. **Unit**: each pure formula (traffic, compute, DB, LCU, NAT, storage, logs), quantity arithmetic, confidence combination, validators.
2. **Property tests** (fast-check): monotonicity (more load never lowers cost), range ordering (`low ≤ expected ≤ high`), scale invariances, no NaN/negative, integer-cents rounding stable.
3. **Golden fixtures** (below) → snapshot of `architecture.json` (detection) and of key `estimate.json` fields with the pinned price snapshot.
4. **Pricing**: parser tests against small recorded bulk-file excerpts; missing SKU; unsupported region; corrupted/partial download; timeouts (mock server); offline; stale detection.
5. **CLI e2e** (spawn the built binary): exit codes for every failure class, `--json` stdout purity, `--ci`, non-TTY, Ctrl+C/Esc via a pty (node-pty in CI only), Windows PowerShell/cmd path handling, `NO_COLOR`.
6. **Regression**: previous vs new estimate, price-snapshot change vs code change attribution, analyzer version bump.
7. **Cross-platform matrix**: windows/ubuntu/macos × Node 18/20/22.
8. **Terraform contract**: `terraform init -backend=false && validate` on generated output for every fixture; plan-vs-HCL equality assertions.

### 18.2 Fixtures (realistic, generated by a script; not one `server.js`)
`nest-prisma-postgres` (layered controllers/services/repositories/workers/prisma/Dockerfile) · `express-mongoose-mongodb` (currently undetected) · `next-fullstack-prisma` · `fastify-drizzle-mysql` · `monorepo-web-api-worker` (pnpm workspaces) · `serverless-lambda-dynamodb` · `worker-only-bullmq` · `frontend-only-static` · `ambiguous-mixed` (Express + Nest leftovers) · `inefficient` (unbounded queries, N+1, uploads through API) · `large-app` (5k+ files, generated code) · `compiled-only` (dist) · `broken` (invalid package.json, unreadable files) · `empty`.

### 18.3 Accuracy benchmark (§58, §59)
- **Detection**: labelled corpus (≈40 real open-source backends + the fixtures) with hand-labelled components. Metrics per component type: precision, recall (false-positive / false-negative rates), F1; target thresholds set *after* the first run, not promised.
- **Workload inference**: compare inferred quantities (route counts, pool sizes, presence of queue/cache) to labels; workload numbers driven by user input are not "accuracy"-measured.
- **Resource selection**: for apps with published or contributed deployment info (and for the maintainers' own services), compare recommended task count/DB class to reality; report exact/±1-class rates.
- **Cost error**: `APE = |predicted − actual|/actual`, aggregate MAPE and median APE; **interval coverage**: fraction of actuals inside the 'likely range' (calibration target ≈ nominal; if coverage is 50 % for a range we call 80 %, widen it).
- **Confidence calibration**: bucket predictions by confidence label and check realised error per bucket; HIGH must have lower error than LOW or the labels are wrong.
- Data source for actuals: consenting users' Cost Explorer/CUR exports (opt-in, anonymised), our own deployments, and public case studies. Until benchmarks exist the tool states "not benchmarked" in `--about` and docs; **no accuracy claim ships before that**.
- Feedback loop (§59): `estimate.json` + actual cost → `variance.json`; aggregated offline to adjust default assumption ranges (versioned assumptions file), never silently mutating user estimates.

---

## Part 19 — Migration (§O) and implementation phases (§P)

### 19.1 Compatibility promise
`cloud-meter`, `cloud-meter analyze`, `cloud-meter estimate`, `cloud-meter generate` keep working. During the transition: `estimate --engine v1|v2` (default `v1` until parity gates pass, then `v2`; v1 removed one minor later). `generate` accepts either a legacy `workload.json` (via an adapter that builds an Architecture Model + Plan from the old SKUs) or the new `plan.json`. Existing flags are preserved as aliases (`--mau`, `--pattern`, `--region`, `--json`, `--ci`, `--framework/--orm/--database` → overrides, `--sizing resource-based` → "expert: explicit resources"). `--provider gcp|azure` produces a clear "unsupported" error instead of silent AWS.

### 19.2 Phases (each independently shippable; rollback = keep v1 default)
Legend per phase: **Goal / Files / New / Modified / Deps / Tests / Acceptance / Risks / Rollback**.

**Phase 0 — Stabilise v1 (prerequisite; from AUDIT P0)**
Goal: remove known crashes and silent-wrong behaviour before building on them. Files: `iac/templates/*`, `iac/compiler.ts`, `commands/*`, `core/interviewer.ts`, `analysis/budget.ts`, `config/index.ts`. New: `src/errors.ts` (typed errors + exit codes), input validators. Deps: none (or zod). Tests: e2e CLI harness (first version), generate for no-DB/no-compute/mysql, invalid input matrix, budget fail-closed. Acceptance: no stack traces for user errors; exit codes 0/1/2/3; generate never leaves partial output; every audit "VERIFIED" defect has a regression test. Risks: behaviour change in CI users → note in changelog. Rollback: git revert per fix.

**Phase 1 — Schemas, Quantity and Evidence core**
Goal: the type system everything else uses. New: `src/model/{quantity,evidence,architecture,workload,plan,estimate,confidence}.ts`, `src/model/schema/*` (validators), `src/persist/{store,migrate}.ts`. Modified: `core/paths.ts`. Deps: zod (or valibot). Tests: unit + property tests for Quantity arithmetic, schema round-trip, migration v1→v2 workload. Acceptance: all models serialisable, versioned, validated; `Quantity` ops preserve ordering; 100 % of model code covered. Risks: over-design → keep to fields used by V1 services. Rollback: pure additions.

**Phase 2 — Scanner v2 (evidence engine)**
Goal: replace 3-enum detection with evidence + graph. New: `src/scan/{walker,ignore,cache}.ts`, `src/scan/detectors/{manifest,lockfile,env-keys,docker,compose,prisma,typeorm,drizzle,routes,queues,cache,storage,external,network,iac-hints}.ts`, `src/scan/graph-builder.ts`, `src/scan/confidence.ts`. Modified: `detectors/topology-detector.ts` → thin adapter producing legacy `TopologyResult` from the graph (keeps v1 working). Deps: `ignore`. Tests: golden fixtures (§18.2), evidence snapshots, contradiction cases, monorepo, compiled-only, broken package.json, perf test on generated 5k-file repo. Acceptance: detects mongoose/pg/mysql2/etc. (fixes audit gap), multi-service monorepo graph correct on fixtures, coverage stats reported, scan of 5k files <15 s cold. Risks: false positives → each detector must have negative fixtures. Rollback: adapter keeps v1 output identical for existing fixtures until flag flip.

**Phase 3 — Workload model + traffic + questions**
Goal: Quick/Detailed/Expert/CI modes and validated traffic maths. New: `src/workload/{traffic,defaults,validate,assumptions}.ts`, `assumptions/v1.json` (versioned defaults with notes), `src/ui/questions.ts` (question engine driven by "component present & sensitivity"). Modified: `core/interviewer.ts` (delegates), `ui/prompts.ts`. Tests: formula tables, impossible-input matrix, question-selection tests (Q6–Q9 appear only with evidence), Esc/Ctrl+C. Acceptance: sanity summary printed; ≤5 questions in Quick; CI mode never prompts; impossible inputs rejected with exit 2. Risks: default assumptions being wrong → ranges + labelled DEFAULT + benchmark later. Rollback: engine flag.

**Phase 4 — Pricing engine**
Goal: replace the hand table with a provider stack. New: `src/pricing/v2/{provider,snapshot,bulk-fetch,normalize,cache,lookup,region-map,age}.ts`, `scripts/build-pricing-snapshot.mjs`, CLI `cloud-meter pricing update|status|list`. Deps: none (fetch, zlib). Tests: recorded bulk fixtures, corrupted downloads, timeouts, offline, unsupported region, stale detection, price-change attribution. Acceptance: Fargate, ALB, NAT, RDS, S3, CloudWatch, data transfer prices come from the snapshot with `priceRef`; no hard-coded prices remain in `src/`; `--offline` works; snapshot age shown. Risks: AWS file format drift → normaliser has schema checks and fails loudly; snapshot size → filter to supported regions/services. Rollback: v1 catalog remains behind `--engine v1`.

**Phase 5 — Sizing engines V1 services**
New: `src/estimate/services/{fargate,alb,nat,transfer,rds,s3,cloudwatch,ecr,secrets}.ts`, `src/estimate/policy.ts` (tiers), `src/estimate/plan-builder.ts`. Tests: unit per formula + property tests, edge cases per matrix row, golden estimates on fixtures. Acceptance: for each fixture the plan contains ALB+NAT+storage+logs when the tier says so, min/typical/peak tasks output, DB class chosen by rules with recorded reasons. Risks: constant choices (CPU ms/request) — isolated in `assumptions/`. Rollback: flag.

**Phase 6 — Scenarios, ranges, sensitivity, drivers, explanations**
New: `src/estimate/{scenarios,ranges,sensitivity,drivers,explain,wa-checks}.ts`. Tests: monotonicity, range coverage math, scale steps, driver sums equal total. Acceptance: three scenarios + optional Lambda where eligible; ×2/×5/×10 table; tornado list; per-line explain chain complete (evidence→assumption→formula→price). Risks: range width too large to be useful → show both "bounds" and "likely". Rollback: hide sections via flag.

**Phase 7 — CLI UX, report, JSON v2, config, gates**
New: `src/report/{terminal,markdown,json}.ts`, `src/gates/*`, `src/config/schema.ts`. Modified: `commands/estimate.ts`, `bin.ts`, `analysis/budget.ts`. Tests: exact-output snapshots (colour off), JSON schema conformance, CI gates and exit codes, non-TTY, Windows PowerShell run. Acceptance: report matches §14.1; JSON validates against published schema; every gate has a passing/failing test; budget config invalid ⇒ exit 2. Risks: output churn → snapshot review. Rollback: `--format legacy`.

**Phase 8 — Terraform from the Plan**
Goal: `generate` consumes `plan.json`. Modified: `iac/compiler.ts`, templates (conditional, name prefix, variables), `commands/generate.ts`. Tests: plan→HCL equality assertions, `terraform validate` in CI for all fixtures, no-DB/worker-only/multi-AZ variants, injection tests (bad region). Acceptance: estimate resource counts equal generated resource counts (assertion), atomic writes, non-TTY overwrite requires `--force` or exits non-zero. Risks: Terraform surface area → start with the V1 service set only. Rollback: legacy compiler retained.

**Phase 9 — Regression, diff, and reality-bridge hooks**
New: `src/compare/{regression,arch-diff}.ts`, `observed` section reader, `variance` tool. Tests: price-vs-code attribution, diff cases. Acceptance: PR-comment markdown demonstrates `+SQS +Worker` and % change. Rollback: opt-in commands.

**Phase 10 — Benchmarks and calibration**
New: `bench/` corpus + runner + report; docs of measured accuracy. Acceptance: published metrics (detection F1, MAPE, interval coverage, calibration) — claims in README reference these numbers.

**Phase 11 (later) — V1.1 services**: Lambda/API GW, ElastiCache, SQS, CloudFront, KMS, Aurora, VPC endpoints; each with its matrix row, tests and fixtures.

### 19.3 Definition of Done for "Static Estimation V2" (§Q)
1. Every V1 matrix service has detection, sizing, pricing, explain and edge-case tests; no hard-coded price in `src/`.
2. Estimate and generated Terraform derive from one `plan.json`; an automated assertion proves resource counts/sizes match on every fixture.
3. `estimate` produces min/typical/peak scaling, three scenarios, low/expected/high (+likely) ranges, ×2/×5/×10 table, top cost drivers, risks, and a verify list.
4. All five confidence dimensions are computed, shown as labels, and never 100 %; contradictions are surfaced.
5. Every printed number is traceable via `--explain` and `provenance` in JSON.
6. Fail-closed: invalid input/config/gate ⇒ deterministic exit code 2; budget/regression/confidence gates work in CI; `--json` stdout is a single valid JSON document.
7. Offline-safe: works with the shipped price snapshot without network; snapshot age shown and stale warnings emitted.
8. Windows, macOS, Linux × Node 18/20/22 CI matrix green; PowerShell/cmd tested; Ctrl+C/Esc behave.
9. Performance: numbers measured (small repo, 5k-file repo, monorepo) and recorded in the repo; no unbounded memory.
10. Security: no source upload, no env values stored, redaction tests pass, no credentials required.
11. Detection benchmark and cost-error benchmark run in CI on the fixtures; published metrics; README claims limited to measured results.
12. Backwards compatibility: the four existing commands and flags work; legacy `workload.json` migrates; `--engine v1` fallback exists until parity gates pass.
13. Coverage gate on new code (e.g. ≥85 % lines, all formulas 100 % branch).

---

## Z. Decisions I need from you before any implementation
1. **Phase 0 first?** I recommend fixing the audit P0 defects (generate crash, input validation, fail-closed gate) *before* V2, since V2 builds on them. OK?
2. **Default mode = Quick/Hybrid** (≤5 questions, workload confidence stays LOW unless answered). Agree?
3. **Pricing default**: shipped snapshot + explicit `pricing update` (no network in `estimate`). Agree, and are you OK committing/shipping a compact snapshot inside the npm package (size to be measured, target a few MB)?
4. **Scope of V1 services**: Fargate, ALB, NAT, RDS, S3, CloudWatch, transfer, ECR, Secrets Manager. Lambda/ElastiCache/SQS/CloudFront/Aurora in V1.1. Is that the right cut, or must SQS/Redis be in V1?
5. **Architecture Model as the central artifact** (`plan.json` shared with Terraform). This is the biggest structural commitment; confirm.
6. **`analyze` (dynamic)**: it currently simulates its numbers. Should I plan a separate track to make it real (needed for the runtime bridge), or relabel it "what-if simulator" for now?
7. **Dependencies**: OK to add `zod` (or valibot) and `ignore`; and to avoid AWS SDK/tree-sitter?
8. **AI**: keep optional Gemini narrator with consent + timeout, or remove AI from the V2 scope entirely?
9. **Accuracy claims**: agree that nothing about "accuracy" appears in docs/CLI until Phase 10 produces measurements?
10. **Where does the benchmark corpus and "actual cost" data come from** (your own projects? volunteers?). Without real actuals, Phase 10 can only measure detection, not cost error.

---

## Progress log

Approval received with the recommended defaults (Phase 0 first, Quick/Hybrid mode, shipped price snapshot, V1 service cut, Architecture Model as the shared artifact, `analyze` relabelled for now, `zod` + `ignore` allowed, AI optional, no accuracy claims before Phase 10).

| Phase | Status | Evidence |
|---|---|---|
| 0 Stabilise v1 | **Done** | see AUDIT.md "Phase 0 status"; end-to-end CLI tests; generated HCL syntax-checked and reference-checked for 6 stacks (`terraform validate` still to be run on a machine with Terraform) |
| 1 Schemas, Quantity, Evidence, persistence | **Done** | `src/model/*` (Quantity with provenance and interval arithmetic, Confidence, Evidence + redaction, Architecture/Workload/Plan/Estimate schemas with integrity checks, v1->v2 migration) and `src/persist/store.ts` (versioned envelope, migrations, atomic writes, config/artifact/cache corrupt-file policy). 110 new tests incl. seeded property tests; 5 deliberate code mutations were all caught. Only new dependency: `zod`. Nothing user-visible changed: the CLI does not use these modules yet. |
| 2 Scanner v2 (evidence engine) | **Done** | `src/scan/*` + new `cloud-meter scan` command. Walker (deterministic order, nested .gitignore, no symlink following, hard limits with a `truncated` flag), data-driven technology catalog, extractors (package.json, .env names+schemes only, Prisma, compose, Dockerfile, Drizzle/Knex/TypeORM config, serverless/deploy hints), Babel AST facts (imports, bootstrap calls, queue consumers vs producers, listen ports, route counts by tracked router variables, ORM dialects), graph builder (services/workers/schedulers/functions, shared infra nodes, edges, monorepo workspace resolution, contradiction warnings), per-file cache keyed by size+mtime (cold, warm and no-cache scans proven identical), real architecture confidence. `estimate` now runs on it through a compatibility adapter. 447 tests (24 files); 9 deliberate scanner mutations all caught. Measured: 5,000 files 6.9 s cold / 0.3 s warm, 20,000 files 26 s / 0.7 s, peak RSS about 420 MB. |
| 3 Workload model + traffic + questions | **Done** | `src/workload/*`: versioned defaults (each with a range and a written reason), traffic formulas with interval propagation (checked against a hand-calculated example: 700k MAU x 50 req/day, business hours => avg 243.1 rps, peak 291.7 rps, 3.9 TB/month egress), validation of impossible combinations, importance-weighted workload confidence, the question catalogue (each question carries why / what changes / services / what if skipped; Quick asks exactly 5), Expert-mode workload file (strict, ranges allowed). `estimate` gained `--requests-per-user --shape --tier --workload --detailed --infer --allow-extreme`, accepts `50k`-style numbers, skips questions already answered, discloses AI data egress (off by default; accepted values are marked "inferred"), prints the workload with assumptions, and saves `.cloud-meter/workload.v2.json`. Legacy pricing/Terraform inputs are unchanged. 668 tests (30 files); 10 deliberate mutations of the workload logic all caught. Not done in this phase: the workload does not yet drive sizing (Phase 5). |
| 4 Pricing engine | Not started | next |

**Phase 1 notes and small deviations from the plan**
- Evidence "independence" is by detection method: ten `import express` lines count as one observation; different methods combine as independent witnesses (noisy-OR), capped at 0.95.
- `Quantity` operations are interval arithmetic and only defined where they are sound (multiplication/division require non-negative operands, the divisor must be strictly positive); anything else throws instead of returning a misleading number.
- The v1 workload file is left untouched for now; `migrateLegacyWorkload` is ready for the adapter that lets `generate` accept either format (Phase 8).
