import { confirm, select, input } from '../ui/prompts.js';
import chalk from 'chalk';
import ora from 'ora';
import { getAIWorkloadEstimate } from '../ai/advisor.js';
import { detectTopology } from '../detectors/topology-detector.js';
import { UsageError } from '../errors.js';
import {
  KNOWN_REGIONS, parseDatabase, parseFramework, parseMau, parseOrm, parsePattern,
  parseProvider, parseRegion, parseSizing, parseSku,
} from './validate.js';
import type { ExplicitResourceSpec, TopologyResult, WorkloadModel } from '../types.js';

export interface EstimateOptions {
  ci?: boolean;
  mau?: number | string;
  pattern?: string;
  region?: string;
  json?: boolean;
  framework?: string;
  orm?: string;
  database?: string;
  provider?: string;
  sizing?: 'resource-based' | 'traffic-based';
  computeSku?: string;
  dbSku?: string;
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

interface ParsedCiOptions {
  sizingApproach: WorkloadModel['sizingApproach'];
  monthlyActiveUsers: number;
  trafficPattern: WorkloadModel['trafficPattern'];
  deploymentRegion: string;
  cloudProvider: WorkloadModel['cloudProvider'];
}

/** Validates every --ci flag. Pure and synchronous so it can run before the (slower) codebase scan. */
function parseCiOptions(options: EstimateOptions): ParsedCiOptions {
  const sizingApproach = parseSizing(options.sizing);

  if (sizingApproach === 'traffic-based') {
    if (options.computeSku || options.dbSku) {
      throw new UsageError(
        '--compute-sku / --db-sku can only be used with --sizing resource-based.',
        'Add --sizing resource-based, or remove the SKU flags.'
      );
    }
    if (options.mau === undefined) {
      throw new UsageError(
        '--mau is required when running in non-interactive --ci mode with traffic-based sizing.',
        'Example: cloud-meter estimate . --ci --mau 50000'
      );
    }
  } else {
    if (options.computeSku) parseSku('--compute-sku', options.computeSku, 'compute');
    if (options.dbSku) parseSku('--db-sku', options.dbSku, 'database');
  }

  if (options.framework) parseFramework(options.framework);
  if (options.orm) parseOrm(options.orm);
  if (options.database) parseDatabase(options.database);

  return {
    sizingApproach,
    monthlyActiveUsers: sizingApproach === 'traffic-based' ? parseMau(options.mau) : 0,
    trafficPattern: parsePattern(options.pattern),
    deploymentRegion: parseRegion(options.region),
    cloudProvider: parseProvider(options.provider),
  };
}

export async function runScaleInterview(targetPath: string, options: EstimateOptions = {}): Promise<WorkloadModel> {
  const ci = options.ci ? parseCiOptions(options) : undefined;

  const spinner = ora({ text: chalk.cyan('Analyzing architecture...'), spinner: 'dots12', color: 'blue' }).start();
  let topology: TopologyResult = await detectTopology(targetPath);
  spinner.succeed(chalk.green('Architecture analysis complete.'));

  let isTopologyOverridden = false;

  if (ci) {
    if (options.framework) {
      topology.framework = parseFramework(options.framework);
      isTopologyOverridden = true;
    }
    if (options.orm) {
      topology.orm = parseOrm(options.orm);
      isTopologyOverridden = true;
    }
    if (options.database) {
      topology.database = parseDatabase(options.database);
      isTopologyOverridden = true;
    }

    const explicitResources = ci.sizingApproach === 'resource-based'
      ? buildExplicitResourcesFromFlags(topology, options)
      : undefined;

    return {
      topology,
      isTopologyOverridden,
      sizingApproach: ci.sizingApproach,
      monthlyActiveUsers: ci.monthlyActiveUsers,
      trafficPattern: ci.trafficPattern,
      deploymentRegion: ci.deploymentRegion,
      cloudProvider: ci.cloudProvider,
      explicitResources,
    };
  }

  console.log('\n--- Architecture Profile (from analysis) ---');
  console.log(`Framework:       ${topology.framework}`);
  console.log(`ORM:             ${topology.orm}`);
  console.log(`Database:        ${topology.database}`);
  console.log(`Server Runtime:  ${topology.hasServerRuntime ? 'Yes' : 'No'}`);
  console.log(`Confidence:      ${topology.confidenceScore}/100`);
  console.log(chalk.gray(`Source:          ${targetPath}\n`));

  const isCorrect = await confirm({
    message: 'Does this architecture look correct?',
    default: true,
  });

  if (!isCorrect) {
    isTopologyOverridden = true;
    topology = await promptTopologyOverrides(topology);
  }

  console.log('\n--- Sizing Approach ---');

  const sizingApproach = await select({
    message: 'How would you like to size your infrastructure?',
    choices: [
      { value: 'traffic-based', name: 'Traffic-based (calculate resources from MAU & traffic pattern)' },
      { value: 'resource-based', name: 'Resource-based (I will choose instance sizes directly)' },
    ],
  }) as 'resource-based' | 'traffic-based';

  let monthlyActiveUsers = 0;
  let trafficPattern: 'steady' | 'spikey' = 'steady';
  let explicitResources: ExplicitResourceSpec[] | undefined;

  if (sizingApproach === 'resource-based') {
    explicitResources = await promptExplicitResources(topology);
    monthlyActiveUsers = 0;
    trafficPattern = 'steady';
  } else {
    const trafficInputs = await collectTrafficInputs(topology);
    monthlyActiveUsers = trafficInputs.monthlyActiveUsers;
    trafficPattern = trafficInputs.trafficPattern;
  }

  const deploymentRegion = (await input({
    message: 'Primary Deployment Region (e.g. us-east-1)?',
    default: 'us-east-1',
    validate: (val) => KNOWN_REGIONS.has(val.trim().toLowerCase()) || 'Enter a valid AWS region id, e.g. us-east-1 or eu-central-1',
  })).trim().toLowerCase();

  const rawProvider = await select({
    message: 'Which Cloud Provider would you like to target?',
    choices: [
      { value: 'aws', name: 'AWS (Ready)' },
      { value: 'gcp', name: 'GCP (Coming Soon)' },
      { value: 'azure', name: 'Azure (Coming Soon)' },
    ],
  });

  if (rawProvider === 'gcp' || rawProvider === 'azure') {
    console.log(chalk.yellow(`\n⚠ ${rawProvider.toUpperCase()} cost estimation is currently in development. Falling back to AWS for this estimate.\n`));
  }

  return {
    topology,
    isTopologyOverridden,
    sizingApproach,
    monthlyActiveUsers,
    trafficPattern,
    deploymentRegion,
    cloudProvider: 'aws',
    explicitResources,
  };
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

async function collectTrafficInputs(topology: TopologyResult): Promise<{
  monthlyActiveUsers: number;
  trafficPattern: 'steady' | 'spikey';
}> {
  console.log('\n--- Scale & Workload Profile ---');

  let monthlyActiveUsers: number | undefined;
  let trafficPattern: 'steady' | 'spikey' | undefined;

  const estimateMethod = await select({
    message: 'Do you know your expected traffic scale, or would you like AI to help estimate it?',
    choices: [
      { value: 'manual', name: 'I will provide my own estimates (Manual)' },
      { value: 'ai', name: 'Help me estimate using AI' },
    ],
  });

  if (estimateMethod === 'ai') {
    if (!process.env.GEMINI_API_KEY) {
      console.log(chalk.yellow('⚠ GEMINI_API_KEY not found in environment. Falling back to manual estimation.'));
    } else {
      const description = await input({
        message: 'Describe your application, target audience, and expected usage:',
      });

      const spinner = ora({
        text: chalk.cyan('AI is analyzing your workload...'),
        spinner: 'dots12',
        color: 'blue',
      }).start();
      const aiResult = await getAIWorkloadEstimate(topology, description);
      spinner.succeed(chalk.green('AI analysis complete!'));

      if (aiResult) {
        const accept = await confirm({
          message: `AI Estimate: ${aiResult.estimatedMAU.toLocaleString()} MAU (${aiResult.trafficPattern}). Accept this baseline?`,
          default: true,
        });

        if (accept) {
          monthlyActiveUsers = aiResult.estimatedMAU;
          trafficPattern = aiResult.trafficPattern;
        }
      } else {
        console.log(chalk.yellow('⚠ AI analysis failed or timed out. Falling back to manual estimation.'));
      }
    }
  }

  if (monthlyActiveUsers === undefined) {
    const rawMau = await input({
      message: 'Estimated Monthly Active Users (MAU)?',
      default: '10000',
      validate: (val) => {
        try {
          parseMau(val);
          return true;
        } catch (error) {
          return (error as Error).message;
        }
      },
    });
    monthlyActiveUsers = parseMau(rawMau);
  }

  if (trafficPattern === undefined) {
    trafficPattern = await select({
      message: 'How would you describe your traffic pattern?',
      choices: [
        { value: 'steady', name: 'Steady (Consistent predictable traffic)' },
        { value: 'spikey', name: 'Spikey (Sudden bursts, e.g. viral events or sales)' },
      ],
    }) as 'steady' | 'spikey';
  }

  return { monthlyActiveUsers, trafficPattern };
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
