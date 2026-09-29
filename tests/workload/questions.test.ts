import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { QUESTIONS, parseAnswer, selectQuestions } from '../../src/workload/questions.js';
import { loadWorkloadFile } from '../../src/workload/file.js';
import type { Applicability } from '../../src/workload/confidence.js';
import { UsageError } from '../../src/errors.js';

const none: Applicability = { database: false, uploads: false, worker: false, businessHours: false };
const everything: Applicability = { database: true, uploads: true, worker: true, businessHours: true };
const q = (id: string) => QUESTIONS.find((x) => x.id === id)!;

describe('question catalogue', () => {
  it('has unique ids', () => expect(new Set(QUESTIONS.map((x) => x.id)).size).toBe(QUESTIONS.length));

  it('every question justifies itself (why, what changes, which services, what if skipped)', () => {
    for (const question of QUESTIONS) {
      for (const field of ['message', 'why', 'changes', 'ifUnknown'] as const) {
        expect(question[field].length, `${question.id}.${field}`).toBeGreaterThan(10);
      }
      expect(question.services.length, question.id).toBeGreaterThan(0);
      expect(['high', 'medium', 'low']).toContain(question.confidenceImpact);
    }
  });

  it('choice questions define their choices', () => {
    for (const question of QUESTIONS.filter((x) => x.kind === 'choice')) expect(question.choices!.length).toBeGreaterThanOrEqual(2);
  });

  it('numeric questions that produce inputs are all real workload fields', () => {
    for (const question of QUESTIONS.filter((x) => x.kind === 'number')) expect(question.field).not.toMatch(/^(shape|tier|region)$/);
  });
});

describe('question selection', () => {
  it('Quick mode asks the five questions that move cost most, and never more, whatever the architecture', () => {
    for (const a of [none, everything, { ...none, database: true }, { ...none, worker: true }]) {
      const ids = selectQuestions('quick', a).map((x) => x.id);
      expect(ids).toEqual(['q_mau', 'q_rpu', 'q_shape', 'q_tier', 'q_region']);
    }
  });

  it('Detailed mode adds component questions only when the component exists', () => {
    const ids = (a: Applicability) => selectQuestions('detailed', a).map((x) => x.id);
    expect(ids(none)).toEqual(expect.not.arrayContaining(['q_dbsize', 'q_uploads', 'q_jobs']));
    expect(ids({ ...none, database: true })).toEqual(expect.arrayContaining(['q_dbsize', 'q_dbgrowth', 'q_queries']));
    expect(ids({ ...none, uploads: true })).toEqual(expect.arrayContaining(['q_uploads', 'q_uploadmb']));
    expect(ids({ ...none, worker: true })).toEqual(expect.arrayContaining(['q_jobs', 'q_jobsec']));
    expect(ids(everything).length).toBe(QUESTIONS.length);
  });

  it('Detailed mode still starts with the Quick questions', () => {
    expect(selectQuestions('detailed', none).slice(0, 5).map((x) => x.id)).toEqual(['q_mau', 'q_rpu', 'q_shape', 'q_tier', 'q_region']);
  });
});

describe('parseAnswer', () => {
  it('treats a blank answer as "use the default"', () => {
    expect(parseAnswer(q('q_mau'), '')).toEqual({ kind: 'skipped' });
    expect(parseAnswer(q('q_mau'), '   ')).toEqual({ kind: 'skipped' });
  });

  it.each([['50000', 50000], ['50k', 50000], ['1.5m', 1_500_000], ['700,000', 700000]])('parses MAU %j', (text, value) => {
    const a = parseAnswer(q('q_mau'), text);
    expect(a).toMatchObject({ kind: 'value', field: 'mau' });
    expect((a as { quantity: { expected: number; source: string; unit: string } }).quantity).toMatchObject({ expected: value, source: 'user', unit: 'users/month' });
  });

  it.each([['abc'], ['-5'], ['0'], ['1e6'], ['12 users']])('rejects MAU %j', (text) => {
    expect(() => parseAnswer(q('q_mau'), text)).toThrow();
  });

  it('stores percentages as fractions and enforces 0-100', () => {
    const a = parseAnswer(q('q_cdn'), '40%');
    expect((a as { quantity: { expected: number } }).quantity.expected).toBeCloseTo(0.4, 9);
    expect((parseAnswer(q('q_cdn'), '0') as { quantity: { expected: number } }).quantity.expected).toBe(0);
    expect(() => parseAnswer(q('q_cdn'), '150')).toThrow(/at most 100/);
    expect(() => parseAnswer(q('q_cdn'), '-1')).toThrow();
  });

  it('validates choices and regions', () => {
    expect(parseAnswer(q('q_shape'), 'spiky')).toEqual({ kind: 'shape', value: 'spiky' });
    expect(parseAnswer(q('q_tier'), 'high-availability')).toEqual({ kind: 'tier', value: 'high-availability' });
    expect(() => parseAnswer(q('q_shape'), 'chaotic')).toThrow(/Choose one of/);
    expect(parseAnswer(q('q_region'), 'EU-Central-1')).toEqual({ kind: 'region', value: 'eu-central-1' });
    expect(() => parseAnswer(q('q_region'), 'mars-1')).toThrow(/valid AWS region/);
  });
});

