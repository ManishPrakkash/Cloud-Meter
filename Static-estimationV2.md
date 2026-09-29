# Cloud-Meter — Static Codebase Analysis (Estimation) V2
## Architecture Discovery & Production-Grade Enhancement Questionnaire

> **IMPORTANT: PLANNING ONLY**
>
> Do NOT modify code, create files, install packages, migrate architecture, or implement anything yet.
>
> First inspect the existing Cloud-Meter implementation and answer every question below.
>
> The goal is to redesign/enhance **Static Codebase Analysis (Estimation)** into a production-grade, evidence-driven AWS architecture and cost estimation system.
>
> After answering all questions, produce a complete implementation plan and wait for explicit approval before changing the codebase.

---

# 1. PRODUCT CONTEXT

Cloud-Meter currently has three major capabilities:

1. **Dynamic Runtime Analysis — High Accuracy**
2. **Static Codebase Analysis — Estimation**
3. **Generate IaC — Terraform**

There is also a combined workflow:

```text
Static Analysis
      ↓
Estimate
      ↓
Generate Terraform
```

The current work is focused ONLY on:

```text
Static Codebase Analysis (Estimation)
```

AWS is the primary provider for this version.

The objective is NOT to build a simple AWS price calculator.

The objective is:

> Analyze a real production-level application → understand its architecture → infer workload characteristics → model infrastructure requirements → evaluate multiple AWS architectures → calculate estimated cost → explain assumptions, uncertainty, risks, trade-offs, and recommendations.

---

# 2. CURRENT PROBLEM

The current implementation behaves approximately like:

```text
Detect framework
      ↓
Ask user MAU / traffic
      ↓
Choose fixed compute SKU
      ↓
Choose fixed database SKU
      ↓
Print monthly price
```

Example:

```text
700,000 MAU
      ↓
Fargate Small
      +
RDS db.t4g.medium
      ↓
$81.61/month
```

This is too simplistic.

A real production application with 700,000 MAU could have completely different requirements depending on:

- requests/user
- peak concurrency
- request rate
- API complexity
- background jobs
- database reads/writes
- query complexity
- response payload size
- caching
- CDN usage
- storage growth
- file uploads
- WebSockets
- external API calls
- availability requirements
- geographic distribution
- traffic burstiness
- autoscaling
- database connections
- read/write ratio
- retention
- backup requirements
- network architecture
- NAT usage
- load balancing
- observability
- deployment architecture

Therefore, redesign the feature around **evidence + workload modeling + scenario analysis**, not fixed mappings.

---

# 3. FIRST: INSPECT THE EXISTING CODEBASE

Before proposing changes, inspect:

- CLI architecture
- command routing
- analyze command
- estimate command
- configuration system
- architecture detector
- framework detector
- ORM detector
- database detector
- workload model
- AWS pricing implementation
- AWS SKU mapping
- cost calculation engine
- caching
- `.cloud-meter` storage
- JSON output
- interactive prompts
- error handling
- tests
- fixtures
- Terraform generation integration
- existing static analysis engine
- existing dynamic analysis architecture

Report:

### A. What already works?

### B. What is currently hard-coded?

### C. What assumptions are currently hidden?

### D. Which modules should be reused?

### E. Which modules should be redesigned?

### F. Which modules should be completely replaced?

### G. Where can the existing architecture create inaccurate estimates?

### H. What technical debt already exists?

---

# 4. CORE PRODUCT QUESTION

What should Cloud-Meter actually answer?

The final feature should answer questions such as:

```text
What does this application actually appear to need?

What AWS architecture could support it?

How much could that architecture cost?

What assumptions produced the estimate?

What evidence came from the source code?

What information is missing?

How sensitive is the estimate to those assumptions?

What are the major cost drivers?

What happens if traffic increases 2x / 5x / 10x?

What architecture changes would improve cost/performance?

Which parts are high-confidence?

Which parts are uncertain?

What should the developer verify before deployment?
```

Design the system around answering these questions.

---

# 5. STATIC ANALYSIS MUST BE EVIDENCE-DRIVEN

The analyzer should not simply detect:

```text
NestJS
Prisma
PostgreSQL
```

It should build an:

```text
Application Architecture Profile
```

Determine what evidence can be extracted statically.

Investigate whether we can detect:

### Application

- framework
- language
- runtime
- package manager
- monorepo
- services
- applications
- workers
- scheduled jobs
- queues
- WebSocket usage
- GraphQL
- REST
- gRPC
- serverless functions
- background processing

### Database

- database engine
- ORM
- number of models
- model relationships
- indexes
- migrations
- query patterns
- transaction usage
- connection pooling
- read/write patterns
- pagination
- aggregation
- joins
- raw SQL
- potentially expensive queries

### Storage

Detect:

- S3
- local file storage
- object storage libraries
- upload endpoints
- image/video/document processing
- generated files
- large payload handling

