/**
 * Thrown when the user presses Esc at a prompt.
 * Ctrl+C is different: Inquirer rejects with `ExitPromptError`, which callers treat as "quit".
 */
export class PromptCancelledError extends Error {
  constructor() {
    super('Prompt cancelled by user');
    this.name = 'PromptCancelledError';
  }
}

export function isCtrlC(err: unknown): boolean {
  return err instanceof Error && err.name === 'ExitPromptError';
}

export function isEsc(err: unknown): boolean {
  return err instanceof Error && err.name === 'PromptCancelledError';
}
