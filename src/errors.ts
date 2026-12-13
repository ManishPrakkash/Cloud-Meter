/** Process exit codes. Keep in sync with the README and AUDIT plan. */
export const EXIT = {
  OK: 0,
  /** A policy gate failed (e.g. budget exceeded). */
  GATE: 1,
  /** Bad flags, bad input, bad config, missing prerequisites. */
  USAGE: 2,
  /** Unexpected internal failure. */
  INTERNAL: 3,
  /** Pricing data unavailable or region/SKU unsupported. */
  PRICING: 4,
  /** Interrupted by the user (Ctrl+C). */
  SIGINT: 130,
} as const;

/** An error whose message is meant for the user, with a stable exit code. */
export class CliError extends Error {
  constructor(
    message: string,
    public readonly exitCode: number,
    public readonly hint?: string
  ) {
    super(message);
    this.name = new.target.name;
  }
}

/** Invalid flag value, invalid input, or an unmet prerequisite. */
export class UsageError extends CliError {
  constructor(message: string, hint?: string) {
    super(message, EXIT.USAGE, hint);
  }
}

/** Invalid or unreadable configuration file. */
export class ConfigError extends CliError {
  constructor(message: string, hint?: string) {
    super(message, EXIT.USAGE, hint);
  }
}

/** A policy gate (budget, etc.) failed. Not a crash: the tool worked and said "no". */
export class GateError extends CliError {
  constructor(message: string, hint?: string) {
    super(message, EXIT.GATE, hint);
  }
}

/** Pricing snapshot/cache/API failure or unsupported region/SKU. */
export class PricingError extends CliError {
  constructor(message: string, hint?: string) {
    super(message, EXIT.PRICING, hint);
  }
}

export function isCliError(err: unknown): err is CliError {
  return err instanceof CliError;
}
