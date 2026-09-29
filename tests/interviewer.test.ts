import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { runScaleInterview, runWorkloadInterview } from '../src/core/interviewer.js';
import { UsageError } from '../src/errors.js';
import * as prompts from '@inquirer/prompts';
import * as advisor from '../src/ai/advisor.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { writeProject, expressPrismaPostgres, expressOnly } from './helpers/project.js';

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
  select: vi.fn(),
  input: vi.fn(),
}));

vi.mock('../src/ai/advisor.js', () => ({
  getAIWorkloadEstimate: vi.fn(),
}));

const select = vi.mocked(prompts.select);
const input = vi.mocked(prompts.input);
const confirm = vi.mocked(prompts.confirm);

let dir: string;
let logSpy: ReturnType<typeof vi.spyOn>;
const originalKey = process.env.GEMINI_API_KEY;

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-interview-'));
  await writeProject(dir, expressPrismaPostgres());
  logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  delete process.env.GEMINI_API_KEY;
  vi.clearAllMocks();
});

afterEach(async () => {
  logSpy.mockRestore();
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY; else process.env.GEMINI_API_KEY = originalKey;
  await fs.rm(dir, { recursive: true, force: true });
});

/** Mocks the five Quick-mode questions in the order they are asked. */
function answerQuick(answers: { mau?: string; rpu?: string; shape?: string; tier?: string; region?: string } = {}) {
  confirm.mockResolvedValueOnce(true); // "Does this architecture look correct?"
  input.mockResolvedValueOnce(answers.mau ?? '').mockResolvedValueOnce(answers.rpu ?? '').mockResolvedValueOnce(answers.region ?? '');
  select.mockResolvedValueOnce(answers.shape ?? '').mockResolvedValueOnce(answers.tier ?? '');
}

