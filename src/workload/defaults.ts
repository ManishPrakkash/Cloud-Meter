import { type Quantity, exact, range } from '../model/quantity.js';
import type { TrafficShape, WorkloadInputs } from '../model/workload.js';

/**
 * Default assumptions used when neither the user nor the code supplied a value.
 * Every default has a range and a written reason; none is presented as a fact.
 * Bump ASSUMPTIONS_VERSION whenever a number here changes, so old estimates stay explainable.
 */
export const ASSUMPTIONS_VERSION = 1;

export type InputKey = keyof WorkloadInputs;

export const UNITS: Record<InputKey, string> = {
  mau: 'users/month',
  dau: 'users/day',
  stickiness: 'fraction',
  requestsPerUserPerDay: 'requests/user/day',
  activeHoursPerDay: 'hours/day',
  peakHourShare: 'fraction',
  burstFactor: 'x',
  avgLatencyMs: 'ms',
  avgResponseKB: 'KB',
  cdnOffloadShare: 'fraction',
  readShare: 'fraction',
  queriesPerRequest: 'queries/request',
  dbSizeGB: 'GB',
  dbGrowthGBPerMonth: 'GB/month',
  uploadsPerMonth: 'uploads/month',
  avgUploadMB: 'MB',
  jobsPerMinute: 'jobs/min',
  avgJobSeconds: 's',
};

/** Human-readable label for prompts and reports. */
export const LABELS: Record<InputKey, string> = {
  mau: 'monthly active users',
  dau: 'daily active users',
  stickiness: 'share of monthly users active on a given day',
  requestsPerUserPerDay: 'requests per active user per day',
  activeHoursPerDay: 'hours per day traffic is spread over',
  peakHourShare: 'share of daily traffic in the busiest hour',
  burstFactor: 'short-burst multiplier over the peak hour',
  avgLatencyMs: 'average request duration',
  avgResponseKB: 'average response size',
  cdnOffloadShare: 'share of response bytes served by a CDN',
  readShare: 'share of requests that are reads',
  queriesPerRequest: 'database queries per request',
  dbSizeGB: 'database size',
  dbGrowthGBPerMonth: 'database growth',
  uploadsPerMonth: 'file uploads per month',
  avgUploadMB: 'average upload size',
  jobsPerMinute: 'background jobs per minute',
  avgJobSeconds: 'average background job duration',
};

export interface DefaultContext {
  shape: TrafficShape;
  /** Expected MAU already resolved (used to scale uploads). */
  mau?: Quantity;
}

export interface Default {
  quantity: Quantity;
  /** Why this default exists. Shown in the assumptions list. */
  text: string;
}

const PEAK_SHARE: Record<TrafficShape, [number, number, number]> = {
  steady: [0.045, 0.06, 0.08],
  'business-hours': [0.08, 0.12, 0.2],
  spiky: [0.12, 0.2, 0.4],
};

const BURST: Record<TrafficShape, [number, number, number]> = {
  steady: [1.1, 1.3, 2],
  'business-hours': [1.2, 1.5, 2.5],
  spiky: [2, 4, 10],
};

/** Returns the default for `key`, or undefined when the key has no sensible default (dau). */
export function defaultFor(key: InputKey, ctx: DefaultContext): Default | undefined {
  const u = UNITS[key];
  const q = (low: number, expected: number, high: number) => range(low, expected, high, u, 'default');

  switch (key) {
    case 'mau':
      return { quantity: q(1_000, 10_000, 100_000), text: 'No user count was given; assuming a small production product. Replace this with your real number: it drives almost every cost.' };
    case 'dau':
      return undefined;
    case 'stickiness':
      return { quantity: q(0.1, 0.25, 0.5), text: 'Typically 10-50% of monthly users are active on a given day; 25% is a common middle for consumer and B2B products.' };
    case 'requestsPerUserPerDay':
      return { quantity: q(10, 30, 100), text: 'A typical active user makes tens of API calls a day (page loads, actions, background refreshes); 30 is a moderate web/mobile app.' };
    case 'activeHoursPerDay':
      return ctx.shape === 'business-hours'
        ? { quantity: q(8, 10, 14), text: 'Business-hours traffic is spread over roughly 10 hours a day.' }
        : { quantity: exact(24, u, 'default'), text: 'Traffic is spread across all 24 hours.' };
    case 'peakHourShare': {
      const [low, expected, high] = PEAK_SHARE[ctx.shape];
      return { quantity: q(low, expected, high), text: `For ${ctx.shape} traffic the busiest hour carries about ${Math.round(expected * 100)}% of the day's requests (a perfectly flat day would be 4.2%).` };
    }
    case 'burstFactor': {
      const [low, expected, high] = BURST[ctx.shape];
      return { quantity: q(low, expected, high), text: `Short bursts run about ${expected}x above the peak-hour average for ${ctx.shape} traffic; this sets the autoscaling ceiling, not the steady size.` };
    }
    case 'avgLatencyMs':
      return { quantity: q(30, 80, 400), text: 'A typical API request holds a connection for tens to hundreds of milliseconds; used only to estimate concurrent requests (Little\'s law).' };
    case 'avgResponseKB':
      return { quantity: q(2, 15, 100), text: 'Typical JSON API responses are a few to a few tens of KB; image/file responses would be far larger.' };
    case 'cdnOffloadShare':
      return { quantity: exact(0, u, 'default'), text: 'No CDN is assumed: all response bytes leave through the origin (the conservative, higher-cost case).' };
    case 'readShare':
      return { quantity: q(0.6, 0.8, 0.95), text: 'Most API traffic is reads; 80% is a common split.' };
    case 'queriesPerRequest':
      return { quantity: q(1, 3, 8), text: 'A typical request runs a few database queries (auth, main query, related data).' };
    case 'dbSizeGB':
      return { quantity: q(1, 10, 100), text: 'No database size was given; assuming a young product with around 10 GB of data.' };
    case 'dbGrowthGBPerMonth':
      return { quantity: q(0.5, 2, 10), text: 'Assuming a few GB of data growth per month.' };
    case 'uploadsPerMonth': {
      const mau = ctx.mau;
      if (!mau) return undefined;
      return {
        quantity: range(mau.low * 0.01, mau.expected * 0.05, mau.high * 0.2, u, 'default'),
        text: 'Assuming 1-20% of monthly users upload a file each month (5% expected).',
      };
    }
    case 'avgUploadMB':
      return { quantity: q(0.2, 2, 20), text: 'Typical uploads are images and documents of a few MB.' };
    case 'jobsPerMinute':
      return { quantity: q(1, 5, 30), text: 'A background worker typically handles a handful of jobs per minute in a young product.' };
    case 'avgJobSeconds':
      return { quantity: q(0.5, 2, 30), text: 'Most background jobs (emails, webhooks, small tasks) finish in seconds.' };
  }
}
