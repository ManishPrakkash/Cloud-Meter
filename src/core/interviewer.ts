import { confirm, select, input } from '../ui/prompts.js';
import chalk from 'chalk';
import ora from 'ora';
import { getAIWorkloadEstimate } from '../ai/advisor.js';
import { toLegacyTopology } from '../detectors/topology-detector.js';
import { UsageError } from '../errors.js';
import { type Quantity, exact } from '../model/quantity.js';
import type { Tier, TrafficShape } from '../model/workload.js';
import { renderScan } from '../reporting/scan-report.js';
import { type ScanResult, scanProject } from '../scan/index.js';
import {
  type Question, type Mode, parseAnswer, selectQuestions,
} from '../workload/questions.js';
import { UNITS } from '../workload/defaults.js';
import { loadWorkloadFile } from '../workload/file.js';
import { formatHumanNumber } from '../workload/numbers.js';
import { type PartialInputs, type ResolvedWorkload, applicabilityOf, resolveWorkload } from '../workload/resolve.js';
import type { ExplicitResourceSpec, TopologyResult, WorkloadModel } from '../types.js';
import {
  parseDatabase, parseFramework, parseMau, parseOrm, parsePattern, parseProvider, parseRegion,
  parseRequestsPerUser, parseShape, parseSizing, parseSku, parseTier,
} from './validate.js';

export interface EstimateOptions {
  ci?: boolean;
  mau?: number | string;
  requestsPerUser?: number | string;
  /** Legacy alias: steady | spikey. Prefer `shape`. */
  pattern?: string;
  shape?: string;
  tier?: string;
  region?: string;
  json?: boolean;
  framework?: string;
  orm?: string;
  database?: string;
  provider?: string;
  sizing?: string;
  computeSku?: string;
  dbSku?: string;
  /** Expert mode: read the workload from a JSON file. */
  workloadFile?: string;
  /** Ask the additional (detailed) questions. */
  detailed?: boolean;
  /** Ask nothing; use documented defaults for everything not given as a flag or in the file. */
  infer?: boolean;
  /** Downgrade "implausibly large" input errors to warnings. */
  allowExtreme?: boolean;
}

export interface InterviewResult {
  /** The simple model the current pricing engine and Terraform generator consume. */
  legacy: WorkloadModel;
  /** The full workload model: inputs with provenance, derived traffic, assumptions, confidence. */
  resolved: ResolvedWorkload;
  scan: ScanResult;
}

const COMPUTE_SKU_OPTIONS = [
  { value: 'fargate-micro', name: 'Fargate Micro (0.25 vCPU, 0.5 GB)' },
  { value: 'fargate-small', name: 'Fargate Small (1 vCPU, 2 GB)' },
];

const DATABASE_SKU_OPTIONS = [
  { value: 'rds-t4g-micro', name: 'RDS db.t4g.micro (Postgres/MySQL)' },
  { value: 'rds-t4g-medium', name: 'RDS db.t4g.medium (Postgres/MySQL)' },
  { value: 'docdb-t4g-medium', name: 'DocumentDB db.t4g.medium (MongoDB)' },
];

interface Prepared {
  sizingApproach: WorkloadModel['sizingApproach'];
  sizingExplicit: boolean;
  user: PartialInputs;
  shape?: TrafficShape;
  tier?: Tier;
  region?: string;
}

const shapeFromPattern = (pattern: 'steady' | 'spikey'): TrafficShape => (pattern === 'spikey' ? 'spiky' : 'steady');

/**
 * Validates every flag and the optional workload file. Runs before the (slower) codebase scan so a typo
 * fails in milliseconds and nothing is written.
 */
