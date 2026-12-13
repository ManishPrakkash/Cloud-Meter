import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { PricingError } from '../../src/errors.js';
import {
  PRICING_SNAPSHOT_SCHEMA,
  PRICING_SNAPSHOT_VERSION,
  type PriceBook,
} from '../../src/pricing/v2/schema.js';
import { evaluateSnapshotAge } from '../../src/pricing/v2/age.js';
import { assertRegionAvailable } from '../../src/pricing/v2/region-map.js';
import { findPriceLine, requirePriceLine } from '../../src/pricing/v2/lookup.js';
import { readCachedPriceBook, writeCachedPriceBook } from '../../src/pricing/v2/cache.js';
import { resolvePriceBook } from '../../src/pricing/v2/provider.js';
import { fetchBulkPriceBook } from '../../src/pricing/v2/bulk-fetch.js';

function samplePriceBook(overrides: Partial<PriceBook> = {}): PriceBook {
  return {
    schema: PRICING_SNAPSHOT_SCHEMA,
    version: PRICING_SNAPSHOT_VERSION,
    snapshotId: 'aws-bulk-2026-12-01-n1',
    publicationDate: '2026-12-01T00:00:00Z',
    fetchedAt: '2026-12-02T00:00:00Z',
    normalizerVersion: 1,
    currency: 'USD',
    regions: ['us-east-1', 'eu-central-1'],
    services: ['fargate', 'rds'],
    lines: [
      {
        id: 'fargate:us-east-1:vcpu-hour:x86_64',
        service: 'fargate',
        region: 'us-east-1',
        dimension: 'vcpu-hour',
        unit: 'hours',
        usd: 0.04048,
        sku: 'SKU_FARGATE_CPU',
        attributes: { arch: 'x86_64', os: 'linux' },
      },
      {
        id: 'rds:eu-central-1:instance-hour:postgres:single-az:db.t4g.micro',
        service: 'rds',
        region: 'eu-central-1',
        dimension: 'instance-hour',
        unit: 'Hrs',
        usd: 0.019,
        sku: 'SKU_RDS_EUC1',
        attributes: { engine: 'postgres', deployment: 'single-az', instanceType: 'db.t4g.micro' },
      },
    ],
    ...overrides,
  };
}

describe('snapshot freshness (age thresholds)', () => {
  const now = new Date('2026-12-05T00:00:00Z');

  it('marks <30 days as ok (HIGH confidence)', () => {
    const res = evaluateSnapshotAge('2026-11-20T00:00:00Z', now);
    expect(res.status).toBe('ok');
    expect(res.stale).toBe(false);
    expect(res.pricingConfidence.label).toBe('HIGH');
    expect(res.warning).toBeUndefined();
  });

  it('marks 30-90 days as warn (MEDIUM confidence)', () => {
    const res = evaluateSnapshotAge('2026-10-20T00:00:00Z', now);
    expect(res.status).toBe('warn');
    expect(res.stale).toBe(false);
    expect(res.pricingConfidence.label).toBe('MEDIUM');
    expect(res.warning).toMatch(/pricing update/);
  });

  it('marks >90 days or unparseable dates as stale (LOW confidence)', () => {
    const old = evaluateSnapshotAge('2026-08-01T00:00:00Z', now);
    expect(old.status).toBe('stale');
    expect(old.stale).toBe(true);
    expect(old.pricingConfidence.label).toBe('LOW');

    const bad = evaluateSnapshotAge('not-a-date', now);
    expect(bad.status).toBe('stale');
    expect(bad.stale).toBe(true);
  });
});

describe('region support and attribute lookup (no silent fallback)', () => {
  const book = samplePriceBook();

  it('never falls back silently for unsupported regions', () => {
    expect(assertRegionAvailable('EU-CENTRAL-1', book.regions)).toBe('eu-central-1');
    expect(() => assertRegionAvailable('ap-south-1', book.regions)).toThrow(PricingError);
    expect(() =>
      requirePriceLine(book, { service: 'fargate', region: 'ap-south-1', dimension: 'vcpu-hour' })
    ).toThrow(/No pricing data is available for region "ap-south-1"/);
  });

  it('returns priceRef with snapshotId + sku + line id', () => {
    const found = requirePriceLine(book, {
      service: 'rds',
      region: 'eu-central-1',
      dimension: 'instance-hour',
      attributes: { engine: 'postgres', deployment: 'single-az', instanceType: 'db.t4g.micro' },
    });
    expect(found.line.usd).toBe(0.019);
    expect(found.priceRef).toBe(
      'aws-bulk-2026-12-01-n1/SKU_RDS_EUC1/rds:eu-central-1:instance-hour:postgres:single-az:db.t4g.micro'
    );
  });

  it('reports missing SKU/dimension with PricingError', () => {
    expect(findPriceLine(book, { service: 'rds', region: 'eu-central-1', dimension: 'gp3-gb-month' })).toBeUndefined();
    expect(() =>
      requirePriceLine(book, {
        service: 'rds',
        region: 'eu-central-1',
        dimension: 'instance-hour',
        attributes: { instanceType: 'db.m9g.metal' },
      })
    ).toThrow(/No price found/);
  });
});

