import { describe, it, expect } from 'vitest';
import {
  MAX_SCORE, ConfidenceSchema, labelFromScore, makeConfidence, noisyOr, weakestLink,
} from '../../src/model/confidence.js';
import {
  METHOD_STRENGTH, componentConfidence, evidenceId, hashContent, makeEvidence, redact, type Evidence, type EvidenceMethod,
} from '../../src/model/evidence.js';

// Assembled at runtime so no secret-shaped literal exists in the repository (secret scanners would flag it).
const FAKE_AWS_KEY = ['AKIA', 'IOSFODNN7', 'EXAMPLE'].join('');
const FAKE_STRIPE = ['sk', 'live', 'abcdefghijklmnop1234'].join('_');
const FAKE_GITHUB = ['ghp', 'abcdefghijklmnopqrstuvwxyz0123'].join('_');

function ev(method: EvidenceMethod, overrides: Partial<Evidence> = {}, file = 'src/a.ts'): Evidence {
  return makeEvidence({ component: 'database:postgres', kind: 'dep', file, method, ...overrides });
}

describe('confidence labels', () => {
  it.each([
    [0.95, 'HIGH'], [0.85, 'HIGH'], [0.8499, 'MEDIUM'], [0.6, 'MEDIUM'], [0.5999, 'LOW'], [0.3, 'LOW'], [0.2999, 'UNKNOWN'], [0, 'UNKNOWN'],
  ])('score %s -> %s', (score, label) => expect(labelFromScore(score)).toBe(label));

  it('never reports certainty', () => {
    expect(makeConfidence(1).score).toBe(MAX_SCORE);
    expect(makeConfidence(42).score).toBe(MAX_SCORE);
    expect(makeConfidence(-1).score).toBe(0);
    expect(makeConfidence(NaN).score).toBe(0);
    expect(ConfidenceSchema.safeParse({ label: 'HIGH', score: 1, reasons: [] }).success).toBe(false);
  });
});

describe('noisyOr', () => {
  it('is order independent, at least the strongest input, and capped', () => {
    expect(noisyOr([0.5, 0.6])).toBeCloseTo(noisyOr([0.6, 0.5]), 12);
    expect(noisyOr([0.5, 0.6])).toBeCloseTo(0.8, 12);
    expect(noisyOr([0.5, 0.6])).toBeGreaterThanOrEqual(0.6);
    expect(noisyOr([1, 1, 1])).toBe(MAX_SCORE);
    expect(noisyOr([])).toBe(0);
    expect(noisyOr([0.4])).toBeCloseTo(0.4, 12);
  });
});

describe('weakestLink', () => {
  it('is limited by the lowest part, not an average', () => {
    const result = weakestLink({ architecture: makeConfidence(0.9), workload: makeConfidence(0.35), pricing: makeConfidence(0.9) });
    expect(result.label).toBe('LOW');
    expect(result.reasons[0]).toMatch(/workload/);
  });
  it('handles no inputs', () => expect(weakestLink({}).label).toBe('UNKNOWN'));
});