### Cache

Detect:

- Redis
- Memcached
- in-memory cache
- cache libraries
- cache decorators
- session storage

### Messaging

Detect:

- SQS
- Kafka
- RabbitMQ
- BullMQ
- Redis queues
- event-driven patterns

### External Services

Detect:

- payment providers
- email
- SMS
- authentication providers
- third-party APIs
- AI APIs
- webhooks

### Networking

Detect evidence for:

- public API
- internal API
- load balancing
- CDN
- reverse proxy
- WebSockets
- long polling
- external API traffic

For every detected component, record:

```text
component
evidence
source file
line/range
confidence
detection method
```

---

# 6. CONFIDENCE MUST BECOME REAL

The current output says:

```text
Confidence: 100/100
```

This is not acceptable unless the system can justify it.

Design a real confidence model.

For example:

```text
Architecture Detection Confidence
Workload Confidence
Infrastructure Mapping Confidence
Pricing Confidence
Overall Estimate Confidence
```

Each should explain:

```text
HIGH
MEDIUM
LOW
UNKNOWN
```

Ask:

- What evidence increases confidence?
- What evidence decreases confidence?
- How should contradictory evidence be handled?
- What happens if framework detection says NestJS but the user says Next.js?
- What happens if multiple frameworks are detected?
- What happens in a monorepo?
- What happens when package.json is missing?
- What happens when only compiled JS exists?
- What happens when the source is incomplete?

Do NOT claim 100% confidence simply because detection succeeded.

---

# 7. USER CONFIRMATION FLOW

Design a better interactive flow.

Instead of:

```text
Architecture analysis complete.

Framework: nestjs
ORM: prisma
Database: postgres

Does this architecture look correct?
```

Determine whether the CLI should show:

```text
Detected Architecture
────────────────────────────────

Framework       Next.js
Runtime         Node.js
Database        PostgreSQL
ORM             Prisma
API             REST
Cache           Not detected
Queue           Not detected
Object Storage  Not detected

Confidence      92%

Evidence
  ✓ package.json
  ✓ prisma/schema.prisma
  ✓ src/app/*
  ✓ API route patterns

Potential uncertainty
  ! Redis may exist outside scanned directory

[Continue] [Review] [Correct]
```

Then ask:

- Which fields should users be able to override?
- Should corrections be persisted?
- Should corrections be stored in `.cloud-meter/`?
- Should corrections override future scans?
- Should user corrections have higher priority than static detection?
- How should stale corrections be detected?

---

# 8. WORKLOAD MODEL — REDESIGN COMPLETELY

The workload model should NOT depend only on MAU.

Design a multi-dimensional workload model.

Investigate collecting:

### Traffic

- MAU
- DAU
- requests/user/day
- average RPS
- peak RPS
- peak-to-average ratio
- concurrency
- traffic growth
- seasonal spikes
- burst duration
- regional distribution

### API behavior

- read/write ratio
- average response size
- heavy endpoints
- expensive endpoints
- authentication traffic
- upload traffic
- download traffic

### Database

- queries/request
- reads/request
- writes/request
- average row size
- database size
- storage growth/month
- connection count
- transaction rate
- read/write ratio

### Background workloads

- jobs/minute
- job duration
- queue depth
- scheduled jobs
- batch workloads

### Storage

- uploads/month
- average file size
- downloads/month
- retention period
- storage growth

### Network

- ingress GB/month
- egress GB/month
- CDN percentage
- cross-AZ traffic
- external API traffic

---

# 9. DON'T FORCE USERS TO KNOW CLOUD TERMINOLOGY

A real developer may know:

```text
700k MAU
50 requests/user/day
20% peak traffic
```

but may not know:

```text
vCPU
Fargate task count
IOPS
NAT Gateway
ALB LCUs
RDS burst credits
```

The system should translate:

```text
Developer Workload
        ↓
Normalized Workload Model
        ↓
AWS Resource Requirements
```

Design the intermediate model.

---

# 10. WORKLOAD INPUT MODES

Support multiple estimation modes.

### Mode A — Quick Estimate

Minimal questions:

```text
MAU
Requests/user/day
Traffic pattern
Region
Availability requirement
```

### Mode B — Detailed Estimate

Ask more workload questions.

### Mode C — Code-Inferred Estimate

Infer as much as possible from source code.

### Mode D — Hybrid

Best default:

```text
Static analysis
      +
small number of user questions
      ↓
workload model
```

Determine which mode should be the default.

---

# 11. ASK ONLY QUESTIONS THAT CHANGE THE RESULT

Every interactive question must have a purpose.

For every proposed question, document:

```text
Question:
Why needed:
What calculation changes:
AWS services affected:
What happens if unknown:
Default:
Confidence impact:
```

Avoid asking unnecessary questions.

---

# 12. TRAFFIC MODEL

Design a proper traffic model.

The system should distinguish:

```text
Average traffic
Peak traffic
Burst traffic
Sustained traffic
```

Investigate formulas for converting:

```text
MAU
DAU
requests/user/day
peak factor
```

into:

```text
average RPS
peak RPS
concurrency
```

Handle:

- unrealistic inputs
- zero users
- extremely high users
- extremely high request rates
- inconsistent inputs
- 24-hour traffic
- business-hour traffic
- burst events

Do not silently accept impossible combinations.

---

# 13. DATABASE SIZING

Do not map:

```text
PostgreSQL → db.t4g.medium
```

automatically.

Determine database sizing from:

- expected database size
- growth
- connections
- queries/sec
- reads/sec
- writes/sec
- transaction rate
- storage requirements
- IOPS requirements
- availability
- read replicas
- backup retention
- workload pattern

Investigate how static code evidence can estimate these values and where user input is mandatory.

RDS pricing includes more than instance compute: storage, provisioned IOPS where applicable, backup storage, data transfer, deployment configuration, and other dimensions can affect cost.

---

# 14. COMPUTE SIZING

Do not map:

```text
700k MAU → Fargate Small
```

Determine compute requirements from:

- peak RPS
- average RPS
- concurrency
- request complexity
- CPU-heavy operations
- memory-heavy operations
- average request duration assumptions
- background jobs
- minimum instances
- maximum instances
- autoscaling
- availability requirements

Consider:

```text
Fargate
EC2
Lambda
ECS on EC2
```

when appropriate.

Determine how the system should compare these options rather than blindly selecting Fargate.

AWS Compute Optimizer itself evaluates ECS Fargate task CPU/memory sizing and distinguishes under-provisioned, over-provisioned, and optimized resources using utilization data. Static Cloud-Meter estimates should therefore clearly distinguish **predicted sizing** from **runtime-validated sizing**.

---

# 15. AUTOSCALING

Static estimation must model scaling.

Determine:

- minimum task count
- expected average task count
- peak task count
- scaling policy
- scale-out delay
- scale-in delay
- burst handling
- deployment capacity
- availability requirements

Ask whether Cloud-Meter should output:

```text
Minimum:
2 tasks

Typical:
4 tasks

Peak:
12 tasks
```

rather than:

```text
1 Fargate task
```

---

# 16. HIGH AVAILABILITY

The user should be able to choose:

```text
Development
Production
High Availability
Mission Critical
```

or another better model.

Map this to architecture requirements.

Consider:

- multiple AZs
- load balancer
- database Multi-AZ
- replicas
- backups
- failover
- deployment strategy
- health checks

AWS identifies reliability and performance as architecture-level concerns rather than merely SKU-selection concerns.

---

# 17. AWS ARCHITECTURE OPTIONS

Do not return only one architecture.

Generate multiple scenarios.

For example:

```text
Scenario A — Cost Optimized

Scenario B — Balanced

Scenario C — High Availability
```

Each should include:

```text
Architecture
Monthly estimate
Performance assumptions
Availability characteristics
Major risks
Major cost drivers
```

Do NOT label one "best" without user-defined criteria.

---

# 18. AWS SERVICE COVERAGE

For the AWS-first implementation, determine the initial supported service matrix.

At minimum investigate:

### Compute

- ECS Fargate
- EC2
- Lambda

### Networking

- ALB
- NAT Gateway
- CloudFront
- data transfer

### Database

- RDS PostgreSQL
- RDS MySQL
- Aurora PostgreSQL
- Aurora MySQL

### Cache

- ElastiCache Redis/Valkey

### Storage

- S3
- EBS

### Messaging

- SQS

### Observability

- CloudWatch

### Security

- KMS
- Secrets Manager

Do not implement every AWS service immediately.

Determine a prioritized V1/V1.1/V2 service matrix.

---

# 19. NETWORKING COSTS

The current estimator appears to ignore important networking components.

Investigate modeling:

- ALB
- NAT Gateway
- public/private subnet architecture
- internet egress
- cross-AZ traffic
- CloudFront
- S3 transfer
- database traffic
- service-to-service traffic

Determine when each should be included.

NAT Gateway especially needs careful treatment because architecture assumptions can materially change cost.

---

# 20. STORAGE COSTS

Model:

```text
Initial storage
Monthly growth
Retention
Backups
Snapshots
Object storage
Database storage
Ephemeral storage
```

For RDS, explicitly account for storage type and configuration rather than treating database price as instance-only. AWS documents separate storage and provisioned-IOPS dimensions and different deployment options.

---

# 21. BACKUP & DISASTER RECOVERY

Ask whether the estimator should model:

- backup retention
- snapshots
- cross-region backup
- disaster recovery
- RPO
- RTO

Determine how these affect architecture and cost.

---

# 22. OBSERVABILITY

Determine whether production estimates should include:

- CloudWatch logs
- metrics
- alarms
- traces
- log retention
- log volume

