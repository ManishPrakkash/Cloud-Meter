import { type Quantity, div, mul, range, scale } from '../model/quantity.js';

export interface TrafficInputs {
  mau: Quantity;
  /** Used directly when given; otherwise DAU = MAU x stickiness. */
  dau?: Quantity;
  stickiness: Quantity;
  requestsPerUserPerDay: Quantity;
  activeHoursPerDay: Quantity;
  peakHourShare: Quantity;
  burstFactor: Quantity;
  avgLatencyMs: Quantity;
  avgResponseKB: Quantity;
  cdnOffloadShare: Quantity;
  queriesPerRequest?: Quantity;
}

/** 1 - q for a fraction in [0, 1]; the bounds swap because the complement reverses order. */
export function complement(q: Quantity): Quantity {
  return range(1 - q.high, 1 - q.expected, 1 - q.low, q.unit, q.source, { evidence: q.evidence, assumption: q.assumption });
}

/**
 * Turns what a developer knows (users, requests per user, peak share) into what infrastructure needs
 * (requests per second, concurrency, bytes out). Pure: same inputs, same outputs, ranges propagated.
 *
 *   DAU            = MAU x stickiness                       (unless DAU is given)
 *   requests/day   = DAU x requests per user per day
 *   average rps    = requests/day / active seconds per day  (24h, or the business-hours window)
 *   peak rps       = requests/day x peak-hour share / 3600
 *   burst rps      = peak rps x burst factor
 *   concurrency    = peak rps x average duration            (Little's law: L = lambda x W)
 *   egress/month   = requests/day x 30 x response size x (1 - CDN offload)
 */
export function deriveTraffic(i: TrafficInputs): Record<string, Quantity> {
  const dau = i.dau ?? mul(i.mau, i.stickiness, 'users/day');
  const requestsPerDay = mul(dau, i.requestsPerUserPerDay, 'requests/day');
  const activeSeconds = scale(i.activeHoursPerDay, 3600, 's/day');

  const avgRps = div(requestsPerDay, activeSeconds, 'rps');
  const peakRps = scale(mul(requestsPerDay, i.peakHourShare, 'requests/day'), 1 / 3600, 'rps');
  const burstRps = mul(peakRps, i.burstFactor, 'rps');
  const concurrencyPeak = mul(peakRps, scale(i.avgLatencyMs, 1 / 1000, 's'), 'requests');

  const requestsPerMonth = scale(requestsPerDay, 30, 'requests/month');
  const originGB = mul(requestsPerMonth, scale(i.avgResponseKB, 1 / 1e6, 'GB/request'), 'GB/month');
  const egressGBPerMonth = mul(originGB, complement(i.cdnOffloadShare), 'GB/month');

  const derived: Record<string, Quantity> = {
    dau,
    requestsPerDay,
    avgRps,
    peakRps,
    burstRps,
    concurrencyPeak,
    egressGBPerMonth,
  };
  if (i.queriesPerRequest) derived.peakQueriesPerSecond = mul(peakRps, i.queriesPerRequest, 'queries/s');
  return derived;
}