async function prepare(options: EstimateOptions): Promise<Prepared> {
  const sizingApproach = parseSizing(options.sizing);

  if (sizingApproach === 'traffic-based') {
    if (options.computeSku || options.dbSku) {
      throw new UsageError(
        '--compute-sku / --db-sku can only be used with --sizing resource-based.',
        'Add --sizing resource-based, or remove the SKU flags.'
      );
    }
  } else {
    if (options.computeSku) parseSku('--compute-sku', options.computeSku, 'compute');
    if (options.dbSku) parseSku('--db-sku', options.dbSku, 'database');
  }

  if (options.framework) parseFramework(options.framework);
  if (options.orm) parseOrm(options.orm);
  if (options.database) parseDatabase(options.database);
  parseProvider(options.provider);

  const file = options.workloadFile ? await loadWorkloadFile(options.workloadFile) : undefined;
  const user: PartialInputs = { ...file?.inputs };

  if (options.mau !== undefined) user.mau = exact(parseMau(options.mau), UNITS.mau, 'user');
  if (options.requestsPerUser !== undefined) {
    user.requestsPerUserPerDay = exact(parseRequestsPerUser(options.requestsPerUser), UNITS.requestsPerUserPerDay, 'user');
  }

  let shape: TrafficShape | undefined = file?.shape;
  if (options.pattern !== undefined) shape = shapeFromPattern(parsePattern(options.pattern));
  if (options.shape !== undefined) {
    const explicit = parseShape(options.shape);
    if (options.pattern !== undefined && shape !== explicit) {
      throw new UsageError(`--pattern ${options.pattern} conflicts with --shape ${options.shape}.`, 'Use --shape only; --pattern is the older spelling.');
    }
    shape = explicit;
  }

  const tier = options.tier !== undefined ? parseTier(options.tier) : file?.tier;
  const region = options.region !== undefined ? parseRegion(options.region) : file?.region;

  if (
    (options.ci || options.json) && sizingApproach === 'traffic-based' && !options.infer && user.mau === undefined
  ) {
    throw new UsageError(
      '--mau is required when running in non-interactive --ci or --json mode with traffic-based sizing.',
      'Example: cloud-meter estimate . --ci --mau 50000   (or pass --workload <file>, or --infer to use documented defaults)'
    );
  }

  return { sizingApproach, sizingExplicit: options.sizing !== undefined, user, shape, tier, region };
}

/** Applies --framework/--orm/--database. Returns true if anything was overridden. */
function applyTopologyFlags(topology: TopologyResult, options: EstimateOptions): boolean {
  let overridden = false;
  if (options.framework) { topology.framework = parseFramework(options.framework); overridden = true; }
  if (options.orm) { topology.orm = parseOrm(options.orm); overridden = true; }
  if (options.database) { topology.database = parseDatabase(options.database); overridden = true; }
  return overridden;
}

export async function runScaleInterview(targetPath: string, options: EstimateOptions = {}): Promise<WorkloadModel> {
  return (await runWorkloadInterview(targetPath, options)).legacy;
}

