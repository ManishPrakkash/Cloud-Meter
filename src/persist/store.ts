import fs from 'node:fs/promises';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import type { z } from 'zod';
import { UsageError } from '../errors.js';

/**
 * How a file is treated when it cannot be read back:
 *  - "config":   written by the user. A broken file is an error; it is never silently ignored.
 *  - "artifact": a reproducible result (estimate, plan). A broken file is an error, never guessed at.
 *  - "cache":    disposable. A broken file is ignored and simply recomputed.
 */
export type ArtifactKind = 'config' | 'artifact' | 'cache';

export interface ArtifactDef<T> {
  /** Schema name written into the file, e.g. "cm.plan". */
  name: string;
  /** Current schema version. Files with a higher version are refused, never guessed at. */
  version: number;
  kind: ArtifactKind;
  schema: z.ZodType<T>;
  /** migrations[n] converts data written at version n into version n + 1. */
  migrations?: Record<number, (data: unknown) => unknown>;
}

export type ReadResult<T> =
  | { status: 'missing' }
  | { status: 'ok'; data: T; version: number }
  | { status: 'migrated'; data: T; fromVersion: number; version: number }
  /** Only for kind "cache": the file existed but was unusable and should be recomputed. */
  | { status: 'ignored'; reason: string };

interface Envelope {
  schema: string;
  version: number;
  data: unknown;
}

export function formatIssues(error: z.ZodError, limit = 5): string {
  const shown = error.issues.slice(0, limit).map((issue) => {
    const where = issue.path.length > 0 ? issue.path.join('.') : '(root)';
    return `${where}: ${issue.message}`;
  });
  const more = error.issues.length > limit ? ` (+${error.issues.length - limit} more)` : '';
  return shown.join('; ') + more;
}

function isEnvelope(value: unknown): value is Envelope {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.schema === 'string' && Number.isInteger(v.version) && (v.version as number) >= 1 && 'data' in v;
}

/**
 * Reads and validates a versioned file, migrating older versions.
 * Unusable files follow the policy of `def.kind` (see ArtifactKind).
 */
export async function readArtifact<T>(def: ArtifactDef<T>, file: string): Promise<ReadResult<T>> {
  let raw: string;
  try {
    raw = await fs.readFile(file, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { status: 'missing' };
    throw error;
  }

  const unusable = (reason: string, hint?: string): ReadResult<T> => {
    if (def.kind === 'cache') return { status: 'ignored', reason };
    throw new UsageError(`Cannot use ${file}: ${reason}`, hint ?? `Fix or delete the file, then re-run.`);
  };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    return unusable(`not valid JSON (${(error as Error).message}).`);
  }

  if (!isEnvelope(parsed)) return unusable('missing schema/version header.');
  if (parsed.schema !== def.name) return unusable(`expected schema "${def.name}" but found "${parsed.schema}".`);

  if (parsed.version > def.version) {
    return unusable(
      `written by a newer Cloud-Meter (schema version ${parsed.version}; this build understands up to ${def.version}).`,
      'Upgrade Cloud-Meter to read this file.'
    );
  }

  let data = parsed.data;
  for (let version = parsed.version; version < def.version; version++) {
    const migrate = def.migrations?.[version];
    if (!migrate) return unusable(`no migration from schema version ${version} to ${version + 1}.`);
    try {
      data = migrate(data);
    } catch (error) {
      return unusable(`migration from version ${version} failed (${(error as Error).message}).`);
    }
  }

  const result = def.schema.safeParse(data);
  if (!result.success) return unusable(`invalid content (${formatIssues(result.error)}).`);

  return parsed.version === def.version
    ? { status: 'ok', data: result.data, version: def.version }
    : { status: 'migrated', data: result.data, fromVersion: parsed.version, version: def.version };
}

/**
 * Validates and writes a versioned file atomically (temp file + rename), so readers never see a
 * half-written file. Writing invalid data is a programming error and throws.
 */
export async function writeArtifact<T>(def: ArtifactDef<T>, file: string, data: T): Promise<void> {
  const result = def.schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Refusing to write invalid "${def.name}" artifact: ${formatIssues(result.error)}`);
  }

  const envelope: Envelope = { schema: def.name, version: def.version, data: result.data };
  const dir = path.dirname(file);
  await fs.mkdir(dir, { recursive: true });

  const tmp = path.join(dir, `.${path.basename(file)}.${randomBytes(4).toString('hex')}.tmp`);
  try {
    await fs.writeFile(tmp, JSON.stringify(envelope, null, 2) + '\n', 'utf-8');
    await fs.rename(tmp, file);
  } catch (error) {
    await fs.rm(tmp, { force: true });
    throw error;
  }
}