Do not silently assume observability is free.

---

# 23. AWS PRICING ENGINE

This is extremely important.

Do NOT hard-code:

```text
Fargate Small = $31.97
RDS Medium = $49.64
```

as the primary pricing source.

Design a pricing abstraction:

```text
Pricing Provider
      │
      ├── AWS Price List
      ├── Cached AWS Catalog
      └── Versioned Local Snapshot
```

AWS provides Price List Query and Bulk APIs for programmatic product/pricing data. The public AWS Pricing Calculator currently does not provide an API.

Determine:

- How prices are fetched
- How prices are cached
- How prices are versioned
- How region differences are handled
- How currency is handled
- How price changes are detected
- What happens offline
- What happens when AWS pricing cannot be retrieved
- How price provenance is displayed
- How stale prices are detected

Every estimate should expose:

```text
Pricing source
Pricing timestamp
Region
Currency
Pricing assumptions
```

---

# 24. COST ESTIMATE SHOULD BE TRANSPARENT

Instead of:

```text
TOTAL: $81.61/month
```

produce something like:

```text
Estimated Monthly Cost

Compute             $XX
Database            $XX
Load Balancer       $XX
NAT                 $XX
Storage             $XX
Network             $XX
Observability       $XX
Backups             $XX
────────────────────────
Estimated Total     $XXX

Confidence: Medium

Range:
$XXX – $XXX / month
```

Determine how to calculate the range.

---

# 25. ESTIMATE RANGE

Static estimation should not pretend to be exact.

Design:

```text
Low
Expected
High
```

or:

```text
Estimated:
$300/month

Likely range:
$220–$480/month
```

Determine how uncertainty propagates through:

- traffic
- compute
- database
- storage
- network
- scaling

---

# 26. SENSITIVITY ANALYSIS

This could become one of Cloud-Meter's strongest features.

Show:

```text
If traffic doubles:
Estimated cost → $X

If traffic increases 5×:
Estimated cost → $Y

If traffic increases 10×:
Estimated cost → $Z
```

Also identify:

```text
Cost sensitivity:
Traffic       HIGH
Storage       MEDIUM
Database      HIGH
Network       HIGH
```

Determine the mathematical model.

---

# 27. WHAT-IF SCENARIOS

Allow:

```text
cloud-meter estimate
```

to generate scenarios such as:

```text
Current
2× traffic
5× traffic
10× traffic
```

Potentially:

```text
Single-AZ
Multi-AZ
HA
Cost Optimized
Performance Optimized
```

Determine how scenarios should be represented internally.

---

# 28. COST DRIVER ANALYSIS

The report should answer:

> What is actually making this architecture expensive?

Example:

```text
Top Cost Drivers

1. RDS compute              38%
2. NAT Gateway              24%
3. Fargate                  19%
4. Data transfer            11%
5. CloudWatch                5%
6. S3                        3%
```

Determine how this can be calculated reliably.

---

# 29. ARCHITECTURE TRADE-OFFS

The report should explain trade-offs.

Example:

```text
Option A
Lower cost
Lower availability

Option B
Higher cost
Multi-AZ
Better resilience

Option C
Higher operational complexity
Potentially better scaling
```

Do not simply recommend a single architecture.

Present the evidence and trade-offs so the developer/cloud engineer can decide.

---

# 30. STATIC VS RUNTIME BOUNDARY

This distinction must be explicit.

Static analysis can infer:

- architecture
- dependencies
- technology
- endpoints
- workload hints
- storage usage
- query patterns
- scaling requirements from assumptions

Static analysis cannot reliably know:

- actual CPU utilization
- actual memory utilization
- actual latency
- actual traffic
- actual database IOPS
- actual connection saturation
- actual cache hit ratio

Therefore design the output around:

```text
STATIC ESTIMATE
```

and clearly indicate:

```text
Requires Runtime Validation
```

The future Dynamic Runtime Analysis feature can then replace assumptions with observed metrics.

---

# 31. FUTURE RUNTIME BRIDGE

Design the data model so:

```text
Static Estimate
       ↓
Runtime Analysis
       ↓
Observed Metrics
       ↓
Estimate Correction
       ↓
Higher Confidence
```

can happen later without rewriting the estimator.

For example:

```text
Static:
Expected RPS = 500

Runtime:
Observed peak RPS = 820

Cloud-Meter:
Revised architecture recommendation
```

---

# 32. AWS REALITY CHECK

Determine how Cloud-Meter should eventually compare static predictions with AWS reality.

Potential sources include:

- AWS Cost Explorer
- AWS Cost and Usage Reports / CUR
- CloudWatch
- Compute Optimizer
- resource metadata
- tags

AWS CUR can provide resource-level information when configured to include resource IDs, and CUR 2.0 supports hourly, daily, and monthly granularity.

Determine whether future Cloud-Meter should support:

```text
Estimated Cost
      ↓
Actual AWS Cost
      ↓
Variance
      ↓
Model Improvement
```

---

# 33. COST ESTIMATE EXPLANATION

Every number should have a reason.

For example:

```text
Fargate

Why:
Peak RPS requires approximately X tasks under the selected assumptions.

Assumptions:
CPU/request = X
Memory/request = X
Peak RPS = X

Confidence:
Medium

Validation:
Runtime metrics recommended.
```

The user should never see a mysterious SKU selection.

---

# 34. CODE EVIDENCE → INFRASTRUCTURE EVIDENCE

Design an explainability chain:

```text
Source Code
    ↓
Detected Pattern
    ↓
Workload Inference
    ↓
Infrastructure Requirement
    ↓
AWS Resource
    ↓
Price
    ↓
Final Cost
```

Every major estimate should be traceable through this chain.

Example:

```text
src/api/orders.ts
      ↓
High-read endpoint
      ↓
Estimated 60% of API traffic
      ↓
Database read load
      ↓
RDS sizing
      ↓
Monthly DB estimate
```

Determine how to store this provenance.

---

# 35. DETECTION OF ARCHITECTURAL ANTI-PATTERNS

Static estimation should not only detect technologies.

Investigate detection of:

- no caching
- database directly exposed to public network
- synchronous heavy jobs
- large file uploads through API server
- excessive database connections
- no queue for long-running jobs
- missing CDN for large public assets
- excessive external API calls
- no background worker
- monolithic workload
- high fan-out requests
- N+1 query patterns
- unbounded pagination
- expensive aggregation
- large response payloads

Determine which of these can actually be detected statically with sufficient confidence.

---

# 36. EDGE CASES

Explicitly design handling for:

### Project structure

- empty repository
- monorepo
- multiple backend services
- frontend-only project
- serverless project
- mixed frameworks
- generated source
- compiled source
- missing package.json
- broken package.json

### Architecture

- multiple databases
- multiple ORMs
- multiple queues
- multiple caches
- multiple deployment targets

### Inputs

- zero MAU
- negative values
- extremely large values
- impossible request rates
- missing traffic information
- conflicting answers

### AWS

- unavailable pricing
- unsupported region
- unsupported service
- pricing API failure
- stale cache
- new AWS SKU
- discontinued SKU

### CLI

- Ctrl+C
- network failure
- offline mode
- Windows PowerShell
- Linux
- macOS
- terminal without color
- CI environment
- non-TTY environment

---

# 37. WINDOWS MUST BE FIRST-CLASS

The current development environment includes Windows PowerShell.

Ensure the design works correctly with:

```text
Windows
PowerShell
cmd
macOS
Linux
CI runners
Docker
```

Avoid shell-specific assumptions.

---

# 38. CLI UX

The CLI should feel like a professional developer tool.

Current flow:

```text
Choose framework
Choose ORM
Choose DB
Choose sizing
Choose traffic
Choose region
Choose provider
```

Improve it into a guided architecture review.

Potential flow:

```text
☁ Cloud-Meter

Analyzing architecture...
✓ Framework
✓ Database
✓ ORM
✓ API
✓ Cache
✓ Storage

Architecture confidence: 92%

──────────────────────────────

Workload

How much traffic do you expect?

○ Quick estimate
○ Detailed estimate
○ Infer from code
○ I don't know

──────────────────────────────

Deployment

○ Development
○ Production
○ High Availability

──────────────────────────────

AWS Region
○ us-east-1
○ eu-central-1
○ Other
```

Determine the best UX.

---

# 39. DON'T MAKE THE CLI TOO LONG

A production developer should not answer 30 questions every time.

Design:

```text
Quick Mode
Detailed Mode
Expert Mode
CI Mode
```

Determine what questions belong in each.

---

# 40. PERSISTENCE

Determine what should be saved under:

```text
.cloud-meter/
```

Potential files:

```text
architecture.json
workload.json
estimate.json
pricing.json
overrides.json
analysis.json
```

Determine:

- which are cache
- which are user configuration
- which are reproducible artifacts
- which should be gitignored
- which can safely be committed
- schema versioning
- migration strategy

---

# 41. REPRODUCIBILITY

If a developer runs:

```text
cloud-meter estimate
```

today and again next month, pricing may change.

Design a reproducibility mechanism.

The report should potentially record:

```text
Cloud-Meter version
Analysis timestamp
AWS pricing timestamp
Region
Pricing source
Architecture model version
Workload model version
```

Determine whether a developer should be able to reproduce an old estimate.

---

# 42. JSON OUTPUT

Design a stable machine-readable schema.

Example conceptual structure:

```json
{
  "version": "2",
  "project": {},
  "architecture": {},
  "workload": {},
  "assumptions": [],
  "aws": {},
  "scenarios": [],
  "cost": {},
  "confidence": {},
  "risks": [],
  "evidence": [],
  "pricing": {}
}
```

