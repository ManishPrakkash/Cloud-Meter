import { describe, it, expect, vi, afterEach } from 'vitest';
import * as inquirer from '@inquirer/prompts';
import { select, input } from '../../src/ui/prompts.js';
import { PromptCancelledError, isEsc } from '../../src/ui/interrupt.js';

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
  select: vi.fn(),
  input: vi.fn(),
}));

/** A fake Inquirer prompt that stays pending until aborted, like the real one. */
function pendingUntilAborted() {
  return vi.fn((_config: unknown, context?: { signal?: AbortSignal }) =>
    new Promise((_resolve, reject) => {
      context?.signal?.addEventListener('abort', () => {
        const err = new Error('Prompt was aborted');
        err.name = 'AbortPromptError';
        reject(err);
      });
    })
  );
}

const originalIsTTY = Object.getOwnPropertyDescriptor(process.stdin, 'isTTY');

function setTty(value: boolean) {
  Object.defineProperty(process.stdin, 'isTTY', { value, configurable: true });
}

afterEach(() => {
  if (originalIsTTY) Object.defineProperty(process.stdin, 'isTTY', originalIsTTY);
  else delete (process.stdin as unknown as Record<string, unknown>).isTTY;
  vi.clearAllMocks();
});

describe('prompt wrapper (Esc support)', () => {
  it('turns an Esc keypress into PromptCancelledError', async () => {
    setTty(true);
    vi.mocked(inquirer.select).mockImplementation(pendingUntilAborted() as never);

    const pending = select({ message: 'pick', choices: [{ value: 'a' }] });
    process.stdin.emit('keypress', undefined, { name: 'escape' });

    const error = await pending.then(() => null, (e) => e);
    expect(error).toBeInstanceOf(PromptCancelledError);
    expect(isEsc(error)).toBe(true);
  });

  it('ignores other keys', async () => {
    setTty(true);
    vi.mocked(inquirer.input).mockImplementation(((_c: unknown, ctx?: { signal?: AbortSignal }) =>
      new Promise((resolve) => setTimeout(() => resolve(ctx?.signal?.aborted ? 'aborted' : 'typed'), 20))) as never);

    const pending = input({ message: 'name' });
    process.stdin.emit('keypress', 'a', { name: 'a' });
    process.stdin.emit('keypress', undefined, { name: 'up' });

    await expect(pending).resolves.toBe('typed');
  });

  it('passes the caller\'s config through and adds an abort signal', async () => {
    setTty(false);
    vi.mocked(inquirer.select).mockResolvedValue('a' as never);

    await select({ message: 'pick', choices: [{ value: 'a' }] });

    const [config, context] = vi.mocked(inquirer.select).mock.calls[0] as [{ message: string }, { signal: AbortSignal }];
    expect(config.message).toBe('pick');
    expect(context.signal).toBeInstanceOf(AbortSignal);
  });

  it('removes its keypress listener after the prompt finishes (no leaks)', async () => {
    setTty(true);
    vi.mocked(inquirer.select).mockResolvedValue('a' as never);
    const before = process.stdin.listenerCount('keypress');

    await select({ message: 'pick', choices: [{ value: 'a' }] });

    expect(process.stdin.listenerCount('keypress')).toBe(before);
  });

  it('propagates other errors unchanged (e.g. Ctrl+C from Inquirer)', async () => {
    setTty(true);
    const ctrlC = Object.assign(new Error('User force closed the prompt'), { name: 'ExitPromptError' });
    vi.mocked(inquirer.select).mockRejectedValue(ctrlC);

    await expect(select({ message: 'pick', choices: [{ value: 'a' }] })).rejects.toBe(ctrlC);
  });
});