describe('Quick mode (default)', () => {
  it('asks exactly the five questions that move cost most, plus the architecture confirmation', async () => {
    answerQuick({ mau: '50k', rpu: '40', shape: 'spiky', tier: 'high-availability', region: 'eu-central-1' });

    const { legacy, resolved } = await runWorkloadInterview(dir);

    expect(confirm).toHaveBeenCalledTimes(1);
    expect(input).toHaveBeenCalledTimes(3); // users, requests/user, region
    expect(select).toHaveBeenCalledTimes(2); // traffic shape, availability tier

    expect(resolved.model).toMatchObject({ region: 'eu-central-1', tier: 'high-availability', trafficShape: 'spiky' });
    expect(resolved.model.inputs.mau).toMatchObject({ expected: 50_000, source: 'user' });
    expect(resolved.model.inputs.requestsPerUserPerDay).toMatchObject({ expected: 40, source: 'user' });
    expect(resolved.assumptions.map((a) => a.subject)).not.toEqual(expect.arrayContaining(['mau', 'requestsPerUserPerDay']));

    expect(legacy).toMatchObject({
      sizingApproach: 'traffic-based', monthlyActiveUsers: 50_000, trafficPattern: 'spikey', deploymentRegion: 'eu-central-1', cloudProvider: 'aws',
    });
    expect(legacy.topology).toMatchObject({ framework: 'express', orm: 'prisma', database: 'postgres' });
  });

  it('no longer asks for a cloud provider (AWS is the only one) or a sizing approach', async () => {
    answerQuick({ mau: '1000' });
    await runWorkloadInterview(dir);
    const messages = [...select.mock.calls, ...input.mock.calls].map((c) => String((c[0] as { message: string }).message));
    expect(messages.join(' | ')).not.toMatch(/provider|sizing/i);
  });

  it('blank answers mean "use the documented default" and are recorded as assumptions', async () => {
    answerQuick();
    const { legacy, resolved } = await runWorkloadInterview(dir);

    expect(resolved.model.inputs.mau).toMatchObject({ expected: 10_000, source: 'default' });
    expect(resolved.assumptions.map((a) => a.subject)).toEqual(expect.arrayContaining(['mau', 'requestsPerUserPerDay']));
    expect(resolved.model).toMatchObject({ region: 'us-east-1', tier: 'production', trafficShape: 'business-hours' });
    expect(legacy.monthlyActiveUsers).toBe(10_000);
    expect(resolved.confidence.score).toBeLessThan(0.3);
  });

  it('skips questions already answered by flags, and asks only the rest', async () => {
    confirm.mockResolvedValueOnce(true);
    input.mockResolvedValueOnce('us-west-2'); // region only
    select.mockResolvedValueOnce('production'); // tier only

    const { resolved } = await runWorkloadInterview(dir, { mau: '50k', requestsPerUser: 20, shape: 'steady' });

    expect(input).toHaveBeenCalledTimes(1);
    expect(select).toHaveBeenCalledTimes(1);
    expect(resolved.model.inputs.mau).toMatchObject({ expected: 50_000, source: 'user' });
    expect(resolved.model.inputs.requestsPerUserPerDay).toMatchObject({ expected: 20, source: 'user' });
    expect(resolved.model.trafficShape).toBe('steady');
  });

  it('--infer asks nothing except the architecture confirmation', async () => {
    confirm.mockResolvedValueOnce(true);
    const { resolved } = await runWorkloadInterview(dir, { infer: true });
    expect(input).not.toHaveBeenCalled();
    expect(select).not.toHaveBeenCalled();
    expect(resolved.assumptions.length).toBeGreaterThan(5);
    expect(resolved.confidence.score).toBeLessThan(0.3);
  });

  it('validates each answer as it is typed', async () => {
    answerQuick({ mau: '50k' });
    await runWorkloadInterview(dir);

    const mauPrompt = input.mock.calls[0][0] as { message: string; validate: (v: string) => true | string };
    expect(mauPrompt.message).toMatch(/Monthly active users/);
    expect(mauPrompt.validate('50k')).toBe(true);
    expect(mauPrompt.validate('')).toBe(true); // blank = default
    for (const bad of ['abc', '-5', '0', '1e6', '12 users']) expect(typeof mauPrompt.validate(bad)).toBe('string');

    const regionPrompt = input.mock.calls[2][0] as { validate: (v: string) => true | string };
    expect(regionPrompt.validate('eu-west-1')).toBe(true);
    expect(typeof regionPrompt.validate('mars-1')).toBe('string');
  });

  it('rejects impossible answers with a clear error instead of producing a nonsense estimate', async () => {
    answerQuick({ mau: '1000', rpu: '9000' });
    const error = await runWorkloadInterview(dir).then(() => null, (e) => e);
    expect(error).toBeInstanceOf(UsageError);
    expect(error.message).toMatch(/implausibly high/);
  });

  it('a corrected topology (user says there is a database) makes database assumptions apply', async () => {
    await fs.rm(dir, { recursive: true, force: true });
    await fs.mkdir(dir, { recursive: true });
    await writeProject(dir, expressOnly());

    confirm.mockResolvedValueOnce(false); // architecture is wrong
    select
      .mockResolvedValueOnce('express').mockResolvedValueOnce('prisma').mockResolvedValueOnce('mysql') // corrections
      .mockResolvedValueOnce('').mockResolvedValueOnce(''); // shape, tier
    input.mockResolvedValueOnce('').mockResolvedValueOnce('').mockResolvedValueOnce('');

    const { legacy, resolved } = await runWorkloadInterview(dir);
    expect(legacy.isTopologyOverridden).toBe(true);
    expect(legacy.topology.database).toBe('mysql');
    expect(resolved.assumptions.map((a) => a.subject)).toEqual(expect.arrayContaining(['dbSizeGB', 'queriesPerRequest']));
  });
});

