import logUpdate from 'log-update';
import chalk from 'chalk';
import * as asciichart from 'asciichart';
import readline from 'node:readline';
import { EC2InstanceSpec } from '../pricing/data/ec2-catalog.js';

export interface DashboardState {
  targetUrl: string;
  pid: number;
  durationSecs: number;

  // Traffic
  targetRps: number;
  actualRps: number;
  successRate: number;
  activeRequests: number;
  totalRequests: number;

  // Latency
  latencyAvg: number;
  latencyP50: number;
  latencyP95: number;
  latencyP99: number;

  // Resources (Simulated)
  cpuAvg: number;
  cpuPeak: number;
  ramAvg: number;
  ramPeak: number;
  
  // History for charts
  ramHistoryMB: number[];

  // Recommendation
  safetyBufferPercent: number;
  requiredRamGiB: number;
  requiredVCPU: number;
  recommendation: EC2InstanceSpec | null;
}

function formatMemory(mb: number): string {
  if (mb < 1024) {
    return `${mb.toFixed(0)} MB`;
  }
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}

export class RuntimeDashboard {
  private isRawModeEnabled = false;

  constructor(
    private readonly onRpsChange: (delta: number) => void,
    private readonly onExit: () => void
  ) {}

  public start() {
    this.setupKeyboard();
  }

  public stop() {
    this.restoreTerminal();
  }

  private setupKeyboard() {
    if (process.stdin.isTTY) {
      readline.emitKeypressEvents(process.stdin);
      process.stdin.setRawMode(true);
      this.isRawModeEnabled = true;

      process.stdin.on('keypress', (str, key) => {
        if ((key.ctrl && key.name === 'c') || key.name === 'escape' || key.name === 'q') {
          this.onExit();
        } else if (key.name === 'up' || key.name === 'right') {
          this.onRpsChange(10);
        } else if (key.name === 'down' || key.name === 'left') {
          this.onRpsChange(-10);
        }
      });
    }
  }

  private restoreTerminal() {
    if (this.isRawModeEnabled) {
      process.stdin.setRawMode(false);
    }
    process.stdin.removeAllListeners('keypress');
    process.stdin.pause();
    logUpdate.clear();
  }

