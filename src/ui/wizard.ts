import { select, input, confirm } from './prompts.js';
import { isCtrlC, isEsc } from './interrupt.js';
import { isCliError } from '../errors.js';
import { printWelcomeScreen } from './welcome.js';

import { runScanCommand } from '../commands/scan.js';
import { runEstimateCommand } from '../commands/estimate.js';
import { runGenerateCommand } from '../commands/generate.js';
import { runAnalyzeCommand } from '../commands/analyze.js';
import chalk from 'chalk';

export async function runInteractiveWizard() {
  printWelcomeScreen();

  while (true) {
    let inSubFlow = false;

    try {
      const action = await select({
        message: 'What would you like to do?  (Esc: back/exit, Ctrl+C: quit)',
        choices: [
          { value: 'scan', name: 'Scan Codebase Architecture (Evidence & Confidence)' },
          { value: 'analyze', name: 'Runtime What-If Simulator (measures a local process, simulates load)' },
          { value: 'estimate', name: 'Static Codebase Analysis (Estimation)' },
          { value: 'generate', name: 'Generate IaC (Terraform)' },
          { value: 'full', name: 'Full Static Pipeline (Estimate -> Generate)' },
          { value: 'exit', name: 'Exit' }
        ]
      });

      if (action === 'exit') {
        return;
      }

      inSubFlow = true;

      if (action === 'scan') {
        const targetPath = await input({
          message: 'Enter the path to your codebase:',
          default: '.'
        });
        const explain = await confirm({
          message: 'Show file-by-file evidence for each detection?',
          default: false
        });
        await runScanCommand(targetPath, { explain });
        break;
      }
      else if (action === 'analyze') {
        const url = await input({
          message: 'Enter the local target URL:',
          default: 'http://localhost:3000'
        });
        const headroomStr = await input({
          message: 'Enter safety headroom buffer percentage:',
          default: '20'
        });

        await runAnalyzeCommand(url, { headroom: headroomStr });
        break;
      }
      else if (action === 'estimate') {
        const targetPath = await input({
          message: 'Enter the path to your codebase:',
          default: '.'
        });
        await runEstimateCommand(targetPath, {});
        break;
      }
      else if (action === 'generate') {
        const targetPath = await input({
          message: 'Enter the path to your codebase:',
          default: '.'
        });
        await runGenerateCommand(targetPath, {});
        break;
      }
      else if (action === 'full') {
        const targetPath = await input({
          message: 'Enter the path to your codebase:',
          default: '.'
        });
        await runEstimateCommand(targetPath, {});
        console.log(chalk.cyan.bold('\n--- Transitioning to IaC Generation ---'));
        await runGenerateCommand(targetPath, {});
        break;
      }

    } catch (error) {
      if (isCtrlC(error)) {
        console.log(chalk.yellow('\nExiting Cloud-Meter.'));
        process.exit(130);
      }

      if (isEsc(error)) {
        if (!inSubFlow) {
          console.log(chalk.yellow('\nExiting Cloud-Meter.'));
          process.exit(0);
        }
        console.log(chalk.yellow('\nCancelled. Back to main menu.\n'));
        continue;
      }

      if (isCliError(error)) {
        // Expected problem (bad path, bad input, budget gate...): explain it and let the user try again.
        console.error(chalk.red(`\nError: ${error.message}`));
        if (error.hint) console.error(chalk.gray(error.hint));
        console.log('');
        continue;
      }

      console.error(chalk.red(`\nUnexpected error: ${error instanceof Error ? error.message : String(error)}`));
      if (process.env.CLOUD_METER_DEBUG && error instanceof Error && error.stack) {
        console.error(chalk.gray(error.stack));
      }
      process.exit(3);
    }
  }
}
