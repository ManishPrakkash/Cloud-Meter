# Cloud-Meter — Production-Readiness Audit

Audited version: `0.1.1` (branch `dev`, uncommitted refactor), Node v24.16, Windows 11.
Method: read every source file, then ran the built CLI (`node dist/bin.js …`) against
throw-away sample projects (Express+Prisma+Postgres, Express+Mongoose, empty project) and
a local HTTP server. Everything marked **VERIFIED** was executed; everything marked
**UNVERIFIED** could not be, and the reason is stated.

**Bottom line:** the project is a good *prototype*. `estimate` works on the happy path, but
`generate` crashes for the most common app shape (no database), and `analyze` does not
measure anything: its load generator is a simulation. It is not ready to publish as a
tool people use to make cost or infrastructure decisions. The fixes are small in number
and well-scoped (see §8).

---

## Phase 0 status (updated after the fixes)

Fixed in code and covered by tests (153 tests pass: 12 files, including 35 end-to-end tests that spawn the real CLI):

| Audit finding | Status | How it is verified |
|---|---|---|
| `generate` crashes without a DB / without compute (§4.1) | **Fixed** | unit tests + e2e (`gen-plain`), 6 stack variants generated |
| Half-written output on failure (§4.1) | **Fixed**: render to temp dir, publish only on success; state/user files never touched | compiler tests (leftover temp dir, tfstate kept) |
| Non-TTY overwrite prompt exits 0 doing nothing (§4.1) | **Fixed**: exit 2 unless `--force` | e2e |
| Tampered / malformed `workload.json` (§4.1, §6) | **Fixed**: schema-validated, region allow-listed | unit + e2e (injection payload rejected) |
| HTML-escaped region corrupts HCL / injection (§4.2 #1) | **Fixed**: region validated against an allow-list before rendering | compiler test |
| RDS `admin` username rejected by PostgreSQL (§4.2 #2) | **Fixed**: `cm_admin` | compiler test |
| DocumentDB generated as invalid `aws_db_instance` (§4.2 #3) | **Fixed**: real `aws_docdb_cluster` + instance; Mongo always maps to a DocumentDB SKU | compiler + e2e |
| No container logs / no health check (§4.2 #4) | **Fixed** (log group, awslogs, ALB health check) | compiler test |
| Input validation gaps (§3.1: NaN/negative/`1e6x`/bad pattern/region/provider/overrides/SKU/path) | **Fixed**: exit 2, clear message, no stack trace, nothing written | 17 unit cases + 10 e2e cases |
| Nonexistent path created directories (§3.1) | **Fixed** | e2e |
| Empty project priced as $0 (§3.1) | **Fixed**: exit 2 "Nothing to estimate" | unit + e2e |
| Budget gate fails open (§3.4) | **Fixed**: `0` enforced; invalid/malformed config exits 2 | unit + e2e |
| Workload cache written before the gate (§3.5) | **Fixed**: gate first | unit + e2e |
| `process.exit` in library code, stack traces to users, single exit code (§3.5) | **Fixed**: typed errors, one handler, exit codes 0/1/2/3/130 | e2e |
| Estimate omits ALB/NAT/storage/logs (§3.3 #1) | **Disclosed, not fixed**: CLI, JSON (`warnings`) and README now say so | e2e; real fix is V2 Phase 4-5 |
| `analyze` bad PID printed "Success" and wrote a report (§5) | **Fixed** | e2e |
| `analyze` Windows port match (`:300` matched `:3000`), `lsof` client sockets (§5) | **Fixed** | unit tests |
| `analyze` presented simulated data as "99.9% accuracy" / "High Accuracy" (§5) | **Relabelled**: "what-if simulator", no accuracy claim, README section | reviewed; numbers are still simulated |
| Welcome screen told users to run `analyze .` (§5) | **Fixed** | reviewed |
| Dead code (`persistTopologyOverride`, `analysis.json` read) | **Removed** | typecheck |

Verification limits: `terraform` is not installed here. The generated HCL of six stack variants (Postgres, large Postgres, MySQL, MongoDB, no-DB, DB-only) was parsed with an independent HCL parser (syntax) and every resource reference was checked to resolve within its variant. **`terraform validate` / `plan` have still not been run.** Interactive Esc / Ctrl+C behaviour and Linux/macOS runs are also unverified.

Fixed by the Phase 2 scanner (§3.2 detection findings): `mongoose`, `pg`, `mysql2`, `mongodb`, `better-sqlite3` and other drivers are now detected from dependencies and imports (an Express + Mongoose app used to price no database at all); the database engine is read from the Prisma datasource, Drizzle/Knex/TypeORM configs and docker-compose images, not only from `.env`; monorepos produce one node per deployable app or worker with shared workspace packages resolved; the confidence score is now evidence-based and capped below 100% (it used to be `min(100, matches*15)`); scan errors are counted and reported instead of silently swallowed; files above 1 MB, minified bundles, `.gitignore`d paths and symlinks are skipped and reported. New `cloud-meter scan [--explain|--json]` command shows every detection with file, line and method. Remaining detection limits: only Node.js backends are analysed in depth (other runtimes are flagged), and static analysis still cannot know traffic, payload sizes or query cost.

Still open (not part of Phase 0): fake latency/success numbers in `analyze` (relabelled, not replaced), cost model gaps and stale static prices (§3.3), weak database detection from dependencies such as `mongoose`/`pg` (§3.2), unique resource naming, HTTPS listener, task role and DB secret wiring (§4.2 #5-#13), CI matrix on other operating systems. These are the V2 plan phases 1-8.

The findings below are the original audit text; items marked Fixed above no longer reproduce.

## 1. Feature inventory — what exists vs. what really works

| # | Feature | Entry point | Status |
|---|---|---|---|
| 1 | Static stack detection (framework / ORM / DB) | `estimate` (internal) | Works for simple cases; weak detection (§3.2) |
| 2 | Traffic/resource cost estimate | `cloud-meter estimate` | Works on happy path; **input validation broken**; **cost model incomplete** |
| 3 | `--json` output | `estimate --json` | **VERIFIED** stdout is valid JSON (spinner goes to stderr) |
| 4 | CI budget gate | `maxMonthlyBudget` in config | Works for a positive number; **fails open** in 4 cases (§3.4) |
| 5 | AI workload estimate (Gemini) | interactive `estimate` only | Code works in theory; **UNVERIFIED** (no API key), not reachable in `--ci` |
| 6 | Terraform generation | `cloud-meter generate` | **Crashes without a DB**; generated HCL has real defects (§4) |
| 7 | Terraform validation | `generate` (step 4) | **UNVERIFIED**: `terraform` not installed here; failures are swallowed by design |
| 8 | Runtime analysis | `cloud-meter analyze <url>` | **Not real**: simulated load, invented metrics (§5) |
| 9 | Interactive wizard | `cloud-meter` (no args) | **UNVERIFIED** (needs a TTY); code reviewed only |
| 10 | Multi-cloud (`--provider gcp/azure`) | `estimate` | Advertised, **not implemented**; silently priced as AWS |

### Built in code but not exposed / not used by any CLI path
- `findCheapestMatchingEC2` + the 1,322-row `ec2-catalog.ts` are used **only** by the (simulated) `analyze` dashboard. `estimate`/`generate` never emit EC2.
- `persistTopologyOverride` (`core/interviewer.ts`) is exported and never called. So does the interviewer's `analysis.json` read: nothing writes that file any more.
- `getAnalysisPath` / `getTopologyPath` in `core/paths.ts`: unused.
- Interactive-only flows (AI estimate, topology overrides, resource-tier picker) have no `--ci` equivalent except overrides via flags.
- Region support: catalog has **one** region (`us-east-1`). Every other region falls back with only a text warning.

---

## 2. What is genuinely good (keep)
- Integer-cent arithmetic in `calculateCost` (no float drift).
- `--json` mode keeps stdout clean (VERIFIED).
- Budget gate exits non-zero when exceeded (VERIFIED, exit 1).
- `analyze` is restricted to loopback hosts; `exec` arguments are integers only (no shell injection through `--pid`/port; VERIFIED by reading `process-discovery.ts` — `parseInt`'d).
- Generated network posture is sensible in intent: ECS tasks in private subnets, DB `publicly_accessible=false`, `storage_encrypted=true`, SG chain ALB→app→DB, random DB password marked `sensitive` in outputs.
- `npm audit --omit=dev`: 0 known vulnerabilities (VERIFIED).
- Typecheck clean; 30 tests pass.

---

## 3. `estimate` — findings

### 3.1 Input validation (all VERIFIED by running)
| Input | Actual behaviour | Should be |
|---|---|---|
| `--mau abc` | Prints "NaN MAU", exit 0, cost computed as if MAU=0, **saves NaN-derived workload** | Reject, exit 2 |
| `--mau -5` | Accepted, exit 0 | Reject |
| `--mau 1e6x` | `parseInt` → `1` MAU silently | Reject |
| `--pattern foo` | Silently becomes `steady` | Reject / list valid values |
| `--framework banana`, `--database oracle` | Accepted verbatim and **persisted** to `workload.json` | Validate against the union types |
| `--provider gcp` | Saved as `cloudProvider:"gcp"` in CI mode, priced as AWS, **no warning** (warning only in interactive mode) | Reject until implemented |
| `--region mars-1` / any non-`us-east-1` real region | Falls back to us-east-1 pricing; JSON has `isFallback:true` but the *generated Terraform then targets the requested region* while the price is for another | Reject unsupported regions or ship per-region prices |
| `--sizing resource-based --compute-sku bogus` | Stack trace + exit 1 (`SKU … not found`) | Clean message listing valid SKUs |
| Non-existent path `estimate /nope` | Reports "$0.00", then tries to `mkdir -p` that path (would **create directories at a typo'd path**) | Verify the directory exists first |
| Empty project / no detectable stack | Prints an all-zero estimate, exit 0 | Warn "nothing detected" / exit non-zero in `--ci` |
| Any error | Full stack trace printed to users | Friendly one-line error, stack only under `--debug` |
| Huge MAU (`999999999999`) | Same tier as 10,000 MAU — cost is a step function with only 2 tiers | See 3.3 |

### 3.2 Detection quality (VERIFIED)
- `mongoose` is **not** recognised: an Express+Mongoose app reported `database: unknown`, `orm: none` → **no database priced at all** ($7.96 total). Only the `.env` URL scheme or a `PrismaClient` import triggers DB detection; dependency names like `pg`, `mysql2`, `mongodb`, `mongoose`, `better-sqlite3`, `@prisma/client`+`schema.prisma provider` are not read for database type.
- Prisma with `provider = "mysql"` in `schema.prisma` is counted as Prisma (+5) but the **database engine is never read from the schema**.
- Confidence score is `min(100, matches*15)` — a made-up formula; a single `.env` line yields ~45%. Don't present it as a probability.
- Monorepos: only the first-matching highest counts win across the whole tree; `frontend` Next.js + `backend` Express are collapsed into one "framework".
- Scan is depth-limited to 12 and reads/parses **every** `.ts/.js` file with Babel — no file-size cap (a large generated/minified file will stall the CLI), no `.gitignore` respect, `.next`/`dist` ignored but not `vendor`, `out`, `.turbo`, `storybook-static`, etc.
- `errorRecovery` + swallow-all `catch {}` means unreadable/parse-failing files silently reduce confidence with no report.
- `.env*` files are read from disk. Values are only substring-matched and not stored — OK — but you should document that secrets files are opened, and skip `.env.production` unless the user opts in.

### 3.3 Cost model — the biggest "is this honest?" problem
1. **The estimate omits resources the generated Terraform creates.** `generate` always builds an **ALB** (~$16–17/mo + LCU) and a **NAT Gateway** (~$32/mo + data processing) + EIP, plus 20 GB RDS storage, none of which appear in `estimate`. A user who gets "$21.10/mo" and runs `terraform apply` is billed roughly **$70+/mo**. This is the most serious product-integrity issue: estimate and generate must be driven from the *same* resource list.
2. **Prices look hand-typed and stale.** Fargate 0.25 vCPU/0.5 GB on-demand Linux/x86 in us-east-1 computes to ≈ $9.0/mo (vCPU $0.04048/h + GB $0.004445/h × 730h); the catalog says $7.96. 1 vCPU/2 GB is ≈ $36/mo vs catalog $31.97. RDS `db.t4g.micro`/`medium` rates should be checked against the AWS Price List API (I could not fetch it here — **UNVERIFIED**). No "prices as of" date is shown. Source them from the AWS Price List Bulk API with a date stamp, or label the tool clearly as "rough".
3. The 20 % spikey "buffer" is applied **only to databases**, and only as a cost multiplier — it does not change the SKU, and spikey traffic normally stresses the *compute* tier.
4. Two tiers only (`≥10,000 MAU` → bigger). 10k MAU and 10M MAU produce the same answer. MAU is not a capacity unit anyway (requests/sec, payload, and DB working set drive sizing). The sizing rule is a placeholder and should say so.
5. Missing from any estimate: data transfer, CloudWatch logs, ECR, backups, Multi-AZ, Secrets Manager, Route53/ACM, autoscaling (desired_count fixed at 1).
6. Cost figures are not tied to the Terraform actually produced (no single `ResourcePlan`).

### 3.4 Budget gate fails open (VERIFIED)
| config | result |
|---|---|
| `{"maxMonthlyBudget": 0}` | ignored (0 is falsy) exit 0 |
| `{"maxMonthlyBudget": "abc"}` | `NaN` compare is false → ignored exit 0 |
| malformed JSON | silently ignored exit 0 — **a broken gate looks like a passing gate** |
| negative / wrong type | ignored |
A CI gate must fail **closed**: invalid config ⇒ exit non-zero with an explanation. Also `process.exit(1)` inside library code makes it untestable; throw a typed error and exit in `bin.ts`. Budget config is only read from the *scanned* project path, not the cwd/CI workspace root.

### 3.5 Other
- Workload cache is written **before** the budget gate, so a failed gate leaves a `workload.json` that `generate` will happily consume. Gate first, or store the gate result in the file.
- Exit codes are only 0/1 — CI cannot distinguish "budget exceeded" from "crash" from "bad input". Suggested: 0 ok, 1 budget exceeded, 2 usage error, 3 internal error.
- Interactive flow mutates the object read from disk and stores `topology` overrides only if the user re-confirms; nothing persists corrections for next run.
- The Gemini call: sends the free-text description + stack to Google with no consent notice, no timeout (`AbortSignal`), no retry, and swallows every error (`catch → null`). An LLM MAU guess is unbounded and unverified — clamp to a sane range and show it as "AI guess" in the saved workload (currently not recorded at all). JSON output from the model is validated only by `typeof`; `NaN`/negative/`1e30` pass. `GEMINI_API_KEY` env only, fine.

---

## 4. `generate` — findings

### 4.1 Crashes (VERIFIED)
- **Any app with no database fails**: `security.tf.ejs` unconditionally references `db_port`; for Express-without-DB the compiler writes `provider.tf` and `network.tf`, then throws `db_port is not defined`. Exit code 1, and **a half-written output directory is left behind** (non-atomic: `network.tf`, `provider.tf` only).
- **Empty / unknown stack**: same crash on `app_port`.
- **Malformed `workload.json`** (`{"x":1}`) → raw stack trace. No schema validation of the cache file (use zod or a hand-written guard + `version` field).
- **Existing output dir + non-interactive shell**: the confirmation prompt is cancelled and the command **exits 0 having generated nothing**. In CI that reads as success. Require `--force` or exit non-zero when stdin is not a TTY.
- Stale `workload.json` is trusted blindly (no check that it matches the current code / version / timestamp).

### 4.2 Output-correctness defects in the templates (by review — `terraform validate` UNVERIFIED)
1. **HTML escaping corrupts HCL.** `<%= region %>` HTML-escapes: a region containing `"` renders as `&#34;` (VERIFIED). Use `<%-` *and* validate every value against an allow-list — with `<%-` and the current unvalidated region, `workload.json` content becomes **HCL injection** (arbitrary provider blocks). Treat `workload.json` as untrusted input.
2. **`admin` as RDS master username is rejected by RDS PostgreSQL** (reserved word) — the default Postgres output will fail on `apply`. Use e.g. `app_admin`.
3. **DocumentDB is generated as `aws_db_instance` with `engine = "docdb"`** — invalid; DocumentDB needs `aws_docdb_cluster` + `aws_docdb_cluster_instance`, and `db.t4g.*` class naming differs. The MongoDB path cannot work.
4. **Container image is `amazon/amazon-ecs-sample`, which listens on port 80**, but the target group / SGs use 3000 → health checks fail, tasks restart-loop. There is also **no `health_check` block** on the target group and no `awslogs` log configuration (container logs go nowhere).
5. **No task role** and the DB password is never given to the app (no Secrets Manager / env wiring). The generated stack cannot connect the app to the DB.
6. SG description says HTTPS 443 is allowed but **no HTTPS listener/ACM cert** exists → HTTP-only public endpoint. No redirect.
7. **Hard-coded global names** (`cloud-meter-alb`, `alb-sg`, `cloud-meter-db`, IAM role name) → a second `apply` in the same account/region collides. Add a `project_name`/random suffix.
8. `skip_final_snapshot = true`, no `deletion_protection`, no `backup_retention_period`, single-AZ → data loss on destroy; unsuitable to call "production".
9. Fixed `data.aws_availability_zones.names[1]` fails in regions/accounts with < 2 AZs; `desired_count = 1`, no autoscaling.
10. Outputs expose the DB password as an output (sensitive, but stored in plain-text state). Prefer `manage_master_user_password = true` (Secrets Manager).
11. No remote backend / state locking guidance; no `required_version` for Terraform; provider `>= 5.0` unpinned upper bound.
12. `assign_public_ip=false` + NAT: fine, but NAT is the single largest fixed cost — a `--no-nat`/VPC-endpoint option is worth offering.
13. Egress `0.0.0.0/0` on all SGs (acceptable but should be documented).

### 4.3 Validation step
`terraform fmt`/`validate` errors are all downgraded to a yellow warning, and "not found" is detected by string matching (`error.code === 127` never matches on Windows). `validate` cannot pass without `terraform init` — so it will **always** warn on a fresh output. Either run `init -backend=false` first or drop the claim in the README ("Validate the generated output syntactically") — as written it is not true.

---

## 5. `analyze` — the simulated core (most important honesty issue)

**VERIFIED by reading `load-generator.ts` and running it:** there is **no network I/O**.
`LoadGenerator` never opens a socket (no `fetch`/`http`). It increments counters by
`targetRPS × elapsed`, "succeeds" with `Math.random() > 0.999`, and produces latency as
`25 + random(0..10) + (RPS/1000)*100`. So:
- The **latency p50/p95/p99, success rate, active requests and RPS shown are fabricated.**
- CPU/RAM are the process's *idle* readings plus a **hard-coded** `0.35 % CPU per RPS` and `0.15 MB per RPS`. The instance recommendation therefore scales linearly with the RPS number the user presses on the keyboard — independent of the target app.
- `ramAvg` is literally `ramPeak * 0.95` ("mock avg" in the code); the final report uses `* 0.9` and `cpuAvg = peak*0.8`.
- Summary prints **"99.9% EXTRAPOLATED ACCURACY"** as a constant. There is no basis for that number.
- The tool description and welcome screen call it "High Accuracy". It is a what-if calculator, not a load test.

Additional VERIFIED defects:
- **Invalid PID reports success.** `analyze … --pid 99999999` prints the full summary, "Success: report cached", and writes `runtime-report.json` (durationSecs 0.447) then exits 1. Failure path runs the success reporting.
- **The command hangs forever** in non-TTY/CI; it only ends on Ctrl+C (SIGINT). `timeout -s INT` did not stop it on Windows; the process had to be killed. No `--duration`, no non-interactive mode, no JSON output.
- **Wrong process can be selected**: on Windows, `line.includes(':300')` matches `:3000`, `:30000`, and foreign addresses — the first LISTENING line containing the substring wins. Match `^\s*TCP\s+\S+:PORT\s+\S+\s+LISTENING`. On Unix `lsof -i :port -t` also returns *client* sockets; add `-sTCP:LISTEN`. `lsof` may be absent (minimal Linux/containers) — fall back to `ss`/`/proc`.
- Only the listening PID is measured; Node cluster / worker processes / Docker containers / reverse-proxied apps are missed.
- Report path is `process.cwd()/.cloud-meter`, not the project; overwritten each run, no history.
- The "recommendation" is an EC2 instance, whereas `estimate`/`generate` deal in Fargate/RDS. The two halves of the product don't feed each other.
- Welcome screen tells users to run `cloud-meter analyze .` "to scan your codebase" — `analyze` takes a URL, and `.` is rejected. README does not document `analyze` at all.
- `ec2-catalog.ts`: 1,322 rows, **one region, on-demand Linux only**, generated from a CSV checked into the repo root with no source URL or retrieval date in the file header beyond the generation timestamp.

**Recommendation:** either (a) implement a real load generator (undici, bounded concurrency, timeouts, duration, ramp, real latency histograms via `hdr-histogram`) and label the model, or (b) rename it "capacity what-if simulator", remove latency/success/accuracy numbers, and stop calling it accurate. Shipping (as-is) fabricated latency and "99.9% accuracy" to users making infra decisions is the one item I'd call a blocker.

---

## 6. Security review
| Area | Finding | Severity |
|---|---|---|
| Untrusted `workload.json` → template | `<%= %>` with unvalidated fields; switching to raw output would be HCL injection; validate with allow-lists | High |
| Path handling | User path used unvalidated for `mkdir -p`/writes; typos create dirs | Medium |
| Generated infra | Public ALB HTTP only; DB password in state/outputs; no logging; `admin` user; no deletion protection | Medium (docs must state "starter, not hardened") |
| Data egress | Description + stack sent to Gemini without notice | Medium |
| Secrets files | `.env*` opened during scan (values not stored) | Low — document |
| Command execution | `exec()` with numeric args only — OK; prefer `execFile` anyway | Low |
| Supply chain | 0 known vulns; `ejs@6`, `@google/genai@2`, `log-update@8`, `ora@9` are very new majors — pin and review. `postinstall` prints text only (good) | Low |
| Signal handling | `LifecycleManager` registers SIGINT/SIGTERM handlers at import time (side effect on `import`), calls `process.exit` after 50 ms | Low |
| Error output | Full stack traces (with local paths) printed to users/CI logs | Low |

---

## 7. Test-suite reality check
30 tests / 9 files, all passing — but:
- Nothing tests the **built CLI end-to-end** (spawn `dist/bin.js`, assert exit codes/stdout). Every defect in §3–§5 lives in that gap.
- `generate` is snapshot-tested only for a Postgres+Fargate happy path (the case that works). No test for no-DB, no-compute, MySQL, Mongo, odd regions.
- `LoadGenerator`, `TelemetryMonitor`, `process-discovery`, `sandbox`, `wizard`, `generate` command: **no tests**. `budget.ts` only indirectly.
- Mocks of `@inquirer/prompts` cover the interviewer flow but not TTY behaviour.
- No Windows/Linux/macOS CI matrix (`process-discovery` is platform-specific). There is no CI config in the repo.

---

## 8. Prioritised action list

**P0 — blockers before publishing**
1. `generate`: make templates conditional (no-DB, no-compute), write to a temp dir and rename atomically; validate `workload.json` with a schema; fix `admin` username, DocDB resource type, image/port/health-check/logging.
2. `analyze`: stop presenting simulated latency/success/accuracy as measured data (real load generation or relabel + remove those figures); fail properly on bad PID; add `--duration`/`--json` so it can end without a human.
3. `estimate`: include ALB + NAT + storage (derive both estimate and Terraform from **one** resource plan); add a "prices as of <date>" line; verify every price against the AWS Price List API.
4. Validate all CLI inputs (MAU, pattern, region, provider, framework/orm/db, SKU, path exists); reject unsupported region/provider instead of silently substituting.
5. Budget gate fails **closed** on invalid config; distinct exit codes.

**P1 — before calling it "production-grade"**
6. Broaden detection: read `pg`, `mysql2`, `mongodb`, `mongoose`, `better-sqlite3`, `schema.prisma` datasource provider, `docker-compose.yml`; add file-size cap; honour `.gitignore`; support `--path` workspaces.
7. HCL injection hardening (`<%-` + allow-listed values), unique resource-name prefix, remote-state note, `required_version`.
8. Non-TTY behaviour for `generate` overwrite (exit non-zero without `--force`).
9. Windows/Unix PID discovery fixes; `execFile`; `ss` fallback.
10. E2E CLI tests + OS matrix CI; a smoke test that runs `terraform init -backend=false && terraform validate` in CI on generated output for every stack combination.
11. Friendly errors (no stack traces by default), `--debug` flag, `--quiet`.

**P2 — polish**
12. Update README (document `analyze`, exit codes, region/provider limits, "estimate is approximate"); fix welcome-screen hint; remove leftover `TEST` tooling.
13. Wire or delete `persistTopologyOverride`, `analysis.json` read, unused path helpers.
14. Decide the story for EC2 catalog vs Fargate/RDS (one product or two).
15. Add `--yes/--no-color/--no-ai`, AI consent line + timeout + clamp.
16. Publish hygiene: `files` allow-list check (`npm pack --dry-run`), provenance, changelog, `.npmignore` for `src/pricing/data` if not needed at runtime.

---

## 9. What I did not / could not verify
- Interactive TTY flows (wizard, prompts, AI path): need a terminal and a Gemini key.
- `terraform validate/plan/apply` on generated files: Terraform CLI not installed on this machine. Template defects in §4.2 come from review against AWS provider behaviour, not from running Terraform — please confirm with `terraform init -backend=false && terraform validate` and a real `plan`.
- Exact current AWS prices (no network price feed used); the Fargate figures come from the published per-vCPU/GB rates I recalled, the RDS rates should be re-checked.
- Linux/macOS behaviour (tested only on Windows 11).

---

# PART B — Current System Reference (how everything works today)

> Purpose: a complete, factual description of the code as it is now, so it can be handed to
> an AI (or a new developer) as context for redesign. Nothing here is aspirational.
> Source of truth: `src/**`. Re-verify numbers before relying on them; they can drift.

## B1. Big picture

```
 cloud-meter (src/bin.ts, commander)
 ├─ (no args)        → interactive wizard (ui/wizard.ts)
 ├─ estimate [path]  → detectTopology → runScaleInterview → determineAWSTopology → calculateCost
 │                       (static scan)   (prompts or --ci)   (sizing rules)       (price table)
 │                     → print table / --json → save .cloud-meter/workload.json → enforceBudgetGate
 ├─ generate [path]  → read workload.json → IaCCompiler (EJS) → cloud-meter-out/terraform/*.tf
 │                     → terraform fmt + validate (optional, never fails the command)
 └─ analyze <url>    → discover PID → RuntimeSandbox (real telemetry + SIMULATED load) → dashboard
                       → .cloud-meter/runtime-report.json
```
Stack: TypeScript (ESM, NodeNext), Node ≥ 18, commander, @inquirer/prompts, chalk, ora, cli-table3,
@babel/parser + @babel/traverse (source scanning), ejs (Terraform templates), @google/genai (optional AI),
pidusage + log-update + asciichart (runtime dashboard), vitest (tests).
Build: `npm run build` = generate EC2 catalog → `tsc` → copy EJS templates into `dist/`.

## B2. Files the tool reads/writes

| Path | Written by | Read by | Content |
|---|---|---|---|
| `<project>/.cloud-meter/workload.json` | `estimate` | `generate` | the `WorkloadModel` (B5) |
| `<project>/.cloud-meter/analysis.json` | nobody now | `runScaleInterview` (falls back to live scan) | legacy `{topology}` |
| `<cwd>/.cloud-meter/runtime-report.json` | `analyze` | nobody | final dashboard snapshot |
| `<project>/cloud-meter.config.json` | user | budget gate | only `maxMonthlyBudget` is read |
| `<project>/.env*` | user | topology scan | opened; only the DB URL scheme is used |
| `<project>/cloud-meter-out/terraform/*.tf` | `generate` | user / terraform | generated IaC |
| `src/pricing/data/ec2-catalog.ts` | `scripts/generate-ec2-catalog.mjs` | `analyze` | 1,322 EC2 rows (us-east-1, Linux on-demand) from `Amazon EC2 Instance.csv` |

Environment variables: only `GEMINI_API_KEY` (optional).

## B3. Global CLI behaviour
- `cloud-meter` with no args opens the wizard. `-v/--version` prints `0.1.1` (hard-coded in `bin.ts`, synced by `scripts/sync-version.mjs`). Unknown command → commander error, exit 1.
- Commands are lazy-imported so `--help` stays fast.
- Error handling (`handleCommandError` in `bin.ts`): Ctrl+C at a prompt → "Cancelled (Ctrl+C)", **exit 130**; Esc at a prompt → "Cancelled (Esc)", exit 0; anything else → red message + error object, exit 1.
- Exit codes today: 0 ok, 1 any failure (including budget exceeded), 130 Ctrl+C. There is no separate code for usage errors.
- **Keys (added after the first audit):** `ui/prompts.ts` wraps Inquirer `select/input/confirm` with an `AbortSignal` so **Esc** cancels a prompt; **Ctrl+C** quits immediately. Wizard: Esc at main menu = exit, Esc inside a flow = back to menu, Ctrl+C = exit 130 (no more "press twice"). `analyze` dashboard: Ctrl+C / Esc / `q` = stop and print final report; a second signal during shutdown force-exits (130); a 5 s watchdog force-exits a hung cleanup. *Needs a manual test in a real terminal.*

## B4. Command reference: every option and what it does

### B4.1 `cloud-meter` (wizard)
Prints a welcome screen (`ui/welcome.ts`), then a menu:
1. **Dynamic Runtime Analysis** → asks URL (default `http://localhost:3000`) and headroom % (default `20`) → `runAnalyzeCommand`.
2. **Static Codebase Analysis (Estimation)** → asks path (default `.`) → `runEstimateCommand(path, {})`, fully interactive.
3. **Generate IaC** → asks path → `runGenerateCommand(path, {})`.
4. **Full Static Pipeline** → estimate, then generate, on the same path.
5. **Exit**.
After one action completes, the wizard ends. It does not return to the menu.

### B4.2 `cloud-meter estimate [path]` (default path `.`)

| Option | Values | Default | Effect today | Validation today |
|---|---|---|---|---|
| `--ci` | flag | off | skips all prompts and uses flags | none needed |
| `--mau <n>` | int via `parseInt` | none | monthly active users; **required with `--ci` unless `--sizing resource-based`** | none (NaN and negatives accepted) |
| `--pattern <p>` | `steady` / `spikey` | `steady` | anything other than `spikey` becomes `steady` | none (silent) |
| `--region <r>` | string | `us-east-1` | used for pricing lookup and the Terraform provider | only `us-east-1` has prices; others fall back |
| `--json` | flag | off | prints `{workload, pricing}` JSON to stdout; banner and table suppressed; spinner goes to stderr | none needed |
| `--framework <f>` | string | detected | overrides `topology.framework` (`--ci` only) | none |
| `--orm <o>` | string | detected | overrides `topology.orm` (`--ci` only) | none |
| `--database <d>` | string | detected | overrides `topology.database` (`--ci` only) | none |
| `--provider <p>` | `aws` / `gcp` / `azure` | `aws` | stored in the workload; **pricing is always AWS** | none |
| `--sizing <s>` | `traffic-based` / `resource-based` | `traffic-based` | picks the sizing mode; anything not `resource-based` is traffic | coerced |
| `--compute-sku <sku>` | `fargate-micro`, `fargate-small` | auto | explicit compute in resource-based mode | fails later at pricing |
| `--db-sku <sku>` | `rds-t4g-micro`, `rds-t4g-medium`, `docdb-t4g-medium` | auto | explicit database in resource-based mode | fails later at pricing |

Resource-based defaults in `--ci` when a SKU flag is absent: compute `fargate-micro` (if server runtime or framework known); database `rds-t4g-micro`, or `docdb-t4g-medium` for MongoDB (if database known).

**Interactive flow (no `--ci`), in order:**
1. Load topology from `.cloud-meter/analysis.json` if present, else run `detectTopology` under an ora spinner.
2. Print the profile (framework, ORM, DB, server runtime, confidence, source path).
3. `confirm` "Does this architecture look correct?" (default yes). If no → three selects: framework (Express, Next.js, NestJS, Fastify, Koa, Hono, Unknown), ORM (Prisma, Drizzle, Kysely, TypeORM, Sequelize, None), DB (Postgres, MySQL, MongoDB, SQLite, Unknown). Sets `isTopologyOverridden`, and forces `hasServerRuntime` true when framework ≠ unknown.
4. `select` sizing approach: traffic-based or resource-based.
5. Resource-based: `select` compute tier (only if server runtime or framework known) from the 2 Fargate SKUs; `select` DB tier if DB ≠ unknown (MongoDB → only `docdb-*`, otherwise only `rds-*`). If nothing was detected it warns and defaults to `fargate-micro`.
6. Traffic-based: `select` Manual vs AI.
   - AI needs `GEMINI_API_KEY`, otherwise it warns and falls back to manual. AI path: `input` free-text description → spinner → `getAIWorkloadEstimate` → `confirm` "Accept this baseline?" → sets MAU and pattern.
   - Manual (or AI declined or failed): `input` MAU (default `10000`, must be numeric ≥ 0), then `select` steady or spikey.
7. `input` region (default `us-east-1`); `select` provider (AWS, GCP "coming soon", Azure "coming soon"). GCP or Azure prints a warning and the provider is **forced to `aws`**.
8. Prints the cost table, saves `workload.json`, runs the budget gate.

**Human output:** cost table (*Component / AWS SKU / Est. Monthly Cost* plus TOTAL), a "baseline estimate" note, and the saved path. A yellow warning appears if the region fell back.
**`--json` output:** `{ "workload": WorkloadModel, "pricing": { "items": [{description, monthlyCost}], "totalMonthlyCost", "regionUsed", "isFallback" } }`.

### B4.3 `cloud-meter generate [path]` (default path `.`)

| Option | Effect |
|---|---|
| `--force` | overwrite an existing `cloud-meter-out/terraform` without asking |

Steps:
1. Read `.cloud-meter/workload.json`. Missing → red error, exit 1. No schema check.
2. If the output dir exists: with `--force` warn and overwrite; otherwise `confirm` (default No). **In a non-TTY shell this is cancelled and the command exits 0 without generating.**
3. `IaCCompiler.compile`, then list the generated files.
4. `terraform fmt`, then `terraform validate`, in the output dir. "CLI not found" → yellow skip. Any other failure → yellow warning. It never fails the command.
5. Print "Next steps: cd cloud-meter-out/terraform; terraform init; terraform plan".

### B4.4 `cloud-meter analyze <url>`

| Option | Default | Effect |
|---|---|---|
| `--pid <pid>` | auto-discover | monitor this process instead of discovering by port |
| `--headroom <percent>` | `20` | safety buffer applied to the CPU and RAM requirement |

Validation: the URL must parse (a missing scheme gets `http://`). The hostname must be `localhost`, `127.0.0.1`, `[::1]` or `::1`. Port defaults to 80 (http) or 443 (https). `--pid` must be numeric; headroom must be numeric ≥ 0. A non-TTY prints a warning but continues.
PID discovery: Windows uses `netstat -ano` and takes the first LISTENING line containing `:<port>` as a **substring**. Unix uses `lsof -i :<port> -t` and takes the first PID (this also matches client sockets).
It runs until the user quits; there is no duration flag. Internals are in B12.

## B5. Data model (`src/types.ts`)

```ts
TopologyResult {
  framework: 'express'|'nextjs'|'nestjs'|'fastify'|'koa'|'hono'|'unknown';
  orm: 'prisma'|'drizzle'|'kysely'|'typeorm'|'sequelize'|'none';
  database: 'postgres'|'mysql'|'mongodb'|'sqlite'|'unknown';
  confidenceScore: number;      // 0-100
  hasServerRuntime: boolean;
}
WorkloadModel {
  topology: TopologyResult; isTopologyOverridden: boolean;
  sizingApproach: 'traffic-based'|'resource-based';
  monthlyActiveUsers: number; trafficPattern: 'steady'|'spikey';
  deploymentRegion: string; cloudProvider: 'aws'|'gcp'|'azure';
  explicitResources?: { type: 'compute'|'database'; sku: string }[];
}
```
`workload.json` is a raw `JSON.stringify(WorkloadModel)`. There is no version field.

## B6. Static analysis engine: `detectTopology` (`detectors/topology-detector.ts`)

Walks the target directory recursively (max depth 12), skipping `node_modules .git .next dist build coverage .cloud-meter cloud-meter-out`. All access and parse errors are swallowed. It accumulates integer **signals** per technology:

| Where | Trigger | Signal added |
|---|---|---|
| `package.json` (deps + devDeps, any depth) | `express` | express +2 |
| | `next` | nextjs +3 |
| | `@nestjs/core` | nestjs +3 |
| | `fastify`, `koa`, `hono` | +2 each |
| | `@prisma/client` | prisma +2 |
| | `drizzle-orm`, `kysely`, `typeorm`, `sequelize` | +2 each |
| `schema.prisma` | file exists | prisma +5 |
| `.env*` files | key contains `DATABASE_URL`, `DB_URI`, `MONGO_URL`, `POSTGRES_CONNECTION`, `MYSQL` or `SQLITE`, and value contains `postgres(ql)://` | postgres +3 |
| | … value contains `mysql://` | mysql +3 |
| | … `mongodb://` or `mongodb+srv://` | mongodb +3 |
| | … `sqlite:` or `.sqlite` | sqlite +3 |
| `.ts/.tsx/.js/.jsx` (Babel AST with TS, JSX, decorators, error recovery) | `import … from 'express'` | express +1 (default identifier remembered) |
| | call of that identifier, e.g. `express()` | express +2 |
| | `require('express' / 'fastify' / 'koa')` | +1 |
| | import of `@nestjs/core`, any `fastify*`, `koa`, `hono` | +1 |
| | import of `drizzle-orm*`, `kysely`, `@prisma/client`, `typeorm*`, `sequelize*` | +1 |
| | `new PrismaClient()`, `new Kysely()` | +2 |
| | decorator `@Controller()` | nestjs +2 |
| directory `api` under `app/` or `pages/` | — | nextjs +2 |

Result: within each category the **highest signal wins**. Ties go to the earlier item in the list, and a score of 0 gives `unknown` / `none`.
`hasServerRuntime` is true when any server-framework signal is > 0.
`confidenceScore = min(100, (frameworkScore + ormScore + dbScore) × 15)`.

**Not detected at all:** `pg`, `mysql2`, `mongodb`, `mongoose`, `better-sqlite3`, `redis`, queues, websockets, file uploads, cron jobs, Docker or compose files, serverless configs, cloud SDK usage, route counts, the Prisma datasource `provider`.

## B7. Sizing rules: `determineAWSTopology` (`pricing/aws-sizer.ts`)

**Resource-based:** if `explicitResources` is non-empty, those are the resources verbatim (each tagged `isSpikey` from the pattern).

**Traffic-based (the complete rule set):**
```
isHighTraffic = monthlyActiveUsers >= 10000        isSpikey = (trafficPattern == 'spikey')

compute?   (hasServerRuntime || framework != 'unknown')  → 'fargate-small' if high else 'fargate-micro'
database?  (database not in {'unknown','sqlite'})
              mongodb → 'docdb-t4g-medium' if high else 'rds-t4g-micro'   (low-traffic Mongo maps to an RDS SKU)
              others  → 'rds-t4g-medium'  if high else 'rds-t4g-micro'
```
Nothing else influences sizing: ORM, framework type, route count and confidence are ignored.

## B8. Pricing: `pricing/catalog.ts` and `calculator.ts`

Hand-typed catalog, **`us-east-1` only**:

| SKU | Type | Description | Hourly | Monthly (730 h) |
|---|---|---|---|---|
| `fargate-micro` | compute | ECS Fargate 0.25 vCPU / 0.5 GB | 0.0109 | 7.96 |
| `fargate-small` | compute | ECS Fargate 1 vCPU / 2 GB | 0.0438 | 31.97 |
| `rds-t4g-micro` | database | RDS Postgres/MySQL db.t4g.micro | 0.018 | 13.14 |
| `rds-t4g-medium` | database | RDS Postgres/MySQL db.t4g.medium | 0.068 | 49.64 |
| `docdb-t4g-medium` | database | DocumentDB db.t4g.medium | 0.078 | 56.94 |

`calculateCost`: if the region is not in the catalog, `regionUsed = 'us-east-1'` and `isFallback = true`. For each resource: `cents = round(monthlyRate × 100)`; if it is a database and spikey, `cents = round(cents × 1.2)`. The total is summed in integer cents, then divided by 100. An unknown SKU throws `SKU x not found in catalog.`
**Not priced:** ALB, NAT gateway, EIP, storage, logs, data transfer, backups, Secrets Manager, and anything else in the generated Terraform.

## B9. Budget gate: `analysis/budget.ts` and `config/index.ts`
Reads `<scanned path>/cloud-meter.config.json`. `maxMonthlyBudget = parsed.maxMonthlyBudget ? Number(...) : undefined`. Read or parse errors return `{}`. If defined and `total > budget`, it prints a red "BUDGET EXCEEDED …" to stderr and calls `process.exit(1)`. It runs *after* `workload.json` is saved.

## B10. AI advisor: `ai/advisor.ts`
Used only in interactive traffic-based mode. Model `gemini-2.5-flash` with `responseMimeType: application/json`. System prompt: "DevOps capacity planner … estimate MAU as an integer and steady|spikey … return ONLY JSON `{estimatedMAU, trafficPattern}`". What is sent to Google: the user's free-text description plus the detected framework, ORM and DB. Output check: `typeof estimatedMAU === 'number'` and the pattern is in the enum. Any error, quota problem or bad output returns `null`, which falls back to manual. There is no timeout or range clamp, and the result is not recorded in `workload.json`.

## B11. IaC generation: `iac/compiler.ts` and `iac/templates/aws/*.tf.ejs`

`buildContext(workload)` re-runs `determineAWSTopology`, then:
```
region  = workload.deploymentRegion
compute → app_port = 3000
          fargate-micro → fargate_cpu '256', fargate_memory '512'
          anything else → '1024', '2048'
database → by workload.topology.database:
           postgres → db_port 5432, engine 'postgres'
           mysql    → db_port 3306, engine 'mysql'
           mongodb  → db_port 27017, engine 'docdb'
           instance class: sku contains 'micro' → 'db.t4g.micro', else 'db.t4g.medium'
```
Templates rendered: always `provider`, `network`, `security`, `outputs`; plus `compute-fargate` if `fargate_cpu` is set; plus `db-rds` if `db_engine` is set. Output files drop the `.ejs` suffix.

| Template | Creates |
|---|---|
| `provider.tf` | terraform block (aws ≥ 5.0, random ≥ 3.0); provider with `region` and default tag `Project=Cloud-Meter-Generated` |
| `network.tf` | VPC 10.0.0.0/16; public subnets 10.0.1.0/24 and 10.0.2.0/24; private 10.0.10.0/24 and 10.0.20.0/24 (AZ index 0 and 1); IGW; EIP + **one NAT gateway** in public_1; public and private route tables |
| `security.tf` | SG `alb-sg` (80/443 from anywhere), `fargate-sg` (app_port from the ALB), `database-sg` (db_port from Fargate); all allow full egress. **References `app_port` and `db_port` unconditionally.** |
| `compute-fargate.tf` | internet-facing ALB, target group (ip), HTTP:80 listener, IAM task-execution role, ECS cluster, task definition (placeholder image `amazon/amazon-ecs-sample`), service with `desired_count = 1` in private subnets |
| `db-rds.tf` | `random_password` (16 chars, no specials), DB subnet group, `aws_db_instance` (engine and class from context, 20 GB, encrypted, user `admin`, not public, `skip_final_snapshot = true`) |
| `outputs.tf` | ALB DNS name (if app_port); DB address and a `sensitive` password (if db_port) |

Templates use `<%= %>` (HTML-escaped). All resource names are fixed strings (`cloud-meter-*`).

## B12. Runtime analysis internals (`analyze`)
- **Telemetry** (`runtime/telemetry.ts`): `pidusage(pid)` every 500 ms into a 60-sample ring buffer (cpu %, RSS bytes). Stats: average, peak, p95. The first poll throws if the PID doesn't exist.
- **Load "generator"** (`runtime/load-generator.ts`): **makes no network calls.** Each 100 ms tick adds `round(targetRPS × elapsed)` to counters. A failure is 1 per tick with probability 0.1 %. Latency sample = `25 + rand(0..10) + (targetRPS / 1000) × 100`. It keeps the last 500 samples, and p50/p95/p99 come from those. Active requests = `RPS × avgLatency / 1000`. Target RPS starts at 0 and changes by 10 per arrow key (↑/→ add, ↓/← subtract).
- **Sandbox math** (`runtime/sandbox.ts`, re-rendered every 400 ms):
  - `simCpuPeak = measuredCpuPeak + RPS × 0.35 × 1.2`
  - `simCpuAvg = measuredCpuAvg + RPS × 0.35`
  - `simRamMB = measuredRamPeakMB + RPS × 0.15`
  - Displayed `ramAvg = simRam × 0.95`. In the final report, `ramAvg = simRam × 0.9` and `cpuAvg = peak × 0.8`.
- **Requirement:** `normalizeProcessCpu(simCpuPeak, headroom)`: cores = cpu% / 100, times `(1 + headroom/100)`, `vCPU = max(1, ceil(...))`. RAM GiB = `simRamMB / 1024 × (1 + headroom/100)`.
- **Recommendation:** `findCheapestMatchingEC2(vCPU, max(ramGiB, 0.5))` filters the catalog by vCPU ≥ required, memory ≥ required, region `us-east-1`, on-demand, then picks the lowest `hourlyUSD`. No match shows "Unknown".
- **Shutdown:** lifecycle manager on SIGINT/SIGTERM with an abort signal and reverse-order cleanup callbacks. `process.exit` runs 50 ms after cleanup, a 5 s watchdog forces exit if cleanup hangs, and a second signal exits immediately (130). The final summary prints and `runtime-report.json` is written to `<cwd>/.cloud-meter/`. The summary always prints a hard-coded "99.9% EXTRAPOLATED ACCURACY".

## B13. Build, scripts and tests
- `npm run build` runs, in order:
  - `scripts/generate-ec2-catalog.mjs` (CSV to TS; drops `Generation == previous` and rows without cost, vCPU or memory; hard-codes `us-east-1`, Linux, on-demand).
  - `tsc -p tsconfig.json`.
  - `scripts/copy-templates.mjs` (EJS templates into `dist/iac/templates`).
- `npm run dev -- <args>` runs `tsx src/bin.ts`. `npm test` runs vitest (scoped to `tests/**`). `npm run typecheck` runs `tsc --noEmit`. The `version` lifecycle runs `scripts/sync-version.mjs`. `postinstall` only prints a hint.
- Tests (30): topology detector (4), interviewer prompts with mocks (2), CI-mode estimate (3), AWS sizer (4), calculator (3), EC2 lookup (4), CPU normalizer (4), IaC compiler snapshot (2), AI advisor with mocked SDK (4).
- Package: `bin` → `bin/cloud-meter.js` → `dist/bin.js`; `files: [dist, bin]`; there is no library entry point.

## B14. Where a smarter "AWS decision system" would plug in

| Concern | Today | Natural seam |
|---|---|---|
| What the app is | 3 enums from about 25 signals (B6) | extend `analyzeTopology` to emit a richer signals object (workers, websockets, storage, cache, queues, Docker, serverless configs, SDKs, routes) |
| Which AWS services | 5 hard-coded SKUs (B7, B8) | replace `determineAWSTopology` with candidate generation, constraint filtering and scoring, returning a ranked list of architecture plans |
| Traffic to capacity | one threshold, MAU only (B7) | new traffic-model module (peak RPS, payload, concurrency) feeding sizing |
| Price | static table (B8) | pricing service backed by AWS Price List data, priced from the same plan the Terraform is generated from |
| IaC | fixed 3-tier template set (B11) | template selection driven by the chosen plan (Lambda, App Runner, ECS, Aurora, DynamoDB modules) |
| Explanation | none | per-decision "why / rejected because" trail on the plan; an LLM may narrate but not decide |
| Contract | `WorkloadModel` with no version (B5) | versioned schema (`plan.json`) shared by `estimate`, `generate` and `explain` |

---

# PART C — File-by-file index, UI details and test index

## C1. Source index (every file under `src/`, `bin/`, `scripts/`)

| File | Purpose | Key exports |
|---|---|---|
| `bin/cloud-meter.js` | npm executable shim; imports `../dist/bin.js` | — |
| `src/bin.ts` | commander setup; registers `estimate`, `analyze`, `generate`; no-args → wizard; shared `handleCommandError` | — |
| `src/types.ts` | shared types | `TopologyResult`, `SizingApproach`, `ExplicitResourceSpec`, `WorkloadModel` |
| `src/commands/estimate.ts` | orchestrates estimate: interview → size → price → print → save → budget gate | `runEstimateCommand` |
| `src/commands/generate.ts` | orchestrates generate: read workload → overwrite guard → compile → terraform fmt/validate → next steps | `runGenerateCommand`, `GenerateOptions` |
| `src/commands/analyze.ts` | validates URL (loopback only), PID, headroom; creates and runs `RuntimeSandbox` | `runAnalyzeCommand`, `AnalyzeOptions` |
| `src/core/interviewer.ts` | all prompts and `--ci` flag handling; builds `WorkloadModel`; defines the SKU choice lists | `runScaleInterview`, `EstimateOptions`, `persistTopologyOverride` (unused) |
| `src/core/paths.ts` | `.cloud-meter` path helpers (`workload.json`, `analysis.json`, `topology.json`); only `getWorkloadPath` is used | `getWorkloadPath` + 5 others |
| `src/detectors/topology-detector.ts` | static scan → signals → `TopologyResult` (B6) | `detectTopology`, `analyzeTopology` |
| `src/pricing/aws-sizer.ts` | traffic/explicit → list of SKUs (B7) | `determineAWSTopology`, `SizedResource` |
| `src/pricing/catalog.ts` | static price table + lookup (B8) | `AWS_PRICING_CATALOG`, `getPricing`, `SkuPricing` |
| `src/pricing/calculator.ts` | integer-cent cost calculation, spikey DB buffer, region fallback | `calculateCost`, `PricingResult` |
| `src/pricing/ec2-lookup.ts` | cheapest EC2 matching vCPU/RAM/arch/region | `findCheapestMatchingEC2` |
| `src/pricing/data/ec2-catalog.ts` | generated (do not edit); 1,322 instances, us-east-1 | `ec2Catalog`, `EC2InstanceSpec` |
| `src/analysis/budget.ts` | budget gate (B9) | `enforceBudgetGate` |
| `src/config/index.ts` | reads `cloud-meter.config.json` | `loadConfig`, `CloudMeterConfig` |
| `src/ai/advisor.ts` | optional Gemini MAU/pattern estimate (B10) | `getAIWorkloadEstimate` |
| `src/reporting/formatter.ts` | `--json` printer for estimate | `printJsonEstimate` |
| `src/iac/compiler.ts` | builds template context, renders EJS to files (B11) | `IaCCompiler` |
| `src/iac/templates/aws/*.tf.ejs` | 6 Terraform templates (B11) | — |
| `src/runtime/process-discovery.ts` | port → PID (netstat / lsof) | `discoverListeningPid`, `ProcessDiscoveryError` |
| `src/runtime/telemetry.ts` | pidusage sampler, 60-sample history, stats | `TelemetryMonitor` |
| `src/runtime/load-generator.ts` | simulated request counters and latency (B12) | `LoadGenerator` |
| `src/runtime/sandbox.ts` | ties telemetry + load + dashboard; simulation math; writes runtime report | `RuntimeSandbox` |
| `src/runtime/lifecycle.ts` | SIGINT/SIGTERM handling, cleanup callbacks, watchdog | `LifecycleManager`, `globalLifecycle` (created at import time) |
| `src/sizing/cpu-normalizer.ts` | CPU % → vCPU with headroom | `normalizeProcessCpu` |
| `src/ui/wizard.ts` | main interactive menu (B4.1) | `runInteractiveWizard` |
| `src/ui/prompts.ts` | Inquirer wrappers adding Esc cancel | `select`, `input`, `confirm` |
| `src/ui/interrupt.ts` | Ctrl+C / Esc error types and predicates (no Inquirer import) | `PromptCancelledError`, `isCtrlC`, `isEsc` |
| `src/ui/welcome.ts` | boxed welcome banner (see C2) | `printWelcomeScreen` |
| `src/ui/runtime-dashboard.ts` | live dashboard, keyboard handling, final summary (see C2) | `RuntimeDashboard`, `DashboardState` |
| `scripts/generate-ec2-catalog.mjs` | CSV → `ec2-catalog.ts` | — |
| `scripts/copy-templates.mjs` | copies EJS templates into `dist/` | — |
| `scripts/sync-version.mjs` | writes `package.json` version into `src/bin.ts` | — |
| `vitest.config.ts` | limits vitest to `tests/**/*.test.ts` | — |

## C2. UI details

**Welcome banner** (`printWelcomeScreen`): rounded box with a left column (cloud ASCII art, "Welcome to Cloud-Meter!", workspace = `process.cwd()` truncated to 32 chars) and right column ("Tips for getting started" and "What's new"). Version comes from `package.json` two levels above the file (falls back to `0.1.0`). *Known text errors:* it says to run `cloud-meter analyze .` "to scan your codebase" (`analyze` needs a URL, not a path). It also announces `--ci` support and `maxMonthlyBudget` as "what's new".

**Wizard menu labels:** the runtime option is labelled "Dynamic Runtime Analysis (High Accuracy)" while the dashboard itself calls the output "SIMULATED".

**Live dashboard** (`RuntimeDashboard.render`, redrawn via `log-update` every 400 ms; width fixed at 72 chars):
- Header "CLOUD-METER · SIMULATED RUNTIME OPTIMIZER" with a fixed "99.9% ACCURACY (MATHEMATICAL)" badge.
- Target URL, PID, elapsed seconds.
- *SIMULATED TELEMETRY*: virtual traffic (target RPS, simulated RPS, success rate, total requests); projected latency (avg, p50, p95, p99); simulated resources (CPU avg/peak %, RAM avg/peak).
- ASCII line chart of RAM history (asciichart, height 5). Colour by max: green ≤ 512 MB, yellow > 512, red > 1024, magenta > 2048 (labelled "fake thresholds" in the code). "Calibrating simulation model..." until samples exist.
- *INSTANCE RECOMMENDATION*: required memory GiB and vCPU (with headroom), recommended EC2 type with vCPU/GiB, hourly and monthly price, or "Calculating...".
- Key legend: ▲▼◀▶ change target RPS by ±10; Ctrl+C / Esc / q stop.
- Keyboard: raw mode when stdin is a TTY (`readline.emitKeypressEvents`); in a non-TTY there is no key input at all, so only a signal can stop it.

**Final summary** (`renderFinalSummary`): "CLOUD-METER MATHEMATICAL SIMULATION COMPLETE"; target, duration, virtual traffic, projected latency, projected resources, recommended EC2 + monthly cost, then the fixed "99.9% EXTRAPOLATED ACCURACY" line and a "Success: report cached" message (printed even when the run ended in an error).

## C3. Test index (30 tests, all passing; run with `npm test`)

| File | Tests | What is covered |
|---|---|---|
| `tests/topology-detector.test.ts` | 4 | Express+Prisma+Postgres detection; Next.js+Drizzle; ignores `node_modules` and survives invalid AST; MongoDB from `.env` |
| `tests/interviewer.test.ts` | 2 | reads cached analysis and builds a traffic workload; topology override + resource-based flow (prompts mocked) |
| `tests/commands/ci-mode.test.ts` | 3 | `--ci` builds workload from flags; missing `--mau` throws; budget exceeded calls `exit(1)` |
| `tests/pricing/aws-sizer.test.ts` | 4 | 5,000 MAU → micro; 50,000 MAU + spikey → small/medium; Mongo → docdb; explicit resources honored |
| `tests/pricing/calculator.test.ts` | 3 | plain cost; +20 % buffer only on DB when spikey; region fallback |
| `tests/pricing/ec2-lookup.test.ts` | 4 | cheapest match; RAM constraint; architecture constraint; no match → null (catalog mocked) |
| `tests/sizing/cpu-normalizer.test.ts` | 4 | 150 % → 1.5 cores; headroom; minimum 1 vCPU; ceil at exact boundary |
| `tests/iac/compiler.test.ts` | 2 | snapshot of Fargate+RDS output; abort when directory exists and user declines overwrite |
| `tests/ai/advisor.test.ts` | 4 | null without key; valid payload parsed; API error → null; bad JSON → null (SDK mocked) |

**Never tested:** the built CLI end-to-end, `generate` on non-Postgres or no-DB stacks, `analyze`, telemetry, load generator, process discovery, lifecycle, wizard, prompts wrapper (Esc), `budget.ts` edge cases, `loadConfig`, `formatter.ts`, the welcome banner.

## C4. Corrections and clarifications to Part A
- The dashboard does label itself "SIMULATED"; the misleading parts are the wizard label "High Accuracy", the fixed "99.9%" badge and summary line, and the invented latency/success numbers.
- Ctrl+C / Esc behaviour described in Part A §5 was changed after the audit (see B3); the "cannot interrupt a hung shutdown" problem is addressed in code but not yet verified in a real terminal.
- Everything in Part A marked VERIFIED was observed by running the built CLI on Windows 11 / Node 24; nothing was run on Linux or macOS.
