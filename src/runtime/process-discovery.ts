import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import os from 'node:os';

const execAsync = promisify(exec);

export class ProcessDiscoveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProcessDiscoveryError';
  }
}

/**
 * Attempts to discover the process ID listening on the given local port.
 * Uses platform-specific commands.
 * 
 * @param port The port to discover
 * @returns The PID of the listening process
 */
export async function discoverListeningPid(port: number): Promise<number> {
  const platform = os.platform();

  try {
    if (platform === 'win32') {
      return await discoverPidWindows(port);
    } else {
      return await discoverPidUnix(port);
    }
  } catch (err: any) {
    if (err instanceof ProcessDiscoveryError) {
      throw err;
    }
    throw new ProcessDiscoveryError(`Failed to execute discovery command: ${err.message}`);
  }
}

async function discoverPidWindows(port: number): Promise<number> {
  const { stdout } = await execAsync('netstat -ano -p tcp');

  // Columns: Proto  Local Address  Foreign Address  State  PID
  //   TCP    0.0.0.0:8080      0.0.0.0:0      LISTENING       49321
  //   TCP    [::]:8080         [::]:0         LISTENING       49321
  const pid = findListeningPidInNetstat(stdout, port);
  if (pid !== undefined) return pid;

  throw new ProcessDiscoveryError(`Could not find a LISTENING process on port ${port}.`);
}

/** Exposed for tests. Matches the LOCAL address port exactly (":300" must not match ":3000"). */
export function findListeningPidInNetstat(output: string, port: number): number | undefined {
  for (const line of output.split(/\r?\n/)) {
    const parts = line.trim().split(/\s+/);
    if (parts.length < 5 || parts[0].toUpperCase() !== 'TCP') continue;
    const [, local, , state, pidText] = parts;
    if (state.toUpperCase() !== 'LISTENING') continue;
    const localPort = Number(local.slice(local.lastIndexOf(':') + 1));
    if (localPort !== port) continue;
    const pid = parseInt(pidText, 10);
    if (!isNaN(pid) && pid > 0) return pid;
  }
  return undefined;
}

async function discoverPidUnix(port: number): Promise<number> {
  try {
    // -sTCP:LISTEN: only the listening socket, never client connections to that port
    const { stdout } = await execAsync(`lsof -nP -iTCP:${port} -sTCP:LISTEN -t`);
    const pidStr = stdout.trim().split('\n')[0];
    const pid = parseInt(pidStr, 10);

    if (!isNaN(pid)) {
      return pid;
    }
    throw new ProcessDiscoveryError(`Could not find a process listening on port ${port}.`);
  } catch (err: any) {
    if (err instanceof ProcessDiscoveryError) throw err;
    if (err.code === 1 || err.stdout === '') {
      throw new ProcessDiscoveryError(`Could not find a process listening on port ${port}.`);
    }
    throw new ProcessDiscoveryError(`Process lookup failed (is \`lsof\` installed?): ${err.message}`);
  }
}