describe('evidence', () => {
  it('ids are stable and path-separator independent', () => {
    const a = evidenceId({ component: 'c', kind: 'k', file: 'src\\a.ts', method: 'ast', range: { startLine: 1, endLine: 2 } });
    const b = evidenceId({ component: 'c', kind: 'k', file: 'src/a.ts', method: 'ast', range: { startLine: 1, endLine: 2 } });
    expect(a).toBe(b);
    expect(a).toMatch(/^ev_[0-9a-f]{12}$/);
    expect(evidenceId({ component: 'c', kind: 'k', file: 'src/a.ts', method: 'ast', range: { startLine: 1, endLine: 3 } })).not.toBe(a);
    expect(evidenceId({ component: 'c', kind: 'k', file: 'src/a.ts', method: 'ast', polarity: 'contradicts' })).not.toBe(
      evidenceId({ component: 'c', kind: 'k', file: 'src/a.ts', method: 'ast' })
    );
  });

  it('stores a hash of content, never the content', () => {
    const e = makeEvidence({ component: 'c', kind: 'k', file: 'a.ts', method: 'ast', content: 'const secret = "hunter2"' });
    expect(e.contentHash).toBe(hashContent('const secret = "hunter2"'));
    expect(JSON.stringify(e)).not.toContain('hunter2');
  });

  it('uses the default strength of the method unless overridden', () => {
    expect(ev('manifest').strength).toBe(METHOD_STRENGTH.manifest);
    expect(ev('manifest', { strength: 0.9 }).strength).toBe(0.9);
  });

  it('rejects invalid strengths through the schema', () => {
    expect(() => ev('manifest', { strength: 1.5 })).toThrow();
  });

  describe('redact', () => {
    it.each([
      ['postgres://admin:hunter2@db.internal:5432/app', 'hunter2'],
      ['DB_PASSWORD=supersecret', 'supersecret'],
      ['api_key: abcdef123456', 'abcdef123456'],
      [`AWS key ${FAKE_AWS_KEY} here`, FAKE_AWS_KEY],
      [`token ${FAKE_STRIPE}`, FAKE_STRIPE],
      [FAKE_GITHUB, FAKE_GITHUB],
    ])('removes the secret from %j', (text, secret) => {
      const out = redact(text);
      expect(out).not.toContain(secret);
      expect(out).toMatch(/redacted/);
    });

    it('keeps harmless text and credential-free URLs', () => {
      expect(redact('framework=express')).toBe('framework=express');
      expect(redact('postgres://db.internal:5432/app')).toBe('postgres://db.internal:5432/app');
    });

    it('is applied to evidence notes and truncated', () => {
      const e = makeEvidence({ component: 'c', kind: 'k', file: 'a', method: 'env-key', note: 'DATABASE_PASSWORD=abc123 ' + 'x'.repeat(500) });
      expect(e.note).not.toContain('abc123');
      expect(e.note!.length).toBeLessThanOrEqual(300);
    });
  });
});

describe('componentConfidence', () => {
  it('has no confidence without evidence', () => {
    expect(componentConfidence([]).label).toBe('UNKNOWN');
  });

  it('counts many observations from the same method once', () => {
    const many = Array.from({ length: 10 }, (_, i) => ev('ast', {}, `src/f${i}.ts`));
    expect(componentConfidence(many).score).toBeCloseTo(componentConfidence([many[0]]).score, 12);
  });

  it('combines independent methods and stays below certainty', () => {
    const single = componentConfidence([ev('manifest')]);
    const two = componentConfidence([ev('manifest'), ev('ast')]);
    const many = componentConfidence([ev('manifest'), ev('ast'), ev('config'), ev('compose'), ev('user')]);
    expect(two.score).toBeGreaterThan(single.score);
    expect(many.score).toBeLessThanOrEqual(MAX_SCORE);
    expect(many.label).toBe('HIGH');
  });

  it('a directory-name hint alone is not trustworthy', () => {
    expect(componentConfidence([ev('directory')]).label).toBe('UNKNOWN');
  });

  it('contradicting evidence lowers confidence and is explained', () => {
    const base = componentConfidence([ev('ast'), ev('config')]);
    const contradicted = componentConfidence([ev('ast'), ev('config'), ev('ast', { polarity: 'contradicts', strength: 0.7 }, 'src/other.ts')]);
    expect(contradicted.score).toBeLessThan(base.score);
    expect(contradicted.reasons.join(' ')).toMatch(/Contradicting/);
  });

  it('only contradicting evidence means no confidence', () => {
    const result = componentConfidence([ev('ast', { polarity: 'contradicts' })]);
    expect(result.score).toBe(0);
    expect(result.reasons[0]).toMatch(/contradicting/i);
  });

  it('a lone user assertion is high but still capped below 100%', () => {
    const c = componentConfidence([ev('user')]);
    expect(c.label).toBe('HIGH');
    expect(c.score).toBe(MAX_SCORE);
  });
});