Determine the final schema and versioning strategy.

---

# 43. CI/CD

Determine what CI should validate.

Potential examples:

```bash
cloud-meter estimate . --ci
```

Possible gates:

```text
Monthly cost > budget
Estimate confidence too low
Unsupported architecture
High architecture risk
Cost increase > 20%
```

Determine which should be available.

---

# 44. BUDGET GUARDRAILS

The current product mentions:

```text
maxMonthlyBudget
```

Make this meaningful.

Determine support for:

```text
Maximum monthly cost
Maximum scenario cost
Maximum cost increase
Maximum uncertainty
```

Example:

```text
Budget: $500/month

Estimated:
$420

Status:
✓ Within budget
```

and:

```text
Estimated:
$680

Status:
✗ Budget exceeded

Primary drivers:
NAT + database + compute
```

---

# 45. COST REGRESSION

A powerful CI feature:

```text
Previous estimate:
$320/month

Current estimate:
$410/month

Change:
+28.1%

Status:
⚠ Cost regression
```

Determine how to compare estimates safely.

---

# 46. ARCHITECTURE DIFF

If the developer changes the codebase:

```text
Before
RDS
Redis
Fargate

After
Aurora
Redis
Fargate
SQS
```

Cloud-Meter should eventually show:

```text
Architecture changed

+ SQS
+ Worker
~ Database changed
```

Determine whether this belongs in V1 or later.

---

# 47. SECURITY & PRIVACY

Static analysis should not upload source code by default.

Determine:

- Is all analysis local?
- What information is sent externally?
- What telemetry exists?
- Is telemetry opt-in?
- Are credentials ever read?
- Are `.env` files excluded?
- Are secrets redacted?
- Are source snippets stored?
- Is AWS credential access required?

The default should be safe for private repositories.

---

# 48. OPTIONAL AWS ACCOUNT INTEGRATION

Determine whether future versions should support:

```bash
cloud-meter estimate --aws-account
```

and optionally read:

- existing AWS resources
- current instance sizes
- CloudWatch metrics
- actual costs
- tags
- Compute Optimizer recommendations

This would transform:

```text
Static Estimate
```

into:

```text
Static Estimate + Existing Infrastructure Reality
```

But keep account access optional and least-privilege.

---

# 49. COMPUTE OPTIMIZER INTEGRATION

Investigate a future integration with AWS Compute Optimizer.

AWS Compute Optimizer supports recommendations for resources including ECS Fargate, EC2, Lambda, RDS, ElastiCache and others, using utilization information.

Determine:

- What permissions are needed?
- What data is required?
- How should recommendations be incorporated?
- How should Cloud-Meter distinguish AWS's recommendation from its own model?
- Can this become part of Dynamic Runtime Analysis?

---

# 50. AWS WELL-ARCHITECTED ALIGNMENT

Map the static analysis to relevant AWS architecture principles.

AWS Well-Architected currently defines six pillars:

- Operational Excellence
- Security
- Reliability
- Performance Efficiency
- Cost Optimization
- Sustainability


Do NOT attempt to implement the entire Well-Architected Framework immediately.

Instead determine which checks are realistically inferable from source code and architecture.

For each check define:

```text
Check
Evidence
Confidence
Impact
Recommendation
```

---

# 51. REPORT DESIGN

The final CLI output should be more useful than a table of SKUs.

Design a report similar to:

```text
☁ CLOUD-METER

Architecture Health
────────────────────────────

Confidence        91%
Architecture      Production
Estimated Cost    $420–$610/mo

Cost Drivers
────────────────────────────
Compute           $180
Database          $140
Network           $55
Storage           $25
Other             $20

Architecture Risks
────────────────────────────
⚠ Database scaling uncertainty
⚠ High network sensitivity

Workload
────────────────────────────
Average RPS       180
Peak RPS          900
MAU               700K

Scenarios
────────────────────────────
Cost Optimized    $320
Balanced          $420
High Availability $610

Next Actions
────────────────────────────
1. Validate peak RPS
2. Confirm DB growth
3. Validate network egress
4. Run Dynamic Analysis
```

Determine the final UX.

---

# 52. DO NOT USE A SINGLE SCORE AS THE WHOLE PRODUCT

Avoid:

```text
Cloud Score: 87/100
```

as the primary answer.

Instead consider separate dimensions:

```text
Architecture Confidence
Cost Confidence
Scalability Confidence
Production Readiness
Cost Efficiency
```

Determine the best metric model.

---

# 53. AI QUESTION

Do NOT automatically add an LLM just because AI sounds useful.

Determine whether AI genuinely improves:

- architecture interpretation
- ambiguous source-code understanding
- workload inference
- recommendation explanation

If AI is proposed:

- Is it optional?
- Is it local?
- Does it affect deterministic calculations?
- Can the product work without it?
- How are hallucinations controlled?
- How are AI recommendations validated?

