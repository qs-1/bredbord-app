// The website is always the newest: nothing to download or install (install.ts is the app's).
import type { Update } from './update';

export type Install =
  | { step: 'idle' }
  | { step: 'downloading'; version: string; done: number; total: number }
  | { step: 'ready'; version: string };

export async function installUpdate(_update: Update): Promise<void> {}

export function stopDownload(): void {}

export function useInstall(): Install {
  return { step: 'idle' };
}
