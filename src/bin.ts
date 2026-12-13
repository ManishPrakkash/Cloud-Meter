#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";

import { EXIT, isCliError } from "./errors.js";
import { isCtrlC, isEsc } from "./ui/interrupt.js";

/** Single place where errors become messages and exit codes. */
function handleCommandError(err: unknown): never {
  if (isCtrlC(err)) {
    console.error(chalk.yellow("\nCancelled (Ctrl+C)."));
    process.exit(EXIT.SIGINT);
  }
  if (isEsc(err)) {
    console.error(chalk.yellow("\nCancelled (Esc)."));
    process.exit(EXIT.OK);
  }
  if (isCliError(err)) {
    console.error(chalk.red(`\nError: ${err.message}`));
    if (err.hint) console.error(chalk.gray(err.hint));
    process.exit(err.exitCode);
  }

  const message = err instanceof Error ? err.message : String(err);
  console.error(chalk.red(`\nUnexpected error: ${message}`));
  if (process.env.CLOUD_METER_DEBUG && err instanceof Error && err.stack) {
    console.error(chalk.gray(err.stack));
  } else {
    console.error(chalk.gray("Set CLOUD_METER_DEBUG=1 for a stack trace."));
  }
  process.exit(EXIT.INTERNAL);
}

const program = new Command();

program
  .name("cloud-meter")
  .description("Cloud-Meter: AI-Assisted Infrastructure Estimator and IaC Generator")
  .version("0.1.1", "-v, --version", "Show version number")
  .exitOverride((err) => {
    // Commander already printed its own message; map its exit codes onto ours.
    if (err.code === "commander.helpDisplayed" || err.code === "commander.version" || err.code === "commander.help") {
      process.exit(EXIT.OK);
    }
    process.exit(EXIT.USAGE);
  });

program
  .command("estimate [path]")
  .description("Estimate AWS infrastructure costs from a codebase")
  .option("--ci", "Non-interactive mode (no prompts; flags only)")
  .option("--mau <number>", "Monthly active users, e.g. 50000 or 50k")
  .option("--requests-per-user <number>", "API requests per active user per day (a documented default is used if not given)")
  .option("--shape <shape>", "Traffic shape: steady, business-hours or spiky")
  .option("--pattern <pattern>", "Older spelling of --shape: steady or spikey")
  .option("--tier <tier>", "Availability: development, production, high-availability or mission-critical")
  .option("--workload <file>", "Expert mode: read the workload (values or low/expected/high ranges) from a JSON file")
  .option("--detailed", "Ask the additional questions (response size, CDN, database size, uploads, jobs)")
  .option("--infer", "Ask nothing: use documented defaults for everything not given")
  .option("--allow-extreme", "Downgrade implausibly-large input errors to warnings")
  .option("--region <region>", "AWS region, e.g. us-east-1")
  .option("--json", "Print the result as JSON on stdout")
  .option("--framework <framework>", "Override detected framework (express, nextjs, nestjs, fastify, koa, hono, unknown)")
  .option("--orm <orm>", "Override detected ORM (prisma, drizzle, kysely, typeorm, sequelize, none)")
  .option("--database <database>", "Override detected database (postgres, mysql, mongodb, sqlite, unknown)")
  .option("--provider <provider>", "Target cloud provider (only aws is supported)")
  .option("--sizing <approach>", "Sizing approach: traffic-based (default) or resource-based")
  .option("--compute-sku <sku>", "Explicit compute SKU for resource-based sizing")
  .option("--db-sku <sku>", "Explicit database SKU for resource-based sizing")
  .action(async (targetPath, options) => {
    try {
      const { runEstimateCommand } = await import("./commands/estimate.js");
      await runEstimateCommand(targetPath || ".", {
        ci: options.ci,
        mau: options.mau,
        requestsPerUser: options.requestsPerUser,
        shape: options.shape,
        pattern: options.pattern,
        tier: options.tier,
        workloadFile: options.workload,
        detailed: options.detailed,
        infer: options.infer,
        allowExtreme: options.allowExtreme,
        region: options.region,
        json: options.json,
        framework: options.framework,
        orm: options.orm,
        database: options.database,
        provider: options.provider,
        sizing: options.sizing,
        computeSku: options.computeSku,
        dbSku: options.dbSku,
      });
    } catch (err) {
      handleCommandError(err);
    }
  });

