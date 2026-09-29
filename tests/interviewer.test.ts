import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { runScaleInterview } from '../src/core/interviewer.js';
import * as prompts from '@inquirer/prompts';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { writeProject, expressPrismaPostgres } from './helpers/project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMP_DIR = path.join(__dirname, '.temp-interview');

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
  select: vi.fn(),
  input: vi.fn(),
}));

async function writeAnalysisFixture(dir: string) {
  await writeProject(dir, expressPrismaPostgres());
}

describe('Interviewer', () => {
  beforeEach(async () => {
    await fs.mkdir(TEMP_DIR, { recursive: true });
    vi.clearAllMocks();
  });

  afterEach(async () => {
    await fs.rm(TEMP_DIR, { recursive: true, force: true });
  });

  it('should read cached analysis and build a traffic-based workload when topology is confirmed', async () => {
    await writeAnalysisFixture(TEMP_DIR);

    vi.mocked(prompts.confirm).mockResolvedValueOnce(true);
    vi.mocked(prompts.select)
      .mockResolvedValueOnce('traffic-based')
      .mockResolvedValueOnce('manual')
      .mockResolvedValueOnce('spikey')
      .mockResolvedValueOnce('aws');
    vi.mocked(prompts.input)
      .mockResolvedValueOnce('50000')
      .mockResolvedValueOnce('us-west-2');

    const workload = await runScaleInterview(TEMP_DIR);

    expect(workload.topology.framework).toBe('express');
    expect(workload.isTopologyOverridden).toBe(false);
    expect(workload.sizingApproach).toBe('traffic-based');
    expect(workload.monthlyActiveUsers).toBe(50000);
    expect(workload.trafficPattern).toBe('spikey');
    expect(workload.deploymentRegion).toBe('us-west-2');
    expect(workload.cloudProvider).toBe('aws');
  });

  it('should allow topology overrides and resource-based sizing', async () => {
    await writeAnalysisFixture(TEMP_DIR);

    vi.mocked(prompts.confirm).mockResolvedValueOnce(false);
    vi.mocked(prompts.select)
      .mockResolvedValueOnce('nextjs')
      .mockResolvedValueOnce('drizzle')
      .mockResolvedValueOnce('mysql')
      .mockResolvedValueOnce('resource-based')
      .mockResolvedValueOnce('fargate-micro')
      .mockResolvedValueOnce('rds-t4g-micro')
      .mockResolvedValueOnce('gcp');
    vi.mocked(prompts.input).mockResolvedValueOnce('eu-central-1');

    const workload = await runScaleInterview(TEMP_DIR);

    expect(workload.isTopologyOverridden).toBe(true);
    expect(workload.topology.framework).toBe('nextjs');
    expect(workload.topology.orm).toBe('drizzle');
    expect(workload.topology.database).toBe('mysql');
    expect(workload.sizingApproach).toBe('resource-based');
    expect(workload.explicitResources).toEqual([
      { type: 'compute', sku: 'fargate-micro' },
      { type: 'database', sku: 'rds-t4g-micro' },
    ]);
    expect(workload.cloudProvider).toBe('aws');
  });
});
