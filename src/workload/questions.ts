import type { TrafficShape, Tier } from '../model/workload.js';
import { TIERS, TRAFFIC_SHAPES } from '../model/workload.js';
import { type Quantity, exact } from '../model/quantity.js';
import { KNOWN_REGIONS } from '../core/validate.js';
import type { Applicability } from './confidence.js';
import { type InputKey, LABELS, UNITS } from './defaults.js';
import { parseHumanNumber } from './numbers.js';

export type Mode = 'quick' | 'detailed';

/**
 * Every question the CLI can ask, and why. A question exists only if its answer changes a calculation;
 * the reason, the affected services and the fallback are part of the definition so they can be shown,
 * reviewed and tested rather than living in prompt strings.
 */
export interface Question {
  id: string;
  /** Workload input this answers, or one of the three settings that are not numeric inputs. */
  field: InputKey | 'shape' | 'tier' | 'region';
  kind: 'number' | 'choice' | 'text';
  message: string;
  /** Why it is needed. */
  why: string;
  /** Which calculation changes with the answer. */
  changes: string;
  services: string[];
  /** What happens if the user skips it. */
  ifUnknown: string;
  confidenceImpact: 'high' | 'medium' | 'low';
  modes: Mode[];
  appliesWhen: (a: Applicability) => boolean;
  choices?: Array<{ value: string; name: string }>;
  /** Number is entered as a percentage (0-100) and stored as a fraction. */
  percent?: boolean;
  /** Accepted range for numbers (in the units the user types). */
  min?: number;
  max?: number;
}

const always = () => true;

export const QUESTIONS: Question[] = [
  {
    id: 'q_mau', field: 'mau', kind: 'number', modes: ['quick', 'detailed'], appliesWhen: always,
    message: 'Monthly active users (e.g. 50000 or 50k)',
    why: 'The main driver of request volume, and therefore of compute, database and network size.',
    changes: 'requests/day -> request rate -> tasks, database class, load balancer and data transfer',
    services: ['Fargate', 'RDS', 'ALB', 'NAT', 'Data transfer'],
    ifUnknown: 'Assumes 10,000 (range 1,000-100,000) and marks the estimate low-confidence.',
    confidenceImpact: 'high', min: 1,
  },
  {
    id: 'q_rpu', field: 'requestsPerUserPerDay', kind: 'number', modes: ['quick', 'detailed'], appliesWhen: always,
    message: 'API requests per active user per day',
    why: 'Turns users into load. Ten times more requests per user is ten times the load for the same user count.',
    changes: 'requests/day, request rate, database queries per second, data transfer',
    services: ['Fargate', 'RDS', 'ALB', 'Data transfer'],
    ifUnknown: 'Assumes 30 (range 10-100).',
    confidenceImpact: 'high', min: 0.01,
  },
  {
    id: 'q_shape', field: 'shape', kind: 'choice', modes: ['quick', 'detailed'], appliesWhen: always,
    message: 'What does your traffic look like over a day?',
    why: 'Peak capacity, not average, determines how many tasks and how large a database you need.',
    changes: 'peak-hour share, burst multiplier, active hours per day',
    services: ['Fargate', 'RDS', 'ALB'],
    ifUnknown: 'Assumes business-hours traffic.',
    confidenceImpact: 'high',
    choices: [
      { value: 'business-hours', name: 'Business hours (busy ~10 hours a day, quiet at night)' },
      { value: 'steady', name: 'Steady (similar around the clock)' },
      { value: 'spiky', name: 'Spiky (sudden bursts: launches, sales, viral events)' },
    ],
  },
  {
    id: 'q_tier', field: 'tier', kind: 'choice', modes: ['quick', 'detailed'], appliesWhen: always,
    message: 'What availability do you need?',
    why: 'Decides how many availability zones, whether the database is Multi-AZ, and the minimum number of tasks.',
    changes: 'redundancy: task minimum, NAT count, Multi-AZ database, backups',
    services: ['Fargate', 'RDS', 'ALB', 'NAT'],
    ifUnknown: 'Assumes "production".',
    confidenceImpact: 'medium',
    choices: [
      { value: 'development', name: 'Development / testing (cheapest, single zone)' },
      { value: 'production', name: 'Production (two zones)' },
      { value: 'high-availability', name: 'High availability (Multi-AZ database, more capacity headroom)' },
      { value: 'mission-critical', name: 'Mission critical (highest redundancy and backups)' },
    ],
  },
  {
    id: 'q_region', field: 'region', kind: 'text', modes: ['quick', 'detailed'], appliesWhen: always,
    message: 'AWS region (e.g. us-east-1, eu-central-1)',
    why: 'Prices and service availability differ by region.',
    changes: 'price book lookup, Terraform provider region',
    services: ['All'],
    ifUnknown: 'Uses us-east-1.',
    confidenceImpact: 'low',
  },
  {
    id: 'q_response', field: 'avgResponseKB', kind: 'number', modes: ['detailed'], appliesWhen: always,
    message: 'Average API response size in KB',
    why: 'Sets the volume of data leaving AWS, which is billed per GB.',
    changes: 'data transfer out, load balancer bytes',
    services: ['Data transfer', 'ALB', 'NAT'],
    ifUnknown: 'Assumes 15 KB (range 2-100).',
    confidenceImpact: 'medium', min: 0,
  },
  {
    id: 'q_cdn', field: 'cdnOffloadShare', kind: 'number', modes: ['detailed'], appliesWhen: always, percent: true,
    message: 'Percent of response bytes served by a CDN (0 if none)',
    why: 'CDN-served bytes do not leave through the origin, which changes data-transfer cost.',
    changes: 'data transfer out, CloudFront usage',
    services: ['CloudFront', 'Data transfer'],
    ifUnknown: 'Assumes no CDN.',
    confidenceImpact: 'medium', min: 0, max: 100,
  },
  {
    id: 'q_queries', field: 'queriesPerRequest', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.database,
    message: 'Database queries per API request',
    why: 'Turns request rate into database load, which sizes the database instance and its connections.',
    changes: 'queries per second, database instance class',
    services: ['RDS'],
    ifUnknown: 'Assumes 3 (range 1-8).',
    confidenceImpact: 'medium', min: 0,
  },
  {
    id: 'q_dbsize', field: 'dbSizeGB', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.database,
    message: 'Current database size in GB',
    why: 'Sets storage cost and how much memory the database needs to keep hot data cached.',
    changes: 'database storage, instance memory, backup size',
    services: ['RDS'],
    ifUnknown: 'Assumes 10 GB (range 1-100).',
    confidenceImpact: 'medium', min: 0,
  },
  {
    id: 'q_dbgrowth', field: 'dbGrowthGBPerMonth', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.database,
    message: 'Database growth in GB per month',
    why: 'Storage grows every month; cost over a year depends on it.',
    changes: 'projected storage and backup cost',
    services: ['RDS'],
    ifUnknown: 'Assumes 2 GB/month (range 0.5-10).',
    confidenceImpact: 'low', min: 0,
  },
  {
    id: 'q_uploads', field: 'uploadsPerMonth', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.uploads,
    message: 'File uploads per month',
    why: 'Uploads drive object-storage size, request counts and transfer.',
    changes: 'S3 storage and requests, upload bandwidth',
    services: ['S3', 'Data transfer'],
    ifUnknown: 'Assumes 5% of monthly users upload once a month.',
    confidenceImpact: 'medium', min: 0,
  },
  {
    id: 'q_uploadmb', field: 'avgUploadMB', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.uploads,
    message: 'Average upload size in MB',
    why: 'Together with the upload count, sets stored volume.',
    changes: 'S3 storage growth',
    services: ['S3'],
    ifUnknown: 'Assumes 2 MB (range 0.2-20).',
    confidenceImpact: 'low', min: 0,
  },
  {
    id: 'q_jobs', field: 'jobsPerMinute', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.worker,
    message: 'Background jobs per minute',
    why: 'Sizes the worker service and the queue.',
    changes: 'worker task count, queue requests',
    services: ['Fargate', 'SQS'],
    ifUnknown: 'Assumes 5 per minute (range 1-30).',
    confidenceImpact: 'medium', min: 0,
  },
  {
    id: 'q_jobsec', field: 'avgJobSeconds', kind: 'number', modes: ['detailed'], appliesWhen: (a) => a.worker,
    message: 'Average background job duration in seconds',
    why: 'Jobs per minute times duration is the worker capacity needed.',
    changes: 'worker task count',
    services: ['Fargate'],
    ifUnknown: 'Assumes 2 s (range 0.5-30).',
    confidenceImpact: 'low', min: 0,
  },
];

