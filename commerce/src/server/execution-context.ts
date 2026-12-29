import { AsyncLocalStorage } from 'node:async_hooks';
import type { AcceptanceRunConfig } from './acceptance-access';

export interface AccountExecution {
  accountId: string;
  loginMail?: { send(message: { from: { name: string; email: string }; to: string; subject: string; html: string; replyTo: string }): Promise<{ messageId: string }> };
  scheduleJobs: () => Promise<void>;
  capabilities?: { email: boolean; generation: boolean; payments: boolean; google?: boolean };
  acceptance?: AcceptanceRunConfig | null;
}
const execution = new AsyncLocalStorage<AccountExecution>();
export const currentExecution = () => execution.getStore();
export function withAccountExecution<T>(value: AccountExecution, callback: () => T): T {
  return execution.run(value, callback);
}
