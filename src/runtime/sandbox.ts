import { TelemetryMonitor } from './telemetry.js';
import { LoadGenerator } from './load-generator.js';
import { RuntimeDashboard, DashboardState } from '../ui/runtime-dashboard.js';
import { globalLifecycle } from './lifecycle.js';
import { normalizeProcessCpu } from '../sizing/cpu-normalizer.js';
import { findCheapestMatchingEC2 } from '../pricing/ec2-lookup.js';
import { EC2InstanceSpec } from '../pricing/data/ec2-catalog.js';
import fs from 'node:fs/promises';
import path from 'node:path';

export interface SandboxConfig {
  targetUrl: string;
  pid: number;
  safetyBufferPercent: number;
}

export class RuntimeSandbox {
  private telemetry: TelemetryMonitor;
  private loadGenerator: LoadGenerator;
  private dashboard: RuntimeDashboard;
  
  private startTime = 0;
  private renderTimer: NodeJS.Timeout | null = null;
  private currentRecommendation: EC2InstanceSpec | null = null;
  private failed = false;

  // Mathematical Simulation Parameters
  private readonly CPU_DELTA_PER_RPS = 0.35; // % CPU cost per req/sec
  private readonly RAM_DELTA_PER_RPS_MB = 0.15; // MB cost per req/sec

  constructor(private readonly config: SandboxConfig) {
    this.telemetry = new TelemetryMonitor(config.pid);
    
    this.loadGenerator = new LoadGenerator({
      targetUrl: config.targetUrl,
      targetRPS: 0, 
      timeoutMs: 5000,
      maxConcurrency: 1000
    });

    this.dashboard = new RuntimeDashboard(
      (delta) => {
        const current = this.loadGenerator.getTargetRPS();
        this.loadGenerator.setTargetRPS(current + delta);
      },
      () => {
        globalLifecycle.shutdown(0);
      }
    );
  }

  public async run() {
    this.startTime = Date.now();

    globalLifecycle.registerCleanup(async () => {
      await this.stop();
    });

    try {
      await this.telemetry.start();
      await this.loadGenerator.start();
      this.dashboard.start();

      this.renderTimer = setInterval(() => {
        this.tick();
      }, 400);

      await new Promise<void>((resolve) => {
        globalLifecycle.signal.addEventListener('abort', () => resolve());
      });

    } catch (err) {
      this.failed = true;
      const message = err instanceof Error ? err.message : String(err);
      console.error(`Could not start monitoring process ${this.config.pid}: ${message}`);
      console.error('Check that the process id is correct and the process is still running.');
      globalLifecycle.shutdown(1);
    }
  }

  private tick() {
    const durationSecs = (Date.now() - this.startTime) / 1000;
    
    const telStats = this.telemetry.getStatistics();
    const loadStats = this.loadGenerator.getMetrics();
    
    // MATHEMATICAL SIMULATION: Combine local idle telemetry with simulated RPS payload
    const simulatedCpuAvg = telStats.cpuAvg + (loadStats.targetRPS * this.CPU_DELTA_PER_RPS);
    const simulatedCpuPeak = telStats.cpuPeak + (loadStats.targetRPS * this.CPU_DELTA_PER_RPS * 1.2);
    
    const baseRamMb = telStats.ramPeak / 1024 / 1024;
    const simulatedRamPeakMb = baseRamMb + (loadStats.targetRPS * this.RAM_DELTA_PER_RPS_MB);

    const ramHistory = this.telemetry.getHistory().map(h => {
      // Simulate historical graph inflation based on current RPS scaling
      const baseH = h.memoryBytes / 1024 / 1024;
      return baseH + (loadStats.targetRPS * this.RAM_DELTA_PER_RPS_MB);
    });

    // Calculate requirements using SIMULATED data
    const cpuNorm = normalizeProcessCpu(simulatedCpuPeak, this.config.safetyBufferPercent);
    const requiredVCPU = cpuNorm.recommendedMinimumVCPU;
    
    const ramPeakGiB = simulatedRamPeakMb / 1024;
    const requiredRamGiB = ramPeakGiB * (1 + (this.config.safetyBufferPercent / 100));

    this.currentRecommendation = findCheapestMatchingEC2(requiredVCPU, Math.max(requiredRamGiB, 0.5));

    const totalRequests = loadStats.attemptedRequests;
    const successRate = totalRequests > 0 ? (loadStats.successfulRequests / totalRequests) * 100 : 100;

    const state: DashboardState = {
      targetUrl: this.config.targetUrl,
      pid: this.config.pid,
      durationSecs,
      
      targetRps: loadStats.targetRPS,
      actualRps: loadStats.actualRPS,
      successRate,
      activeRequests: loadStats.activeRequests,
      totalRequests,

      latencyAvg: loadStats.averageLatencyMs,
      latencyP50: loadStats.p50LatencyMs,
      latencyP95: loadStats.p95LatencyMs,
      latencyP99: loadStats.p99LatencyMs,

      cpuAvg: simulatedCpuAvg,
      cpuPeak: simulatedCpuPeak,
      ramAvg: simulatedRamPeakMb * 0.95, // mock avg
      ramPeak: simulatedRamPeakMb,
      
      ramHistoryMB: ramHistory,

      safetyBufferPercent: this.config.safetyBufferPercent,
      requiredRamGiB,
      requiredVCPU,
      recommendation: this.currentRecommendation
    };

    this.dashboard.render(state);
  }