describe('cache and provider resolution', () => {
  let tmpDir: string;
  let snapshotPath: string;
  let cacheDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cm-pricing-v2-'));
    snapshotPath = path.join(tmpDir, 'snapshot.json.gz');
    cacheDir = path.join(tmpDir, 'cache');
    await fs.writeFile(snapshotPath, gzipSync(Buffer.from(JSON.stringify(samplePriceBook()))));
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it('uses newer cache over shipped snapshot without hitting the network', async () => {
    const newer = samplePriceBook({
      snapshotId: 'aws-bulk-2026-12-04-n1',
      publicationDate: '2026-12-04T00:00:00Z',
      fetchedAt: '2026-12-04T00:00:00Z',
    });
    await writeCachedPriceBook(newer, 'https://example.test', cacheDir);

    const resolved = await resolvePriceBook({
      mode: 'cache',
      snapshotPath,
      cacheDir,
      now: new Date('2026-12-05T00:00:00Z'),
    });
    expect(resolved.source).toBe('cache');
    expect(resolved.priceBook.snapshotId).toBe('aws-bulk-2026-12-04-n1');
  });

  it('keeps a recently fetched partial cache even when its AWS publication date is older', async () => {
    const shipped = samplePriceBook({
      snapshotId: 'aws-bulk-2026-12-04-n1',
      publicationDate: '2026-12-04T00:00:00Z',
      fetchedAt: '2026-12-04T00:00:00Z',
    });
    await fs.writeFile(snapshotPath, gzipSync(Buffer.from(JSON.stringify(shipped))));

    const partialUpdate = samplePriceBook({
      snapshotId: 'aws-bulk-2026-12-03-n1',
      publicationDate: '2026-12-03T00:00:00Z',
      fetchedAt: '2026-12-05T00:00:00Z',
      regions: ['us-east-1', 'eu-central-1', 'ap-south-1'],
      lines: [
        ...samplePriceBook().lines,
        {
          ...samplePriceBook().lines[0],
          id: 'fargate:ap-south-1:vcpu-hour:x86_64',
          region: 'ap-south-1',
        },
      ],
    });
    await writeCachedPriceBook(partialUpdate, 'https://example.test', cacheDir);

    const resolved = await resolvePriceBook({
      mode: 'cache',
      snapshotPath,
      cacheDir,
      now: new Date('2027-01-15T00:00:00Z'),
    });
    expect(resolved.source).toBe('cache');
    expect(resolved.priceBook.regions).toContain('ap-south-1');
    expect(resolved.priceBook.lines.some((line) => line.region === 'ap-south-1')).toBe(true);
    expect(resolved.freshness.status).toBe('warn');
  });

  it('falls back to shipped snapshot with a warning if cache is corrupted or checksum mismatches', async () => {
    await writeCachedPriceBook(
      samplePriceBook({ publicationDate: '2026-12-04T00:00:00Z' }),
      'https://example.test',
      cacheDir
    );
    await fs.writeFile(path.join(cacheDir, 'pricebook.json.gz'), Buffer.from('corrupted-bytes'));

    const cacheRead = await readCachedPriceBook(cacheDir);
    expect(cacheRead.status).toBe('corrupt');

    const resolved = await resolvePriceBook({
      mode: 'cache',
      snapshotPath,
      cacheDir,
      now: new Date('2026-12-05T00:00:00Z'),
    });
    expect(resolved.source).toBe('snapshot');
    expect(resolved.warnings.join(' ')).toMatch(/Ignoring corrupt local pricing cache/);
  });
});