export async function runWorkloadInterview(targetPath: string, options: EstimateOptions = {}): Promise<InterviewResult> {
  const prepared = await prepare(options);
  const interactive = !options.ci && !options.json && !options.workloadFile;

  const spinner = ora({ text: chalk.cyan('Analyzing architecture...'), spinner: 'dots12', color: 'blue' }).start();
  const scan = await scanProject(targetPath);
  spinner.succeed(chalk.green('Architecture analysis complete.'));

  let topology: TopologyResult = toLegacyTopology(scan.architecture, scan.confidence);
  let isTopologyOverridden = applyTopologyFlags(topology, options);

  if (interactive) {
    console.log(renderScan(scan, false));
    const isCorrect = await confirm({ message: 'Does this architecture look correct?', default: true });
    if (!isCorrect) {
      isTopologyOverridden = true;
      topology = await promptTopologyOverrides(topology);
    }
  }

  // --- Sizing approach
  let sizingApproach = prepared.sizingApproach;
  if (interactive && options.detailed && !prepared.sizingExplicit) {
    console.log('\n--- Sizing Approach ---');
    sizingApproach = await select({
      message: 'How would you like to size your infrastructure?',
      choices: [
        { value: 'traffic-based', name: 'Traffic-based (calculate resources from your workload)' },
        { value: 'resource-based', name: 'Resource-based (I will choose instance sizes directly)' },
      ],
    }) as WorkloadModel['sizingApproach'];
  }

  let explicitResources: ExplicitResourceSpec[] | undefined;
  if (sizingApproach === 'resource-based') {
    explicitResources = interactive && !options.computeSku && !options.dbSku
      ? await promptExplicitResources(topology)
      : buildExplicitResourcesFromFlags(topology, options);
  }

  // --- Workload
  const user: PartialInputs = { ...prepared.user };
  const inferred: PartialInputs = {};
  let shape = prepared.shape;
  let tier = prepared.tier;
  let region = prepared.region;

  const databaseKnown = topology.database !== 'unknown' && topology.database !== 'sqlite';
  const hint = { ...applicabilityOf(scan.architecture, 'steady'), businessHours: false };
  if (databaseKnown) hint.database = true;

  if (interactive && !options.infer) {
    console.log('\n--- Workload ---');

    if (sizingApproach === 'traffic-based' && user.mau === undefined && process.env.GEMINI_API_KEY) {
      const suggestion = await offerAiSuggestion(topology);
      if (suggestion) {
        inferred.mau = suggestion.mau;
        shape ??= suggestion.shape;
      }
    }

    const mode: Mode = options.detailed ? 'detailed' : 'quick';
    const questions = sizingApproach === 'resource-based'
      ? selectQuestions('quick', hint).filter((q) => q.field === 'region')
      : selectQuestions(mode, hint);

    for (const question of questions) {
      const alreadyKnown =
        (question.field === 'shape' && shape !== undefined) ||
        (question.field === 'tier' && tier !== undefined) ||
        (question.field === 'region' && region !== undefined) ||
        (question.kind === 'number' && (user[question.field as keyof PartialInputs] !== undefined || inferred[question.field as keyof PartialInputs] !== undefined));
      if (alreadyKnown) continue;

      const answer = parseAnswer(question, await ask(question));
      if (answer.kind === 'value') user[answer.field] = answer.quantity;
      else if (answer.kind === 'shape') shape = answer.value;
      else if (answer.kind === 'tier') tier = answer.value;
      else if (answer.kind === 'region') region = answer.value;
    }
  }

  const resolved = resolveWorkload({
    shape: shape ?? 'business-hours',
    tier: tier ?? 'production',
    region: region ?? 'us-east-1',
    user,
    inferred,
    architecture: scan.architecture,
    applicability: databaseKnown ? { database: true } : undefined,
    allowExtreme: options.allowExtreme,
  });

  const legacy: WorkloadModel = {
    topology,
    isTopologyOverridden,
    sizingApproach,
    monthlyActiveUsers: sizingApproach === 'traffic-based' ? Math.round(resolved.model.inputs.mau!.expected) : 0,
    trafficPattern: resolved.model.trafficShape === 'spiky' ? 'spikey' : 'steady',
    deploymentRegion: resolved.model.region,
    cloudProvider: 'aws',
    explicitResources,
  };

  return { legacy, resolved, scan };
}

/** Asks one question. Blank means "use the default"; choices include an explicit "I don't know" entry. */
async function ask(question: Question): Promise<string> {
  if (question.kind === 'choice') {
    const chosen = await select({
      message: question.message,
      choices: [...question.choices!, { value: '', name: "I don't know (use the default)" }],
    });
    return String(chosen);
  }

  return input({
    message: `${question.message} ${chalk.gray('(Enter = default)')}`,
    validate: (raw: string) => {
      try {
        parseAnswer(question, raw);
        return true;
      } catch (error) {
        return (error as Error).message;
      }
    },
  });
}

/**
 * Optional AI suggestion. Off by default and disclosed: the description and the detected stack are sent to
 * Google Gemini. The suggestion is advisory (source "inferred"); the user must accept it.
 */
async function offerAiSuggestion(topology: TopologyResult): Promise<{ mau: Quantity; shape: TrafficShape } | undefined> {
  const use = await confirm({
    message: 'Use AI to suggest your user count and traffic shape? (sends your description and detected stack to Google Gemini)',
    default: false,
  });
  if (!use) return undefined;

  const description = await input({ message: 'Describe your application, target audience, and expected usage:' });
  const spinner = ora({ text: chalk.cyan('AI is analyzing your workload...'), spinner: 'dots12', color: 'blue' }).start();
  const result = await getAIWorkloadEstimate(topology, description);
  spinner.stop();

  if (!result) {
    console.log(chalk.yellow('AI analysis failed or timed out. Continuing with your own answers.'));
    return undefined;
  }

  const mau = Math.max(1, Math.round(result.estimatedMAU));
  const accept = await confirm({
    message: `AI suggests ${formatHumanNumber(mau)} monthly users (${result.trafficPattern}). This is a guess, not a measurement. Use it?`,
    default: false,
  });
  if (!accept) return undefined;

  return { mau: exact(mau, UNITS.mau, 'inferred'), shape: shapeFromPattern(result.trafficPattern) };
}