The core estimate must remain deterministic and reproducible.

---

# 54. PACKAGE DEPENDENCY STRATEGY

For every proposed dependency:

Explain:

```text
Why needed
Problem solved
Bundle size impact
Startup impact
Security risk
Maintenance status
Alternative
```

Do not add packages simply because they are popular.

---

# 55. PERFORMANCE OF CLOUD-METER ITSELF

Cloud-Meter will analyze potentially huge repositories.

Determine:

- file traversal strategy
- concurrency
- AST parsing strategy
- caching
- incremental analysis
- ignored directories
- monorepo handling
- memory limits
- very large files
- generated files
- binary files

Target:

```text
Small repo     → fast
Large repo     → predictable
Monorepo       → scalable
CI             → deterministic
```

---

# 56. TESTING REQUIREMENTS

Design tests for:

### Architecture Detection

- NestJS
- Express
- Next.js
- Fastify
- monorepo
- mixed backend

### Database

- PostgreSQL
- MySQL
- MongoDB
- multiple databases

### Workload

- small
- medium
- massive
- burst traffic
- inconsistent inputs

### AWS

- pricing changes
- missing price
- unsupported region
- API timeout
- offline mode

### Cost

- compute only
- database only
- networking
- storage
- full architecture

### CLI

- Windows
- Linux
- macOS
- CI
- non-interactive
- Ctrl+C

### Regression

- previous estimate
- new estimate
- pricing version change
- analyzer version change

---

# 57. GOLDEN FIXTURES

Create realistic production-style fixtures.

Do NOT only test:

```text
server.js
```

Create fixtures resembling:

```text
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── repositories/
│   ├── workers/
│   └── app.ts
├── prisma/
├── tests/
├── Dockerfile
├── package.json
└── tsconfig.json
```

Include:

- good architecture
- inefficient architecture
- ambiguous architecture
- monorepo
- large application
- serverless
- worker-based system

---

# 58. ACCURACY BENCHMARK

Design an evaluation framework.

We need to know:

```text
How accurate is architecture detection?

How accurate is workload inference?

How accurate is resource selection?

How accurate is cost estimation?
```

Define measurable metrics.

For example:

```text
Detection accuracy
False positive rate
False negative rate
Cost estimation error
Confidence calibration
```

Do not claim production accuracy without benchmarking.

---

# 59. ESTIMATION ERROR

Define:

```text
Estimated cost
Actual cost
Absolute error
Percentage error
```

Eventually compare:

```text
Predicted: $500
Actual:    $570
Error:     14%
```

Determine how this feedback can improve future versions.

---

# 60. AWS PRICE DATA STRATEGY

Investigate whether the pricing layer should use:

```text
AWS Price List Query API
```

for targeted queries and/or:

```text
AWS Price List Bulk API
```

for cached catalog data.

AWS explicitly recommends the Bulk API for large amounts of product/pricing information and provides service/region-specific price list files.

Determine:

- pricing cache architecture
- update frequency
- cache invalidation
- fallback behavior
- SKU matching
- region mapping
- purchase model
- On-Demand
- Reserved
- Savings Plans
- free-tier treatment
- data transfer pricing

---

# 61. PURCHASE MODELS

Should Cloud-Meter estimate:

```text
On-Demand
Savings Plans
Reserved Instances
Spot
```

?

If yes:

- Which services?
- Which assumptions?
- Should the default remain On-Demand?
- How should commitment risk be communicated?

Do not mix discounted pricing into the default estimate without explicit user choice.

---

# 62. CURRENCY

Determine support for:

```text
USD
EUR
GBP
INR
```

and whether currency conversion should use:

- AWS-supported pricing
- exchange-rate provider
- cached conversion
- user-provided rate

Do not hide currency conversion assumptions.

---

# 63. REGION

Region should affect:

- service availability
- SKU availability
- pricing
- data transfer
- architecture options

Determine how unsupported services/regions are handled.

---

# 64. MULTI-REGION

Determine whether static analysis should detect or support:

```text
Single region
Multi-region active/passive
Multi-region active/active
```

Do not implement prematurely, but design the model so it can be added later.

---

# 65. ARCHITECTURE GRAPH

Investigate generating an internal architecture graph:

```text
Client
  ↓
CloudFront
  ↓
ALB
  ↓
ECS
  ├── RDS
  ├── Redis
  ├── SQS
  └── S3
```

This graph can become the foundation for:

- cost calculation
- Terraform generation
- runtime analysis
- architecture visualization

This should potentially become the central internal model of Cloud-Meter.

---

# 66. MOST IMPORTANT ARCHITECTURAL QUESTION

Should Cloud-Meter introduce a canonical internal representation such as:

```text
Cloud-Meter Architecture Model
```

that sits between:

```text
Source Code
       ↓
Architecture Model
       ↓
AWS Estimator
       ↓
Terraform Generator
       ↓
Runtime Analyzer
```