describe('live bulk fetcher against mock HTTP server', () => {
  let server: http.Server;
  let baseUrl: string;
  let mode: 'ok' | 'flaky-once' | 'bad-json' | 'not-found' | 'slow' | 'slow-body' = 'ok';
  let hits = 0;

  beforeEach(async () => {
    hits = 0;
    mode = 'ok';
    server = http.createServer((req, res) => {
      hits++;
      if (mode === 'slow') {
        setTimeout(() => {
          res.writeHead(200);
          res.end('{}');
        }, 400);
        return;
      }
      if (mode === 'slow-body') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.write('{');
        setTimeout(() => res.end('}'), 400);
        return;
      }
      if (mode === 'flaky-once' && hits === 1) {
        res.writeHead(503);
        res.end('unavailable');
        return;
      }
      if (mode === 'not-found') {
        res.writeHead(404);
        res.end('missing');
        return;
      }
      if (mode === 'bad-json') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{broken');
        return;
      }

      if (req.url === '/offers/v1.0/aws/AmazonECS/current/region_index.json') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          publicationDate: '2026-12-05T00:00:00Z',
          regions: { 'us-east-1': { currentVersionUrl: '/offers/v1.0/aws/AmazonECS/us-east-1.json' } },
        }));
        return;
      }
      if (req.url === '/offers/v1.0/aws/AmazonECS/us-east-1.json') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          publicationDate: '2026-12-05T00:00:00Z',
          products: {
            SKU1: { productFamily: 'Compute', attributes: { usagetype: 'USE1-Fargate-vCPU-Hours:perCPU' } },
          },
          terms: {
            OnDemand: {
              SKU1: { T1: { priceDimensions: { D1: { unit: 'hours', pricePerUnit: { USD: '0.04048' } } } } },
            },
          },
        }));
        return;
      }

      if (req.url === '/offers/v1.0/aws/AmazonEC2/current/region_index.json') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          publicationDate: '2026-12-05T00:00:00Z',
          regions: { 'us-east-1': { currentVersionUrl: '/offers/v1.0/aws/AmazonEC2/us-east-1.json' } },
        }));
        return;
      }
      if (req.url === '/offers/v1.0/aws/AmazonEC2/us-east-1.csv') {
        res.writeHead(200, { 'Content-Type': 'text/csv' });
        res.end([
          '"FormatVersion","v1.0"',
          '"Publication Date","2026-12-05T00:00:00Z"',
          '"OfferCode","AmazonEC2"',
          '"Version","1"',
          '"Disclaimer",""',
          '"SKU","TermType","Unit","PricePerUnit","Currency","usageType","PriceDescription","RateCode"',
          '"NAT_H","OnDemand","Hrs","0.045","USD","USE1-NatGateway-Hours","NAT hr","RC1"',
          '"NAT_B","OnDemand","GB","0.045","USD","USE1-NatGateway-Bytes","NAT gb","RC2"',
        ].join('\n'));
        return;
      }

      res.writeHead(404);
      res.end('unknown');
    });

    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
    const addr = server.address() as { port: number };
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  afterEach(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('fetches JSON + CSV NAT rows and retries transient 5xx responses', async () => {
    mode = 'flaky-once';
    const book = await fetchBulkPriceBook(['us-east-1'], ['fargate', 'nat'], { baseUrl, retries: 2 });
    expect(hits).toBeGreaterThanOrEqual(4);
    expect(book.lines.map((l) => l.dimension)).toEqual(['vcpu-hour', 'nat-gb', 'nat-hour']);
  });

  it('fails cleanly on HTTP 404, invalid JSON, and timeout', async () => {
    mode = 'not-found';
    await expect(fetchBulkPriceBook(['us-east-1'], ['fargate'], { baseUrl, retries: 1 })).rejects.toThrow(/HTTP 404/);

    mode = 'bad-json';
    await expect(fetchBulkPriceBook(['us-east-1'], ['fargate'], { baseUrl, retries: 0 })).rejects.toThrow(/Invalid JSON/);

    mode = 'slow';
    await expect(
      fetchBulkPriceBook(['us-east-1'], ['fargate'], { baseUrl, retries: 0, timeoutMs: 50 })
    ).rejects.toThrow(/Timed out/);

    mode = 'slow-body';
    await expect(
      fetchBulkPriceBook(['us-east-1'], ['fargate'], { baseUrl, retries: 0, timeoutMs: 50 })
    ).rejects.toThrow(/Timed out after 50 ms/);
  });
});
