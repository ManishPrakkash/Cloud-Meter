import chalk from 'chalk';
import Table from 'cli-table3';
import { runWorkloadInterview, type EstimateOptions } from '../core/interviewer.js';
import { getWorkloadV2Path } from '../core/paths.js';
import { resolveProjectDir } from '../core/validate.js';
import { writeWorkload } from '../core/workload-io.js';
import { loadConfig } from '../config/index.js';
import { UsageError } from '../errors.js';
import { writeArtifact } from '../persist/store.js';
import { determineAWSTopology } from '../pricing/aws-sizer.js';
import { calculateCost } from '../pricing/calculator.js';
import { printJsonEstimate } from '../reporting/formatter.js';
import { renderWorkload } from '../reporting/workload-report.js';
import { enforceBudgetGate } from '../analysis/budget.js';
import { ASSUMPTIONS_VERSION } from '../workload/defaults.js';
import { WORKLOAD_V2_DEF } from '../workload/store.js';

export async function runEstimateCommand(targetPath: string = '.', options: EstimateOptions = {}) {
  const absolutePath = resolveProjectDir(targetPath);

  // Fail fast on an invalid config: a broken budget guardrail must never look like a passing one.
  await loadConfig(absolutePath);

  if (!options.json) {
    console.log(chalk.blue.bold('\n💰 Cloud-Meter Cost Estimator'));
    console.log(chalk.gray(`Target: ${absolutePath}\n`));
  }

  const { legacy: workload, resolved } = await runWorkloadInterview(absolutePath, options);
  const resources = determineAWSTopology(workload);

  if (resources.length === 0) {
    throw new UsageError(
      'Nothing to estimate: no compute or database component was detected in this project.',
      'Check the path, or state the stack explicitly (e.g. --framework express --database postgres, or --sizing resource-based with SKUs).'
    );
  }

  const pricingResult = calculateCost(resources, workload.deploymentRegion);

  if (options.json) {
    printJsonEstimate(workload, pricingResult, resolved);
  } else {
    console.log(chalk.green.bold('\n✓ AWS Cost Estimate\n'));

    if (workload.sizingApproach === 'traffic-based') {
      console.log(chalk.gray(`Sizing:   Traffic-based (${workload.monthlyActiveUsers.toLocaleString()} MAU, ${resolved.model.trafficShape} traffic)`));
    } else {
      console.log(chalk.gray('Sizing:   Resource-based (explicit instance tiers)'));
    }

    if (pricingResult.isFallback) {
      console.log(chalk.yellow(`⚠ Prices for '${workload.deploymentRegion}' are not available yet; using us-east-1 prices as a stand-in. Real costs in this region will differ.\n`));
    }

    const table = new Table({
      head: [chalk.cyan('Component'), chalk.cyan('AWS SKU'), chalk.cyan('Est. Monthly Cost')],
      colWidths: [15, 45, 20],
      style: { head: [], border: ['gray'] },
    });

    for (let i = 0; i < resources.length; i++) {
      const res = resources[i];
      const costItem = pricingResult.items[i];
      const typeLabel = res.type === 'compute' ? '[ Compute ]' : '[ Database ]';
      table.push([typeLabel, costItem.description, `$${costItem.monthlyCost.toFixed(2)} / mo`]);
    }

    table.push([
      chalk.bold('TOTAL'),
      '',
      chalk.green.bold(`$${pricingResult.totalMonthlyCost.toFixed(2)} / mo`),
    ]);

    console.log(table.toString());
    console.log(renderWorkload(resolved));
    console.log(chalk.yellow('\n⚠ Sizing still uses simple user-count tiers: the workload above is recorded but does not size resources yet.'));
    console.log(chalk.yellow('⚠ Compute and database only. Load balancer, NAT gateway, storage, logging and data transfer are NOT included yet.'));
    console.log(chalk.gray('* Baseline estimate; actual costs vary with traffic, storage growth and AWS pricing updates.\n'));
  }

  // Gate before persisting: a workload that fails the budget must not silently feed `generate`.
  await enforceBudgetGate(absolutePath, pricingResult);

  const savedTo = await writeWorkload(absolutePath, workload);
  await writeArtifact(WORKLOAD_V2_DEF, getWorkloadV2Path(absolutePath), {
    model: resolved.model,
    assumptions: resolved.assumptions,
    assumptionsVersion: ASSUMPTIONS_VERSION,
    confidence: resolved.confidence,
    sanity: resolved.sanity,
  });

  if (!options.json) {
    console.log(chalk.gray(`💾 Workload model saved to ${savedTo}\n`));
  }
}
