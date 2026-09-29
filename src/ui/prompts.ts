import readline from 'node:readline';
import { PromptCancelledError } from './interrupt.js';
import { select as inquirerSelect, input as inquirerInput, confirm as inquirerConfirm } from '@inquirer/prompts';

/** Runs an Inquirer prompt that can additionally be cancelled with Esc. */
async function withEsc<T>(run: (context: { signal: AbortSignal }) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  let escPressed = false;

  const onKeypress = (_str: string | undefined, key: { name?: string } | undefined) => {
    if (key?.name === 'escape') {
      escPressed = true;
      controller.abort();
    }
  };

  if (process.stdin.isTTY) {
    readline.emitKeypressEvents(process.stdin);
    process.stdin.on('keypress', onKeypress);
  }

  try {
    return await run({ signal: controller.signal });
  } catch (err) {
    if (escPressed) throw new PromptCancelledError();
    throw err;
  } finally {
    process.stdin.removeListener('keypress', onKeypress);
  }
}

export const select = ((config: unknown, context?: object) =>
  withEsc((ctx) => (inquirerSelect as any)(config, { ...context, ...ctx }))) as typeof inquirerSelect;

export const input = ((config: unknown, context?: object) =>
  withEsc((ctx) => (inquirerInput as any)(config, { ...context, ...ctx }))) as typeof inquirerInput;

export const confirm = ((config: unknown, context?: object) =>
  withEsc((ctx) => (inquirerConfirm as any)(config, { ...context, ...ctx }))) as typeof inquirerConfirm;

export { PromptCancelledError, isCtrlC, isEsc } from './interrupt.js';
