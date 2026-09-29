import { describe, it, expect } from 'vitest';
import { findListeningPidInNetstat } from '../../src/runtime/process-discovery.js';

const NETSTAT = [
  'Active Connections',
  '',
  '  Proto  Local Address          Foreign Address        State           PID',
  '  TCP    0.0.0.0:30000          0.0.0.0:0              LISTENING       111',
  '  TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       222',
  '  TCP    [::]:8080              [::]:0                 LISTENING       333',
  '  TCP    127.0.0.1:52000        127.0.0.1:3000         ESTABLISHED     444',
  '  TCP    127.0.0.1:3001         127.0.0.1:60000        TIME_WAIT       0',
].join('\r\n');

describe('findListeningPidInNetstat', () => {
  it('matches the local port exactly (":3000" must not match ":30000")', () => {
    expect(findListeningPidInNetstat(NETSTAT, 3000)).toBe(222);
    expect(findListeningPidInNetstat(NETSTAT, 30000)).toBe(111);
  });

  it('does not match a port that only appears as the remote end of a connection', () => {
    expect(findListeningPidInNetstat(NETSTAT, 60000)).toBeUndefined();
  });

  it('does not match a partial port prefix', () => {
    expect(findListeningPidInNetstat(NETSTAT, 300)).toBeUndefined();
    expect(findListeningPidInNetstat(NETSTAT, 80)).toBeUndefined();
  });

  it('handles IPv6 listeners', () => {
    expect(findListeningPidInNetstat(NETSTAT, 8080)).toBe(333);
  });

  it('ignores non-LISTENING states', () => {
    expect(findListeningPidInNetstat(NETSTAT, 3001)).toBeUndefined();
  });

  it('returns undefined for empty output', () => {
    expect(findListeningPidInNetstat('', 3000)).toBeUndefined();
  });
});