  public render(state: DashboardState) {
    const termWidth = process.stdout.columns || 80;

    let chartStr = '';
    if (state.ramHistoryMB.length > 0) {
      const data = state.ramHistoryMB.length === 1 
        ? [state.ramHistoryMB[0], state.ramHistoryMB[0]] 
        : state.ramHistoryMB;
      
      const chartWidth = Math.max(20, termWidth - 15);
      
      // Determine color based on saturation (fake thresholds for cool UI)
      const maxRam = Math.max(...data);
      let chartColor = asciichart.green;
      if (maxRam > 512) chartColor = asciichart.yellow;
      if (maxRam > 1024) chartColor = asciichart.red;
      if (maxRam > 2048) chartColor = asciichart.magenta;

      chartStr = asciichart.plot(data, {
        height: 5,
        colors: [chartColor]
      });
    } else {
      chartStr = chalk.gray('Calibrating simulation model...');
    }

    const rec = state.recommendation;
    const recStr = rec 
      ? chalk.bold.green(rec.instanceType) + ` (${rec.vCPU} vCPU, ${rec.memoryGiB.toFixed(1)} GiB)`
      : chalk.yellow('Calculating...');

    const costStr = rec
      ? `$${rec.pricing.hourlyUSD.toFixed(3)}/hr | $${rec.pricing.monthlyUSD.toFixed(2)}/mo`
      : chalk.gray('---');

    const output = `
${chalk.bgMagenta.white.bold('========================================================================')}
${chalk.bold('CLOUD-METER · WHAT-IF RUNTIME SIMULATOR ')} ${chalk.bgYellow.black(' SIMULATED LOAD, NOT A LOAD TEST ')}
${chalk.bgMagenta.white.bold('========================================================================')}

${chalk.gray('TARGET')}       ${chalk.cyan(state.targetUrl)}
${chalk.gray('PID')}          ${state.pid}
${chalk.gray('STATUS')}       Simulating (${state.durationSecs.toFixed(1)}s)

${chalk.magenta('------------------------------------------------------------------------')}
${chalk.bold.magenta('SIMULATED TELEMETRY')} ${chalk.gray('(CPU/RAM measured from the process; traffic and latency are modelled, no requests are sent)')}
${chalk.magenta('------------------------------------------------------------------------')}

${chalk.bold('VIRTUAL TRAFFIC')}
Target RPS             ${chalk.yellow(state.targetRps.toString())}
Simulated RPS          ${chalk.green(state.actualRps.toFixed(1))}
Success Rate           ${chalk.green(state.successRate.toFixed(1) + '%')}
Total Requests         ${state.totalRequests}

${chalk.bold('PROJECTED LATENCY')}
Average                ${state.latencyAvg.toFixed(1)} ms
P50                    ${state.latencyP50.toFixed(1)} ms
P95                    ${chalk.yellow(state.latencyP95.toFixed(1))} ms
P99                    ${chalk.red(state.latencyP99.toFixed(1))} ms

${chalk.bold('SIMULATED AWS RESOURCES')}
CPU Average            ${chalk.cyan(state.cpuAvg.toFixed(1) + '%')}
CPU Peak               ${chalk.bold.cyan(state.cpuPeak.toFixed(1) + '%')}
RAM Average            ${chalk.cyan(formatMemory(state.ramAvg))}
RAM Peak               ${chalk.bold.cyan(formatMemory(state.ramPeak))}

${chalk.magenta('------------------------------------------------------------------------')}
${chalk.bold.magenta('SIMULATED RAM USAGE · MB')}
${chalk.magenta('------------------------------------------------------------------------')}
${chartStr}

${chalk.magenta('------------------------------------------------------------------------')}
${chalk.bold.magenta('INSTANCE RECOMMENDATION')}
${chalk.magenta('------------------------------------------------------------------------')}

${chalk.bold('REQUIRED COMPUTE (with ' + state.safetyBufferPercent + '% Headroom)')}
Memory                 > ${state.requiredRamGiB.toFixed(2)} GiB
Compute                > ${state.requiredVCPU} vCPU

${chalk.bold('RECOMMENDED')}
AWS EC2                ${recStr}
Pricing                ${chalk.bold.green(costStr)}

${chalk.gray('========================================================================')}
${chalk.yellow('▲ ▼ / ◀ ▶')}    ${chalk.white('Adjust Virtual Target RPS ±10')}
${chalk.red('Ctrl+C / Esc / q')}  ${chalk.white('Stop Simulator & View Final Report')}
${chalk.gray('========================================================================')}
`;

    logUpdate(output);
  }

  public renderFinalSummary(state: DashboardState) {
    const rec = state.recommendation;
    const recStr = rec ? rec.instanceType : 'Unknown';
    const costStr = rec ? `$${rec.pricing.monthlyUSD.toFixed(2)}` : 'Unknown';

    const output = `
${chalk.bold.green('CLOUD-METER MATHEMATICAL SIMULATION COMPLETE')}

${chalk.gray('Target')}
${state.targetUrl}

${chalk.gray('Duration')}
${state.durationSecs.toFixed(1)} seconds

${chalk.gray('Virtual Traffic')}
Target Peak              ${state.targetRps} RPS
Actual Average           ${state.actualRps.toFixed(1)} RPS
Total Requests           ${state.totalRequests}
Success Rate             ${state.successRate.toFixed(1)}%

${chalk.gray('Projected Latency')}
Average                  ${state.latencyAvg.toFixed(1)} ms
P95                      ${state.latencyP95.toFixed(1)} ms
P99                      ${state.latencyP99.toFixed(1)} ms

${chalk.gray('Projected AWS Resources')}
Peak RAM                 ${formatMemory(state.ramPeak)}
Peak CPU                 ${state.cpuPeak.toFixed(1)}%

${chalk.gray('Recommendation')}
AWS EC2                  ${chalk.bold.green(recStr)}
Estimated Monthly        ${chalk.bold.green(costStr)}

${chalk.gray('Note')}
${chalk.yellow('Traffic, latency and success rate above are modelled, not measured. Validate with a real load test before sizing production.')}
Report saved to .cloud-meter/runtime-report.json
`;
    console.log(output);
  }
}
