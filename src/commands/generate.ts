import fs from 'fs-extra';
import path from 'node:path';
import chalk from 'chalk';
import { confirm } from '../ui/prompts.js';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'url';
import { IaCCompiler } from '../iac/compiler.js';
import { UsageError } from '../errors.js';
import { resolveProjectDir } from '../core/validate.js';
import { readWorkload } from '../core/workload-io.js';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export interface GenerateOptions {
  force?: boolean;
}

function isInteractive(): boolean {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY);
}

async function runTerraform(args: string[], cwd: string): Promise<{ ok: boolean; missing: boolean; output: string }> {
  try {
    const { stdout, stderr } = await execFileAsync('terraform', args, { cwd, timeout: 120_000 });
    return { ok: true, missing: false, output: `${stdout}${stderr}` };
  } catch (error) {
    const err = error as NodeJS.ErrnoException & { stdout?: string; stderr?: string };
    if (err.code === 'ENOENT') return { ok: false, missing: true, output: '' };
    return { ok: false, missing: false, output: `${err.stdout ?? ''}${err.stderr ?? ''}` || err.message };
  }
}

export async function runGenerateCommand(targetPath: string = '.', options: GenerateOptions = {}) {
  const absolutePath = resolveProjectDir(targetPath);
  const outDir = path.join(absolutePath, 'cloud-meter-out', 'terraform');

  // 1. Read + validate the workload profile (untrusted input from disk)
  const workload = await readWorkload(absolutePath);

  // 2. Destructive change protection
  if (await fs.pathExists(outDir)) {
    if (options.force) {
      console.log(chalk.yellow(`\n⚠ Overwriting generated files in ${outDir} (--force).`));
    } else if (!isInteractive()) {
      throw new UsageError(
        `Output directory already exists: ${outDir}`,
        'Re-run with --force to overwrite the generated files (non-interactive shells cannot ask).'
      );
    } else {
      console.log(chalk.yellow(`\n⚠ Warning: Directory already exists at ${outDir}`));
      const proceed = await confirm({
        message: 'Overwrite the generated Terraform files? (other files in that folder are kept)',
        default: false,
      });

      if (!proceed) {
        console.log(chalk.gray('Generation aborted.'));
        return;
      }
    }
  }

  // 3. Compile IaC (atomic: nothing is published unless every template rendered)
  const templatesDir = path.resolve(__dirname, '..', 'iac', 'templates');
  const compiler = new IaCCompiler(templatesDir);

  console.log(chalk.blue('\nGenerating Terraform templates...'));
  const files = await compiler.compileTo(workload, outDir);
  console.log(chalk.green('✓ Terraform files generated successfully.\n'));

  console.log(chalk.cyan('📁 cloud-meter-out/terraform/'));
  files.forEach((f) => console.log(chalk.cyan(`  ├── ${f}`)));
  console.log('');

  // 4. Optional validation with the Terraform CLI
  const fmt = await runTerraform(['fmt'], outDir);
  if (fmt.missing) {
    console.log(chalk.yellow('⚠ Terraform CLI not found. Skipped formatting and validation; files were generated.'));
  } else {
    console.log(chalk.blue('Running Terraform validation...'));
    const validate = await runTerraform(['validate', '-no-color'], outDir);
    if (validate.ok) {
      console.log(chalk.green('✓ Terraform configuration is valid.'));
    } else if (/terraform init/i.test(validate.output)) {
      console.log(chalk.yellow('⚠ Validation needs providers: run `terraform init` in the output folder, then `terraform validate`.'));
    } else {
      console.log(chalk.red('✗ terraform validate reported problems:'));
      console.log(chalk.red(validate.output.trim()));
    }
  }

  console.log(chalk.green.bold('\nNext steps:'));
  console.log('  cd cloud-meter-out/terraform');
  console.log('  terraform init');
  console.log('  terraform plan\n');
  console.log(chalk.gray('The container image is a placeholder: set your own image before applying.\n'));
}
