import fs from 'node:fs/promises';
import path from 'node:path';
import { ConfigError } from '../errors.js';

export interface CloudMeterConfig {
  /** Maximum allowed estimated monthly cost in USD. 0 means "no spend allowed". */
  maxMonthlyBudget?: number;
}

export const CONFIG_FILE = 'cloud-meter.config.json';

/**
 * Loads <project>/cloud-meter.config.json.
 * A missing file is fine (empty config). A present-but-invalid file is an error:
 * a broken guardrail must never look like a passing one.
 */
export async function loadConfig(targetPath: string): Promise<CloudMeterConfig> {
  const configPath = path.resolve(targetPath, CONFIG_FILE);

  let raw: string;
  try {
    raw = await fs.readFile(configPath, 'utf-8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
    throw new ConfigError(`Cannot read ${configPath}: ${(error as Error).message}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new ConfigError(
      `Invalid JSON in ${configPath}: ${(error as Error).message}`,
      'Fix the file or delete it. Budget checks are not applied while the config is invalid.'
    );
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new ConfigError(`${configPath} must contain a JSON object.`);
  }

  const config: CloudMeterConfig = {};
  const budget = (parsed as Record<string, unknown>).maxMonthlyBudget;
  if (budget !== undefined) {
    if (typeof budget !== 'number' || !Number.isFinite(budget) || budget < 0) {
      throw new ConfigError(
        `"maxMonthlyBudget" in ${configPath} must be a non-negative number (got ${JSON.stringify(budget)}).`,
        'Example: { "maxMonthlyBudget": 150 }'
      );
    }
    config.maxMonthlyBudget = budget;
  }

  return config;
}
