type CleanupCallback = () => void | Promise<void>;

export class LifecycleManager {
  private callbacks: CleanupCallback[] = [];
  private isShuttingDown = false;
  private abortController: AbortController = new AbortController();

  constructor() {
    this.handleSignal = this.handleSignal.bind(this);
    process.on('SIGINT', this.handleSignal);
    process.on('SIGTERM', this.handleSignal);
  }

  public get signal(): AbortSignal {
    return this.abortController.signal;
  }

  public get shuttingDown(): boolean {
    return this.isShuttingDown;
  }

  public registerCleanup(cb: CleanupCallback) {
    this.callbacks.push(cb);
  }

  public async shutdown(exitCode = 0) {
    if (this.isShuttingDown) return;
    this.isShuttingDown = true;
    this.abortController.abort();

    // Watchdog: if cleanup hangs, force exit rather than trapping the user.
    setTimeout(() => process.exit(exitCode || 1), 5000).unref();

    // Run cleanup callbacks in reverse order
    for (let i = this.callbacks.length - 1; i >= 0; i--) {
      try {
        await this.callbacks[i]();
      } catch (err) {
        console.error('Error during cleanup:', err);
      }
    }

    process.removeListener('SIGINT', this.handleSignal);
    process.removeListener('SIGTERM', this.handleSignal);

    // Give it a tiny bit of time to flush stdout before exiting
    setTimeout(() => {
      process.exit(exitCode);
    }, 50);
  }

  private handleSignal() {
    // A second Ctrl+C / SIGTERM while cleanup is running must never be ignored.
    if (this.isShuttingDown) {
      process.exit(130);
    }
    this.shutdown(0);
  }
}

export const globalLifecycle = new LifecycleManager();
