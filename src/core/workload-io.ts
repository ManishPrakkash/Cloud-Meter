import fs from 'node:fs/promises';
import path from 'node:path';
import { UsageError } from '../errors.js';
import { getWorkloadPath } from './paths.js';
import {
  DATABASES, FRAMEWORKS, ORMS, PATTERNS, SIZING_APPROACHES, KNOWN_REGIONS, knownSkus,
} from './validate.js';
import type { WorkloadModel } from '../types.js';

function fail(file: string, problem: string): never {
  throw new UsageError(
    `Invalid workload file (${file}): ${problem}`,
    'Delete it and re-run `cloud-meter estimate` to regenerate it.'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Validates untrusted JSON read from disk and returns a typed WorkloadModel. */
export function parseWorkload(data: unknown, file = 'workload.json'): WorkloadModel {
  if (!isRecord(data)) fail(file, 'expected a JSON object.');

  const topology = data.topology;
  if (!isRecord(topology)) fail(file, '"topology" is missing.');
  if (!FRAMEWORKS.includes(topology.framework as never)) fail(file, `unknown framework "${String(topology.framework)}".`);
  if (!ORMS.includes(topology.orm as never)) fail(file, `unknown orm "${String(topology.orm)}".`);
  if (!DATABASES.includes(topology.database as never)) fail(file, `unknown database "${String(topology.database)}".`);
  if (typeof topology.hasServerRuntime !== 'boolean') fail(file, '"topology.hasServerRuntime" must be a boolean.');

  if (!SIZING_APPROACHES.includes(data.sizingApproach as never)) fail(file, `unknown sizingApproach "${String(data.sizingApproach)}".`);
  if (typeof data.monthlyActiveUsers !== 'number' || !Number.isFinite(data.monthlyActiveUsers) || data.monthlyActiveUsers < 0) {
    fail(file, '"monthlyActiveUsers" must be a non-negative number.');
  }
  if (!PATTERNS.includes(data.trafficPattern as never)) fail(file, `unknown trafficPattern "${String(data.trafficPattern)}".`);
  if (typeof data.deploymentRegion !== 'string' || !KNOWN_REGIONS.has(data.deploymentRegion)) {
    fail(file, `unknown deploymentRegion "${String(data.deploymentRegion)}".`);
  }

  let explicitResources: WorkloadModel['explicitResources'];
  if (data.explicitResources !== undefined) {
    if (!Array.isArray(data.explicitResources)) fail(file, '"explicitResources" must be an array.');
    explicitResources = data.explicitResources.map((item, index) => {
      if (!isRecord(item) || (item.type !== 'compute' && item.type !== 'database') || typeof item.sku !== 'string') {
        fail(file, `explicitResources[${index}] is malformed.`);
      }
      if (!knownSkus(item.type).includes(item.sku)) fail(file, `explicitResources[${index}] has unknown sku "${item.sku}".`);
      return { type: item.type, sku: item.sku };
    });
  }

  return {
    topology: {
      framework: topology.framework as WorkloadModel['topology']['framework'],
      orm: topology.orm as WorkloadModel['topology']['orm'],
      database: topology.database as WorkloadModel['topology']['database'],
      confidenceScore: typeof topology.confidenceScore === 'number' ? topology.confidenceScore : 0,
      hasServerRuntime: topology.hasServerRuntime,
    },
    isTopologyOverridden: data.isTopologyOverridden === true,
    sizingApproach: data.sizingApproach as WorkloadModel['sizingApproach'],
    monthlyActiveUsers: data.monthlyActiveUsers,
    trafficPattern: data.trafficPattern as WorkloadModel['trafficPattern'],
    deploymentRegion: data.deploymentRegion,
    cloudProvider: 'aws',
    explicitResources,
  };
}

export async function readWorkload(projectDir: string): Promise<WorkloadModel> {
  const file = getWorkloadPath(projectDir);
  let raw: string;
  try {
    raw = await fs.readFile(file, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new UsageError(
        'No workload profile found for this project.',
        `Run \`cloud-meter estimate ${projectDir}\` first (expected ${file}).`
      );
    }
    throw error;
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch (error) {
    fail(file, `not valid JSON (${(error as Error).message}).`);
  }
  return parseWorkload(json, file);
}

export async function writeWorkload(projectDir: string, workload: WorkloadModel): Promise<string> {
  const file = getWorkloadPath(projectDir);
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(workload, null, 2));
  await fs.rename(tmp, file);
  return file;
}