If yes, design the schema.

This could allow the three major features to share the same architecture model rather than implementing separate logic.

---

# 67. STATIC → ESTIMATE → TERRAFORM

Determine how to make this pipeline reliable:

```text
Analyze
   ↓
Architecture Model
   ↓
Workload Model
   ↓
Estimate
   ↓
Scenario Selection
   ↓
Terraform
```

Terraform should be generated from the same model used for estimation.

Otherwise:

```text
Estimate says:
2 ECS tasks

Terraform creates:
1 ECS task
```

which would be a serious product defect.

---

# 68. GENERATION SAFETY

Future Terraform generation must validate:

```text
Estimated architecture
        vs
Generated architecture
```

before writing files.

Determine validation requirements.

---

# 69. SEPARATE BACKEND SERVICE

Evaluate whether parts of Cloud-Meter should eventually run as a backend service.

Potential architecture:

```text
CLI
 │
 ▼
Cloud-Meter Engine
 │
 ├── Static Analyzer
 ├── Architecture Model
 ├── Workload Engine
 ├── Pricing Engine
 ├── Estimation Engine
 └── Report Engine
```

Optional hosted service:

```text
CLI
 │
 ▼
Cloud-Meter API
 │
 ├── Pricing Data
 ├── Historical Models
 ├── Runtime Data
 └── Analytics
```

Determine what should remain local and what could be remotely hosted.

Privacy should remain a first-class consideration.

---

# 70. FINAL REQUIRED DELIVERABLE FROM THE CODING AGENT

After answering all questions, produce:

## A. Current Architecture Audit

Explain the existing implementation.

## B. Problems

List current limitations and inaccurate assumptions.

## C. Target Architecture

Provide a complete architecture diagram.

## D. Canonical Data Model

Define:

```text
Architecture Model
Workload Model
Pricing Model
Estimate Model
Scenario Model
Confidence Model
Evidence Model
```

## E. Estimation Pipeline

Show:

```text
Source
→ Detection
→ Evidence
→ Architecture
→ Workload
→ Resource Sizing
→ Pricing
→ Scenarios
→ Cost
→ Confidence
→ Report
```

## F. AWS Service Matrix

For every supported AWS service:

```text
Detection
Sizing
Pricing
Inputs
Formula
Confidence
Edge Cases
```

## G. CLI UX

Design the exact interactive workflow.

## H. JSON Schema

Define the machine-readable output.

## I. Configuration

Define all configuration fields.

## J. Caching

Define what is cached and where.

## K. Pricing Strategy

Define how current AWS pricing is retrieved and versioned.

## L. Accuracy Strategy

Define benchmarking and validation.

## M. Testing Strategy

Include unit, integration, fixture, regression, CLI, pricing, and edge-case testing.

## N. Security & Privacy

Define secret handling, source-code handling, AWS credentials, network access, and telemetry.

## O. Migration Plan

Explain how to upgrade the current implementation without breaking:

```text
cloud-meter
cloud-meter analyze
cloud-meter estimate
cloud-meter generate
```

## P. Implementation Phases

Break the implementation into small phases.

For each phase:

```text
Goal
Files affected
New modules
Modified modules
Dependencies
Tests
Acceptance criteria
Risks
Rollback strategy
```

## Q. Definition of Done

Define measurable acceptance criteria for the complete Static Codebase Analysis V2.

---

# 71. NON-NEGOTIABLE PRODUCT PRINCIPLES

The implementation plan MUST follow these principles:

1. Production-grade, not college-project-grade.
2. Evidence-driven rather than fixed text generation.
3. Deterministic core calculations.
4. No fake precision.
5. Explicit assumptions.
6. Explicit confidence.
7. Explainable infrastructure decisions.
8. Current pricing data.
9. Multiple AWS architecture scenarios.
10. Cost ranges instead of false exactness.
11. Developer-friendly CLI.
12. Minimal unnecessary questions.
13. CI/CD compatible.
14. Offline-safe where possible.
15. Windows/macOS/Linux compatible.
16. Large-repository capable.
17. Secure by default.
18. No source-code upload by default.
19. No mandatory AI dependency.
20. Runtime analysis must remain a separate higher-accuracy capability.
21. Terraform generation must consume the same architecture model as estimation.
22. Every major estimate must be traceable back to evidence or an explicit assumption.
23. Every external dependency must justify its existence.
24. Every important feature must have edge-case tests.
25. Do not implement anything until this planning document is reviewed and approved.

---

# 72. FINAL QUESTION

Before implementation, answer this:

> **What would make Cloud-Meter genuinely useful to a professional backend developer or cloud engineer who already knows AWS and does not need another basic calculator?**

Identify the product capabilities that create genuine engineering value rather than simply adding more CLI options.

Then provide the final proposed V2 architecture and implementation roadmap.

**STOP AFTER THE PLAN. WAIT FOR APPROVAL.**