async function promptTopologyOverrides(topology: TopologyResult): Promise<TopologyResult> {
  const framework = await select({
    message: 'Select your actual framework:',
    choices: [
      { value: 'express', name: 'Express.js' },
      { value: 'nextjs', name: 'Next.js' },
      { value: 'nestjs', name: 'NestJS' },
      { value: 'fastify', name: 'Fastify' },
      { value: 'koa', name: 'Koa' },
      { value: 'hono', name: 'Hono' },
      { value: 'unknown', name: 'Other / Unknown' },
    ],
  }) as TopologyResult['framework'];

  const orm = await select({
    message: 'Select your actual ORM:',
    choices: [
      { value: 'prisma', name: 'Prisma' },
      { value: 'drizzle', name: 'Drizzle' },
      { value: 'kysely', name: 'Kysely' },
      { value: 'typeorm', name: 'TypeORM' },
      { value: 'sequelize', name: 'Sequelize' },
      { value: 'mongoose', name: 'Mongoose' },
      { value: 'none', name: 'None / Raw SQL' },
    ],
  }) as TopologyResult['orm'];

  const database = await select({
    message: 'Select your actual Database Engine:',
    choices: [
      { value: 'postgres', name: 'PostgreSQL' },
      { value: 'mysql', name: 'MySQL / MariaDB' },
      { value: 'mongodb', name: 'MongoDB' },
      { value: 'sqlite', name: 'SQLite' },
      { value: 'unknown', name: 'Other / Unknown' },
    ],
  }) as TopologyResult['database'];

  return {
    ...topology,
    framework,
    orm,
    database,
    hasServerRuntime: framework !== 'unknown' ? true : topology.hasServerRuntime,
  };
}

async function promptExplicitResources(topology: TopologyResult): Promise<ExplicitResourceSpec[]> {
  const resources: ExplicitResourceSpec[] = [];

  if (topology.hasServerRuntime || topology.framework !== 'unknown') {
    const computeSku = await select({
      message: 'Select compute tier:',
      choices: COMPUTE_SKU_OPTIONS,
    });
    resources.push({ type: 'compute', sku: computeSku });
  }

  if (topology.database !== 'unknown') {
    const dbChoices = topology.database === 'mongodb'
      ? DATABASE_SKU_OPTIONS.filter((option) => option.value.startsWith('docdb'))
      : DATABASE_SKU_OPTIONS.filter((option) => option.value.startsWith('rds'));

    const dbSku = await select({
      message: 'Select database tier:',
      choices: dbChoices.length > 0 ? dbChoices : DATABASE_SKU_OPTIONS,
    });
    resources.push({ type: 'database', sku: dbSku });
  }

  if (resources.length === 0) {
    console.log(chalk.yellow('⚠ No compute or database components detected. Defaulting to a minimal Fargate profile.'));
    resources.push({ type: 'compute', sku: 'fargate-micro' });
  }

  return resources;
}

function buildExplicitResourcesFromFlags(
  topology: TopologyResult,
  options: EstimateOptions
): ExplicitResourceSpec[] {
  const resources: ExplicitResourceSpec[] = [];

  if (options.computeSku) {
    resources.push({ type: 'compute', sku: parseSku('--compute-sku', options.computeSku, 'compute') });
  } else if (topology.hasServerRuntime || topology.framework !== 'unknown') {
    resources.push({ type: 'compute', sku: 'fargate-micro' });
  }

  if (options.dbSku) {
    resources.push({ type: 'database', sku: parseSku('--db-sku', options.dbSku, 'database') });
  } else if (topology.database !== 'unknown') {
    resources.push({
      type: 'database',
      sku: topology.database === 'mongodb' ? 'docdb-t4g-medium' : 'rds-t4g-micro',
    });
  }

  return resources;
}