describe('Detailed mode', () => {
  it('starts with the sizing approach and asks the extra questions relevant to the detected components', async () => {
    confirm.mockResolvedValueOnce(true);
    select.mockResolvedValueOnce('traffic-based').mockResolvedValueOnce('steady').mockResolvedValueOnce('production');
    input
      .mockResolvedValueOnce('100k').mockResolvedValueOnce('25') // users, requests/user
      .mockResolvedValueOnce('us-east-1') // region
      .mockResolvedValueOnce('20') // response KB
      .mockResolvedValueOnce('60') // CDN %
      .mockResolvedValueOnce('4') // queries/request
      .mockResolvedValueOnce('50') // db size
      .mockResolvedValueOnce('5'); // db growth

    const { resolved } = await runWorkloadInterview(dir, { detailed: true });

    expect(select.mock.calls[0][0]).toMatchObject({ message: expect.stringMatching(/size your infrastructure/) });
    expect(input).toHaveBeenCalledTimes(8);
    const inputs = resolved.model.inputs;
    expect(inputs.avgResponseKB).toMatchObject({ expected: 20, source: 'user' });
    expect(inputs.cdnOffloadShare!.expected).toBeCloseTo(0.6, 9);
    expect(inputs.queriesPerRequest).toMatchObject({ expected: 4, source: 'user' });
    expect(inputs.dbSizeGB).toMatchObject({ expected: 50, source: 'user' });
    expect(inputs.dbGrowthGBPerMonth).toMatchObject({ expected: 5, source: 'user' });
    expect(resolved.confidence.score).toBeGreaterThan(0.5);
  });

  it('resource-based sizing skips all traffic questions and only asks for the tiers and region', async () => {
    confirm.mockResolvedValueOnce(true);
    select.mockResolvedValueOnce('resource-based').mockResolvedValueOnce('fargate-small').mockResolvedValueOnce('rds-t4g-medium');
    input.mockResolvedValueOnce('eu-central-1');

    const { legacy } = await runWorkloadInterview(dir, { detailed: true });

    expect(legacy).toMatchObject({ sizingApproach: 'resource-based', monthlyActiveUsers: 0, deploymentRegion: 'eu-central-1' });
    expect(legacy.explicitResources).toEqual([{ type: 'compute', sku: 'fargate-small' }, { type: 'database', sku: 'rds-t4g-medium' }]);
    expect(input).toHaveBeenCalledTimes(1);
  });

  it('--sizing resource-based on the command line does not ask for the approach', async () => {
    confirm.mockResolvedValueOnce(true);
    select.mockResolvedValueOnce('fargate-micro').mockResolvedValueOnce('rds-t4g-micro');
    input.mockResolvedValueOnce('');
    const { legacy } = await runWorkloadInterview(dir, { sizing: 'resource-based' });
    expect(legacy.sizingApproach).toBe('resource-based');
    expect(select.mock.calls.map((c) => String((c[0] as { message: string }).message)).join()).not.toMatch(/size your infrastructure/);
  });
});

describe('AI suggestion (optional, disclosed, advisory)', () => {
  it('is never offered without an API key', async () => {
    answerQuick({ mau: '1000' });
    await runWorkloadInterview(dir);
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(advisor.getAIWorkloadEstimate).not.toHaveBeenCalled();
  });

  it('discloses what is sent, is off by default, and marks accepted values as inferred (not user-provided)', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    vi.mocked(advisor.getAIWorkloadEstimate).mockResolvedValueOnce({ estimatedMAU: 120_000, trafficPattern: 'spikey' });

    confirm.mockResolvedValueOnce(true) // architecture ok
      .mockResolvedValueOnce(true) // use AI
      .mockResolvedValueOnce(true); // accept the suggestion
    input.mockResolvedValueOnce('A ticketing app for concerts') // description
      .mockResolvedValueOnce('30') // requests per user
      .mockResolvedValueOnce(''); // region
    select.mockResolvedValueOnce('production'); // tier (users and shape came from the AI)

    const { resolved } = await runWorkloadInterview(dir);

    const offer = confirm.mock.calls[1][0] as { message: string; default: boolean };
    expect(offer.message).toMatch(/sends your description and detected stack to Google Gemini/);
    expect(offer.default).toBe(false);
    const accept = confirm.mock.calls[2][0] as { message: string; default: boolean };
    expect(accept.message).toMatch(/guess, not a measurement/);
    expect(accept.default).toBe(false);

    expect(resolved.model.inputs.mau).toMatchObject({ expected: 120_000, source: 'inferred' });
    expect(resolved.model.trafficShape).toBe('spiky');
  });

  it('declining the AI offer leaves everything to the user', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    confirm.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    input.mockResolvedValueOnce('5000').mockResolvedValueOnce('').mockResolvedValueOnce('');
    select.mockResolvedValueOnce('').mockResolvedValueOnce('');
    const { resolved } = await runWorkloadInterview(dir);
    expect(advisor.getAIWorkloadEstimate).not.toHaveBeenCalled();
    expect(resolved.model.inputs.mau).toMatchObject({ expected: 5000, source: 'user' });
  });

  it('a failed AI call falls back to the questions without blocking', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    vi.mocked(advisor.getAIWorkloadEstimate).mockResolvedValueOnce(null);
    confirm.mockResolvedValueOnce(true).mockResolvedValueOnce(true);
    input.mockResolvedValueOnce('describe').mockResolvedValueOnce('7000').mockResolvedValueOnce('').mockResolvedValueOnce('');
    select.mockResolvedValueOnce('').mockResolvedValueOnce('');
    const { resolved } = await runWorkloadInterview(dir);
    expect(resolved.model.inputs.mau).toMatchObject({ expected: 7000, source: 'user' });
  });

  it('is not offered when the user count was already given', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    confirm.mockResolvedValueOnce(true);
    input.mockResolvedValueOnce('').mockResolvedValueOnce('');
    select.mockResolvedValueOnce('').mockResolvedValueOnce('').mockResolvedValueOnce('');
    await runWorkloadInterview(dir, { mau: 1000 });
    expect(confirm).toHaveBeenCalledTimes(1);
  });
});