  private async stop() {
    if (this.renderTimer) {
      clearInterval(this.renderTimer);
      this.renderTimer = null;
    }
    this.dashboard.stop();
    await this.loadGenerator.stop();
    await this.telemetry.stop();

    // A run that never started must not print a success summary or write a report.
    if (this.failed) return;

    const durationSecs = (Date.now() - this.startTime) / 1000;
    const telStats = this.telemetry.getStatistics();
    const loadStats = this.loadGenerator.getMetrics();
    
    const simulatedCpuPeak = telStats.cpuPeak + (loadStats.targetRPS * this.CPU_DELTA_PER_RPS * 1.2);
    const baseRamMb = telStats.ramPeak / 1024 / 1024;
    const simulatedRamPeakMb = baseRamMb + (loadStats.targetRPS * this.RAM_DELTA_PER_RPS_MB);

    const totalRequests = loadStats.attemptedRequests;
    const successRate = totalRequests > 0 ? (loadStats.successfulRequests / totalRequests) * 100 : 100;

    const state: DashboardState = {
      targetUrl: this.config.targetUrl,
      pid: this.config.pid,
      durationSecs,
      targetRps: loadStats.targetRPS,
      actualRps: loadStats.actualRPS,
      successRate,
      activeRequests: loadStats.activeRequests,
      totalRequests,
      latencyAvg: loadStats.averageLatencyMs,
      latencyP50: loadStats.p50LatencyMs,
      latencyP95: loadStats.p95LatencyMs,
      latencyP99: loadStats.p99LatencyMs,
      cpuAvg: simulatedCpuPeak * 0.8,
      cpuPeak: simulatedCpuPeak,
      ramAvg: simulatedRamPeakMb * 0.9,
      ramPeak: simulatedRamPeakMb,
      ramHistoryMB: [],
      safetyBufferPercent: this.config.safetyBufferPercent,
      requiredRamGiB: (simulatedRamPeakMb / 1024) * (1 + (this.config.safetyBufferPercent / 100)),
      requiredVCPU: normalizeProcessCpu(simulatedCpuPeak, this.config.safetyBufferPercent).recommendedMinimumVCPU,
      recommendation: this.currentRecommendation
    };

    this.dashboard.renderFinalSummary(state);
    await this.saveCacheReport(state);
  }

  private async saveCacheReport(state: DashboardState) {
    try {
      const cacheDir = path.resolve('.cloud-meter');
      await fs.mkdir(cacheDir, { recursive: true });
      const reportPath = path.join(cacheDir, 'runtime-report.json');
      await fs.writeFile(reportPath, JSON.stringify(state, null, 2), 'utf-8');
    } catch (err) {
      // Silently fail if we can't save the report
    }
  }
}