describe('loadWorkloadFile (Expert mode)', () => {
  let dir: string;
  beforeEach(async () => { dir = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-wl-')); });
  afterEach(async () => { await fs.rm(dir, { recursive: true, force: true }); });

  const write = async (content: unknown, name = 'workload.json') => {
    const file = path.join(dir, name);
    await fs.writeFile(file, typeof content === 'string' ? content : JSON.stringify(content));
    return file;
  };
  const fail = (file: string) => loadWorkloadFile(file).then(() => null, (e) => e as UsageError);

  it('reads scalars and ranges as user-provided quantities with units', async () => {
    const f = await loadWorkloadFile(await write({
      region: 'EU-Central-1', tier: 'high-availability', shape: 'spiky',
      inputs: { mau: 700000, requestsPerUserPerDay: { low: 20, expected: 50, high: 80 }, cdnOffloadShare: 0.5 },
    }));
    expect(f).toMatchObject({ region: 'eu-central-1', tier: 'high-availability', shape: 'spiky' });
    expect(f.inputs.mau).toMatchObject({ low: 700000, expected: 700000, high: 700000, source: 'user', unit: 'users/month' });
    expect(f.inputs.requestsPerUserPerDay).toMatchObject({ low: 20, expected: 50, high: 80, source: 'user' });
  });

  it('accepts a file with only some fields, or an empty object', async () => {
    expect(await loadWorkloadFile(await write({ inputs: { mau: 5 } }))).toMatchObject({ inputs: { mau: { expected: 5 } } });
    expect((await loadWorkloadFile(await write({}))).inputs).toEqual({});
  });

  it('rejects unknown keys so a typo can never silently fall back to a default', async () => {
    const e = await fail(await write({ inputs: { maus: 5 } }));
    expect(e).toBeInstanceOf(UsageError);
    expect(e!.message).toMatch(/Unrecognized key/i);
    expect(e!.hint).toMatch(/requestsPerUserPerDay/);
    expect((await fail(await write({ shapee: 'steady' })))!.message).toMatch(/Unrecognized key/i);
  });

  it.each([
    ['not JSON', '{oops', /not valid JSON/],
    ['a JSON array', '[]', /Invalid workload file/],
    ['a string value', { inputs: { mau: '5' } }, /Invalid workload file/],
    ['unordered range', { inputs: { mau: { low: 9, expected: 5, high: 10 } } }, /"mau"/],
    ['extra key in a range', { inputs: { mau: { low: 1, expected: 2, high: 3, mid: 2 } } }, /Invalid workload file/],
    ['bad tier', { tier: 'gold' }, /Invalid workload file/],
    ['bad shape', { shape: 'random' }, /Invalid workload file/],
    ['unknown region', { region: 'mars-1' }, /unknown AWS region/],
    ['NaN as text', { inputs: { mau: 'NaN' } }, /Invalid workload file/],
  ])('rejects %s with exit code 2', async (_name, content, message) => {
    const e = await fail(await write(content));
    expect(e).toBeInstanceOf(UsageError);
    expect(e!.exitCode).toBe(2);
    expect(e!.message).toMatch(message as RegExp);
  });

  it('rejects a missing file, a directory, and an oversized file', async () => {
    expect((await fail(path.join(dir, 'nope.json')))!.message).toMatch(/Cannot read workload file/);
    expect((await fail(dir))!.message).toMatch(/not a file/);
    expect((await fail(await write('x'.repeat(300 * 1024), 'big.json')))!.message).toMatch(/too large/);
  });
});