describe('non-interactive flags and workload file', () => {
  const ci = (o = {}) => runWorkloadInterview(dir, { ci: true, ...o });

  it('never prompts', async () => {
    await ci({ mau: 1000 });
    expect(confirm).not.toHaveBeenCalled();
    expect(input).not.toHaveBeenCalled();
    expect(select).not.toHaveBeenCalled();
  });

  it('requires the user count unless a workload file, --infer or resource-based sizing is used', async () => {
    expect((await ci().then(() => null, (e) => e)).message).toMatch(/--mau is required/);
    await expect(ci({ infer: true })).resolves.toBeDefined();
    await expect(ci({ sizing: 'resource-based' })).resolves.toBeDefined();
  });

  it('maps every flag onto the workload model', async () => {
    const { resolved, legacy } = await ci({ mau: '2m', requestsPerUser: '12.5', shape: 'business-hours', tier: 'mission-critical', region: 'ap-south-1' });
    expect(resolved.model).toMatchObject({ region: 'ap-south-1', tier: 'mission-critical', trafficShape: 'business-hours' });
    expect(resolved.model.inputs.mau!.expected).toBe(2_000_000);
    expect(resolved.model.inputs.requestsPerUserPerDay!.expected).toBe(12.5);
    expect(legacy.trafficPattern).toBe('steady'); // business hours has no legacy equivalent
  });

  it('keeps the older --pattern spelling working and rejects a conflict with --shape', async () => {
    expect((await ci({ mau: 10, pattern: 'spikey' })).resolved.model.trafficShape).toBe('spiky');
    expect((await ci({ mau: 10, pattern: 'spikey', shape: 'spiky' })).resolved.model.trafficShape).toBe('spiky');
    const conflict = await ci({ mau: 10, pattern: 'steady', shape: 'spiky' }).then(() => null, (e) => e);
    expect(conflict).toBeInstanceOf(UsageError);
    expect(conflict.message).toMatch(/conflicts with --shape/);
  });

  describe('--workload file', () => {
    const writeFile = async (content: object | string) => {
      const file = path.join(dir, 'workload.expert.json');
      await fs.writeFile(file, typeof content === 'string' ? content : JSON.stringify(content));
      return file;
    };

    it('supplies inputs (including ranges), region, tier and shape', async () => {
      const workloadFile = await writeFile({
        region: 'eu-west-1', tier: 'high-availability', shape: 'spiky',
        inputs: { mau: 700_000, requestsPerUserPerDay: { low: 20, expected: 50, high: 80 } },
      });
      const { resolved } = await ci({ workloadFile });
      expect(resolved.model).toMatchObject({ region: 'eu-west-1', tier: 'high-availability', trafficShape: 'spiky' });
      expect(resolved.model.inputs.requestsPerUserPerDay).toMatchObject({ low: 20, expected: 50, high: 80, source: 'user' });
      expect(resolved.model.derived.peakRps.low).toBeLessThan(resolved.model.derived.peakRps.high);
    });

    it('satisfies the "--mau is required" rule, and command-line flags override the file', async () => {
      const workloadFile = await writeFile({ region: 'eu-west-1', inputs: { mau: 1000, requestsPerUserPerDay: 10 } });
      const { resolved } = await ci({ workloadFile, mau: 5000, region: 'us-east-2' });
      expect(resolved.model.inputs.mau!.expected).toBe(5000);
      expect(resolved.model.inputs.requestsPerUserPerDay!.expected).toBe(10);
      expect(resolved.model.region).toBe('us-east-2');
    });

    it('reports a bad file before scanning anything', async () => {
      const error = await ci({ workloadFile: await writeFile('{oops') }).then(() => null, (e) => e);
      expect(error).toBeInstanceOf(UsageError);
      expect(error.message).toMatch(/not valid JSON/);
    });
  });
});

describe('runScaleInterview (compatibility wrapper)', () => {
  it('returns only the legacy workload model', async () => {
    const legacy = await runScaleInterview(dir, { ci: true, mau: 50_000, pattern: 'spikey', region: 'eu-west-1' });
    expect(legacy).toMatchObject({ monthlyActiveUsers: 50_000, trafficPattern: 'spikey', deploymentRegion: 'eu-west-1', sizingApproach: 'traffic-based' });
  });
});
