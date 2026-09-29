import pidusage from 'pidusage';

export interface ResourceSample {
  timestamp: number;
  cpuPercent: number;
  memoryBytes: number;
}

export class TelemetryMonitor {
  private timer: NodeJS.Timeout | null = null;
  private history: ResourceSample[] = [];
  
  constructor(
    private readonly pid: number,
    private readonly maxSamples: number = 60,
    private readonly intervalMs: number = 500
  ) {}

  public async start(): Promise<void> {
    if (this.timer) return;

    // Do an initial poll to verify PID exists
    await this.poll();

    this.timer = setInterval(() => {
      this.poll().catch(() => {
        // Silently ignore polling errors during interval (e.g., process died)
      });
    }, this.intervalMs);
  }

  public async stop(): Promise<void> {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    try {
      pidusage.clear();
    } catch {}
  }

  private async poll(): Promise<void> {
    const stats = await pidusage(this.pid);
    
    this.history.push({
      timestamp: Date.now(),
      cpuPercent: stats.cpu,
      memoryBytes: stats.memory
    });

    if (this.history.length > this.maxSamples) {
      this.history.shift();
    }
  }

  public getHistory(): ResourceSample[] {
    return [...this.history];
  }

  public getStatistics() {
    if (this.history.length === 0) {
      return {
        cpuAvg: 0,
        cpuPeak: 0,
        cpuP95: 0,
        ramAvg: 0,
        ramPeak: 0,
        ramP95: 0,
      };
    }

    const cpus = this.history.map(s => s.cpuPercent).sort((a, b) => a - b);
    const rams = this.history.map(s => s.memoryBytes).sort((a, b) => a - b);

    const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);
    const p95Index = Math.max(0, Math.floor(cpus.length * 0.95) - 1);

    return {
      cpuAvg: sum(cpus) / cpus.length,
      cpuPeak: cpus[cpus.length - 1],
      cpuP95: cpus[p95Index],
      ramAvg: sum(rams) / rams.length,
      ramPeak: rams[rams.length - 1],
      ramP95: rams[p95Index]
    };
  }
}
