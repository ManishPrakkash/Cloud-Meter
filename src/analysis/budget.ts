import { loadConfig } from '../config/index.js';
import { GateError } from '../errors.js';
import type { PricingResult } from '../pricing/calculator.js';

/** Throws GateError (exit code 1) when the estimate exceeds the configured budget. */
export async function enforceBudgetGate(targetPath: string, pricingResult: PricingResult): Promise<void> {
  const config = await loadConfig(targetPath);

  if (config.maxMonthlyBudget === undefined) return;

  if (pricingResult.totalMonthlyCost > config.maxMonthlyBudget) {
    throw new GateError(
      `BUDGET EXCEEDED: Estimated cost ($${pricingResult.totalMonthlyCost.toFixed(2)}) exceeds your configured maxMonthlyBudget ($${config.maxMonthlyBudget.toFixed(2)}).`,
      'Lower the traffic/tier assumptions or raise maxMonthlyBudget in cloud-meter.config.json.'
    );
  }
}
