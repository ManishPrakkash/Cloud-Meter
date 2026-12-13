import chalk from 'chalk';
import path from 'node:path';
import gradient from 'gradient-string';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getVersion(): string {
  try {
    const pkgPath = path.resolve(__dirname, '../../package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
    return pkg.version || '0.1.0';
  } catch {
    return '0.1.0';
  }
}

export function printWelcomeScreen() {
  const version = getVersion();
  const cwd = process.cwd();
  
  // Box Drawing Characters
  const T = chalk.dim('─');
  const TL = chalk.dim('╭');
  const TR = chalk.dim('╮');
  const BL = chalk.dim('╰');
  const BR = chalk.dim('╯');
  const V = chalk.dim('│');
  const TM = chalk.dim('┬');
  const BM = chalk.dim('┴');
  const LM = chalk.dim('├');
  const RM = chalk.dim('┤');

  // Colors
  const accent = chalk.cyan;
  const highlight = chalk.white.bold;
  const muted = chalk.dim;
  const gradientTitle = gradient(['#00c6ff', '#0072ff']);

  const cloudArt = [
    "      _.-^^---....,,--       ",
    "  _--                  --_   ",
    " <                        >) ",
    " |                         | ",
    "  \\._                   _./  ",
    "     ```--. . , ; .--'''     "
  ];

  const leftWidth = 46;
  const rightWidth = 60;
  
  const pad = (str: string, len: number) => {
    // strip ansi to calculate true length
    const trueLen = str.replace(/\x1b\[[0-9;]*m/g, '').length;
    return str + ' '.repeat(Math.max(0, len - trueLen));
  };

  const center = (str: string, len: number) => {
    const trueLen = str.replace(/\x1b\[[0-9;]*m/g, '').length;
    const padding = Math.max(0, len - trueLen);
    const leftPad = Math.floor(padding / 2);
    const rightPad = padding - leftPad;
    return ' '.repeat(leftPad) + str + ' '.repeat(rightPad);
  };

  console.log('');
  
  // Header
  const titleStr = gradientTitle(`Cloud-Meter v${version}`);
  console.log(`${TL}${T} ${titleStr} ${T.repeat(leftWidth - 18)}${TM}${T.repeat(rightWidth)}${TR}`);
  
  // Row 1
  console.log(`${V}${pad('', leftWidth)}${V}${pad(chalk.hex('#FF9D00').bold(' Tips for getting started'), rightWidth)}${V}`);
  
  // Row 2
  console.log(`${V}${pad(center(highlight('Welcome to Cloud-Meter!'), leftWidth), leftWidth)}${V}${pad(' Run ' + chalk.white('cloud-meter scan .') + ' to inspect your codebase', rightWidth)}${V}`);
  
  // Row 3
  console.log(`${V}${pad('', leftWidth)}${V}${pad(' Run ' + chalk.white('cloud-meter estimate .') + ' to estimate AWS costs', rightWidth)}${V}`);
  console.log(`${V}${pad('', leftWidth)}${V}${pad(' Run ' + chalk.white('cloud-meter generate .') + ' to generate Terraform', rightWidth)}${V}`);
  console.log(`${V}${pad('', leftWidth)}${V}${pad(' Run ' + chalk.white('cloud-meter analyze <url>') + ' for runtime simulation', rightWidth)}${V}`);
  
  // Row 4 (Cloud Art starts)
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[0]), leftWidth), leftWidth)}${V}${pad(muted(' Note: Your generated IaC will be in cloud-meter-out/'), rightWidth)}${V}`);
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[1]), leftWidth), leftWidth)}${LM}${T.repeat(rightWidth)}${RM}`);
  
  // Row 5
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[2]), leftWidth), leftWidth)}${V}${pad(chalk.hex('#FF9D00').bold(' What\'s new'), rightWidth)}${V}`);
  
  // Row 6
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[3]), leftWidth), leftWidth)}${V}${pad(' Headless execution via ' + chalk.white('--ci') + ' is now fully supported.', rightWidth)}${V}`);
  
  // Row 7
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[4]), leftWidth), leftWidth)}${V}${pad(' Set ' + chalk.white('maxMonthlyBudget') + ' in cloud-meter.config.json', rightWidth)}${V}`);
  
  // Row 8
  console.log(`${V}${pad(center(chalk.cyan(cloudArt[5]), leftWidth), leftWidth)}${V}${pad(' to enforce financial guardrails in CI/CD pipelines.', rightWidth)}${V}`);
  
  // Row 9 (Footer stats)
  console.log(`${V}${pad('', leftWidth)}${V}${pad('', rightWidth)}${V}`);
  console.log(`${V}${pad(' ' + muted('Workspace:') + ' ' + cwd.slice(0, 32), leftWidth)}${V}${pad('', rightWidth)}${V}`);
  
  // Bottom Border
  console.log(`${BL}${T.repeat(leftWidth)}${BM}${T.repeat(rightWidth)}${BR}`);
  console.log('');
  console.log(`${V} ${muted('Usage: cloud-meter <command> [options]')}`);
  console.log('');
}