program
  .command("scan [path]")
  .description("Show what Cloud-Meter detects in a codebase (services, data stores, queues) and the evidence for each")
  .option("--json", "Print the full architecture model as JSON on stdout")
  .option("--explain", "List the evidence (file, line, method) behind every detection")
  .option("--no-cache", "Ignore and do not update .cloud-meter/cache/scan.json")
  .action(async (targetPath, options) => {
    try {
      const { runScanCommand } = await import("./commands/scan.js");
      await runScanCommand(targetPath || ".", { json: options.json, explain: options.explain, cache: options.cache });
    } catch (err) {
      handleCommandError(err);
    }
  });

program
  .command("analyze <url>")
  .description("What-if runtime simulator: measures a local process and models load (no requests are sent)")
  .option("--pid <pid>", "Explicitly specify the PID to monitor if discovery fails")
  .option("--headroom <percent>", "Safety buffer percentage for capacity calculation", "20")
  .action(async (url, options) => {
    try {
      const { runAnalyzeCommand } = await import("./commands/analyze.js");
      await runAnalyzeCommand(url, options);
    } catch (err) {
      handleCommandError(err);
    }
  });

program
  .command("generate [path]")
  .description("Generate Terraform from the workload profile saved by `estimate`")
  .option("--force", "Overwrite existing generated files without asking (required in non-interactive shells)")
  .action(async (targetPath, options) => {
    try {
      const { runGenerateCommand } = await import("./commands/generate.js");
      await runGenerateCommand(targetPath || ".", {
        force: options.force,
      });
    } catch (err) {
      handleCommandError(err);
    }
  });

const pricingCmd = program
  .command("pricing")
  .description("Inspect or refresh the offline AWS pricing catalog");

pricingCmd
  .command("status")
  .description("Show active pricing snapshot/cache source, age, and supported regions")
  .option("--json", "Print status as JSON on stdout")
  .action(async (options) => {
    try {
      const { runPricingStatusCommand } = await import("./commands/pricing.js");
      await runPricingStatusCommand({ json: options.json });
    } catch (err) {
      handleCommandError(err);
    }
  });

pricingCmd
  .command("list")
  .description("List normalized AWS price lines from the local catalog")
  .option("--region <region>", "Filter by AWS region, e.g. us-east-1")
  .option("--service <services>", "Filter by service (comma-separated, e.g. fargate,rds,alb)")
  .option("--json", "Print price lines as JSON on stdout")
  .action(async (options) => {
    try {
      const { runPricingListCommand } = await import("./commands/pricing.js");
      await runPricingListCommand({ region: options.region, service: options.service, json: options.json });
    } catch (err) {
      handleCommandError(err);
    }
  });

pricingCmd
  .command("update")
  .description("Download fresh AWS Bulk Price List rates into the local cache")
  .option("--region <regions>", "Comma-separated AWS regions to fetch")
  .option("--service <services>", "Comma-separated services to fetch")
  .option("--include-nat", "Also stream AmazonEC2 bulk CSVs to refresh NAT Gateway rates (large download)")
  .option("--json", "Print update summary as JSON on stdout")
  .action(async (options) => {
    try {
      const { runPricingUpdateCommand } = await import("./commands/pricing.js");
      await runPricingUpdateCommand({
        region: options.region,
        service: options.service,
        includeNat: options.includeNat,
        json: options.json,
      });
    } catch (err) {
      handleCommandError(err);
    }
  });

if (process.argv.length <= 2) {
  import("./ui/wizard.js").then(({ runInteractiveWizard }) => {
    return runInteractiveWizard();
  }).catch(handleCommandError);
} else {
  program.parseAsync(process.argv).catch(handleCommandError);
}
