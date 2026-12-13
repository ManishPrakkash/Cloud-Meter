import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as prompts from '@inquirer/prompts';
import { runInteractiveWizard } from '../../src/ui/wizard.js';
import { PromptCancelledError } from '../../src/ui/interrupt.js';

vi.mock('@inquirer/prompts', () => ({
  confirm: vi.fn(),
  select: vi.fn(),
  input: vi.fn(),
}));

// The welcome banner is irrelevant here.
vi.mock('../../src/ui/welcome.js', () => ({ printWelcomeScreen: vi.fn() }));

class ExitSignal extends Error {
  constructor(public readonly code: number | string | null | undefined) {
    super(`exit ${code}`);
  }
}

describe('interactive wizard', () => {
  let logSpy: ReturnType<typeof vi.spyOn>;
  let errorSpy: ReturnType<typeof vi.spyOn>;
  let exitSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.clearAllMocks();
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    exitSpy = vi.spyOn(process, 'exit').mockImplementation((code) => {
      throw new ExitSignal(code);
    });
  });

  afterEach(() => {
    logSpy.mockRestore();
    errorSpy.mockRestore();
    exitSpy.mockRestore();
  });

  it('shows a validation error and returns to the menu instead of dying', async () => {
    vi.mocked(prompts.select).mockResolvedValueOnce('estimate').mockResolvedValueOnce('exit');
    vi.mocked(prompts.input).mockResolvedValueOnce('/definitely/not/a/real/path');

    await runInteractiveWizard(); // resolves: the user chose Exit on the second menu

    expect(prompts.select).toHaveBeenCalledTimes(2);
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('Path does not exist'));
    expect(exitSpy).not.toHaveBeenCalled();
  });

  it('Exit choice ends the wizard without error', async () => {
    vi.mocked(prompts.select).mockResolvedValueOnce('exit');
    await runInteractiveWizard();
    expect(exitSpy).not.toHaveBeenCalled();
  });

  it('Esc at the main menu exits cleanly (code 0)', async () => {
    vi.mocked(prompts.select).mockRejectedValueOnce(new PromptCancelledError());

    const result = await runInteractiveWizard().then(() => null, (e) => e);

    expect(result).toBeInstanceOf(ExitSignal);
    expect((result as ExitSignal).code).toBe(0);
  });

  it('Esc inside a sub-flow returns to the menu', async () => {
    vi.mocked(prompts.select).mockResolvedValueOnce('estimate').mockResolvedValueOnce('exit');
    vi.mocked(prompts.input).mockRejectedValueOnce(new PromptCancelledError());

    await runInteractiveWizard();

    expect(prompts.select).toHaveBeenCalledTimes(2);
    expect(exitSpy).not.toHaveBeenCalled();
  });

  it('Ctrl+C at the main menu quits immediately with code 130', async () => {
    const ctrlC = Object.assign(new Error('User force closed the prompt'), { name: 'ExitPromptError' });
    vi.mocked(prompts.select).mockRejectedValueOnce(ctrlC);

    const result = await runInteractiveWizard().then(() => null, (e) => e);
    expect(result).toBeInstanceOf(ExitSignal);
    expect((result as ExitSignal).code).toBe(130);
    expect(prompts.select).toHaveBeenCalledTimes(1); // no "press again" loop
  });

  it('Ctrl+C inside a sub-flow also quits with 130', async () => {
    const ctrlC = Object.assign(new Error('User force closed the prompt'), { name: 'ExitPromptError' });
    vi.mocked(prompts.select).mockResolvedValueOnce('estimate');
    vi.mocked(prompts.input).mockRejectedValueOnce(ctrlC);

    const result = await runInteractiveWizard().then(() => null, (e) => e);
    expect((result as ExitSignal).code).toBe(130);
  });

  it('Scan choice runs the scanner on the chosen path', async () => {
    vi.mocked(prompts.select).mockResolvedValueOnce('scan');
    vi.mocked(prompts.input).mockResolvedValueOnce('.');
    vi.mocked(prompts.confirm).mockResolvedValueOnce(false);

    await runInteractiveWizard();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining('Cloud-Meter scan'));
  });
});