/** Questions to ask, in order, for a mode. Quick mode never asks more than five. */
export function selectQuestions(mode: Mode, applicability: Applicability): Question[] {
  return QUESTIONS.filter((q) => q.modes.includes(mode) && q.appliesWhen(applicability));
}

export type Answer =
  | { kind: 'value'; field: InputKey; quantity: Quantity }
  | { kind: 'shape'; value: TrafficShape }
  | { kind: 'tier'; value: Tier }
  | { kind: 'region'; value: string }
  | { kind: 'skipped' };

/** Validates and converts a raw answer. A blank answer means "use the default". */
export function parseAnswer(question: Question, raw: string): Answer {
  const text = raw.trim();
  if (text === '') return { kind: 'skipped' };

  if (question.kind === 'choice') {
    const values = question.choices!.map((c) => c.value);
    if (!values.includes(text)) throw new Error(`Choose one of: ${values.join(', ')}`);
    return question.field === 'shape'
      ? { kind: 'shape', value: text as TrafficShape }
      : { kind: 'tier', value: text as Tier };
  }

  if (question.kind === 'text') {
    const region = text.toLowerCase();
    if (!KNOWN_REGIONS.has(region)) throw new Error('Enter a valid AWS region id, e.g. us-east-1 or eu-central-1');
    return { kind: 'region', value: region };
  }

  const value = parseHumanNumber(text.replace(/%$/, ''));
  if (value === undefined) throw new Error(`Enter a number for ${LABELS[question.field as InputKey]} (e.g. 5000 or 5k)`);
  if (question.min !== undefined && value < question.min) throw new Error(`Must be at least ${question.min}`);
  if (question.max !== undefined && value > question.max) throw new Error(`Must be at most ${question.max}`);

  const field = question.field as InputKey;
  return { kind: 'value', field, quantity: exact(question.percent ? value / 100 : value, UNITS[field], 'user') };
}

export const SHAPES = TRAFFIC_SHAPES;
export const TIER_VALUES = TIERS;
