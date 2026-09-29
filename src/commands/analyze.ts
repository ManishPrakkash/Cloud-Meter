import { discoverListeningPid } from '../runtime/process-discovery.js';
import { RuntimeSandbox } from '../runtime/sandbox.js';
import { parseHeadroom } from '../core/validate.js';
import { UsageError } from '../errors.js';
import chalk from 'chalk';

export interface AnalyzeOptions {
  pid?: string;
  headroom?: string;
}

const ALLOWED_HOSTS = ['localhost', '127.0.0.1', '[::1]', '::1'];

export async function runAnalyzeCommand(urlStr: string, options: AnalyzeOptions) {
  let url: URL;
  try {
    // If protocol is missing, assume http
    if (!urlStr.startsWith('http://') && !urlStr.startsWith('https://')) {
      urlStr = 'http://' + urlStr;
    }
    url = new URL(urlStr);
  } catch {
    throw new UsageError('Invalid target URL.', 'Expected: cloud-meter analyze http://localhost:8080');
  }

  // Safety restrict to localhost
  if (!ALLOWED_HOSTS.includes(url.hostname)) {
    throw new UsageError(
      'Only local targets (localhost, 127.0.0.1) are permitted.',
      'This tool reads the CPU/RAM of a process on this machine; it does not test remote servers.'
    );
  }

  let port = parseInt(url.port, 10);
  if (isNaN(port)) {
    // Default ports
    port = url.protocol === 'https:' ? 443 : 80;
  }

  const headroom = parseHeadroom(options.headroom);

  let pid: number;
  if (options.pid !== undefined) {
    if (!/^\d+$/.test(options.pid.trim()) || Number(options.pid) < 1) {
      throw new UsageError('Invalid --pid argument.', 'Must be a positive whole number.');
    }
    pid = Number(options.pid);
  } else {
    try {
      pid = await discoverListeningPid(port);
    } catch (err) {
      throw new UsageError(
        `Could not find the process listening on port ${port}: ${(err as Error).message}`,
        `Is the server running? Or pass the process id explicitly: cloud-meter analyze ${urlStr} --pid <PID>`
      );
    }
  }

  if (!process.stdout.isTTY) {
    console.error(chalk.yellow('Warning: Running without a TTY. The live dashboard may not render properly.'));
  }

  const sandbox = new RuntimeSandbox({
    targetUrl: url.toString(),
    pid,
    safetyBufferPercent: headroom,
  });

  await sandbox.run();
}
