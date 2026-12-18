// Updating from inside the app: the new version's APK is downloaded into the app's own cache (never the
// phone's Downloads), checked, and handed to Android's installer, which asks for the one Install tap.
// Releases are all signed with the same key (.github/workflows/release.yml), so the update installs
// over this version and keeps the circuits and the sign-in.
//
// The first time, Android's installer says the app isn't allowed to install apps and offers its
// Settings; once that's allowed, Back returns to the installer and it carries on. That needs
// REQUEST_INSTALL_PACKAGES in the manifest, which app.json asks for.
//
// Installing ends this run of the app, so the APK can't be deleted straight after. Each launch deletes
// whatever an earlier run left in the folder, installed or not.
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { Directory, File, Paths } from 'expo-file-system';
import type { Update } from './update';

const REPO = 'qs-1/bredbord-app';
const DOWNLOADS = `https://github.com/${REPO}/releases/download/`;
const APK_TYPE = 'application/vnd.android.package-archive';

/** Where updates are downloaded: in the app's cache, which Android may also clear when space runs low. */
const folder = (): Directory => new Directory(Paths.cache, 'updates');

export type Install =
  | { step: 'idle' }
  | { step: 'downloading'; version: string; done: number; total: number }
  /** Downloaded and checked; the installer was opened, or can be again. */
  | { step: 'ready'; version: string };

let state: Install = { step: 'idle' };
let downloaded: { version: string; file: File } | null = null;
let stop: AbortController | null = null;
const listeners = new Set<(i: Install) => void>();

function set(next: Install): void {
  state = next;
  listeners.forEach((fn) => fn(state));
}

function clearFolder(): void {
  try {
    const dir = folder();
    if (dir.exists) dir.delete();
  } catch {
    // Nothing there, or the cache was cleared already.
  }
}

// What an earlier run downloaded has been installed by now, or isn't wanted: it goes.
if (Platform.OS === 'android') clearFolder();

/**
 * The APK's size: from the download link itself (GitHub sends it on to the file, which says its length;
 * no rate limit), else from GitHub's API (60 asks an hour per network); null when neither answered.
 */
async function listedSize(version: string, name: string): Promise<number | null> {
  try {
    const res = await fetch(`${DOWNLOADS}v${version}/${name}`, { method: 'HEAD' });
    if (res.status === 404) throw new Error('That version has no Android app to download');
    const size = Number(res.headers.get('content-length'));
    if (res.ok && size > 0) return size;
  } catch (e) {
    if (e instanceof Error && e.message.startsWith('That version')) throw e;
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/v${version}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { assets?: { name?: string; size?: number; state?: string }[] };
    const asset = json.assets?.find((a) => a.name === name);
    if (!asset) throw new Error('That version has no Android app to download');
    return asset.state === 'uploaded' && typeof asset.size === 'number' && asset.size > 0 ? asset.size : null;
  } catch (e) {
    if (e instanceof Error && e.message.startsWith('That version')) throw e;
    return null;
  }
}

/** Free space on the phone, in bytes; Infinity when Android doesn't say. */
function freeSpace(): number {
  try {
    return Paths.availableDiskSpace || Infinity;
  } catch {
    return Infinity;
  }
}

function megabytes(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1e6))} MB`;
}

/** Opens Android's installer on the downloaded APK. */
async function openInstaller(file: File): Promise<void> {
  // An ACTION_VIEW of the file's content:// address, readable by the installer only, through
  // expo-file-system's own FileProvider.
  if (!(await file.canPreview({ mimeType: APK_TYPE }))) throw new Error('Android’s installer couldn’t be opened');
  await file.preview({ mimeType: APK_TYPE });
}

/**
 * Downloads the update, checks it, and opens Android's installer on it. Downloaded already (the
 * installer was closed without installing): opens the installer again. Errors are thrown with a line
 * to show.
 */
export async function installUpdate(update: Update): Promise<void> {
  if (Platform.OS !== 'android' || state.step === 'downloading') return;
  const { version, apk } = update;
  // Only this repo's own release files, over https, with a plain version in the name.
  if (!/^\d+(\.\d+){1,3}$/.test(version) || apk !== `${DOWNLOADS}v${version}/bredbord-${version}.apk`) {
    throw new Error('That update doesn’t look right');
  }

  if (downloaded?.version === version && downloaded.file.exists) {
    set({ step: 'ready', version });
    return openInstaller(downloaded.file);
  }

  const name = `bredbord-${version}.apk`;
  set({ step: 'downloading', version, done: 0, total: 0 });
  const abort = new AbortController();
  stop = abort;
  let file: File | null = null;
  let shown = -2;
  try {
    let expected = await listedSize(version, name);
    if (abort.signal.aborted) throw new Error('Stopped');
    if (expected && freeSpace() < expected + 20e6) {
      throw new Error(`The phone needs ${megabytes(expected)} free for the update`);
    }

    clearFolder();
    const dir = folder();
    dir.create({ intermediates: true, idempotent: true });
    file = await File.downloadFileAsync(apk, new File(dir, name), {
      idempotent: true,
      signal: abort.signal,
      onProgress: ({ bytesWritten, totalBytes }) => {
        // Neither the link nor GitHub's API said the size: the file's own length, as GitHub sends it,
        // is what it's checked against.
        if (!expected && totalBytes > 0) expected = totalBytes;
        const total = expected ?? totalBytes;
        // Redrawn once a percent, not on every block that comes in.
        const percent = total > 0 ? Math.floor((bytesWritten / total) * 100) : -1;
        if (percent === shown) return;
        shown = percent;
        set({ step: 'downloading', version, done: bytesWritten, total });
      },
    });

    if (!expected || file.size !== expected) throw new Error('The download was cut short');
    downloaded = { version, file };
    set({ step: 'ready', version });
  } catch (e) {
    clearFolder();
    downloaded = null;
    set({ step: 'idle' });
    if (abort.signal.aborted) return;
    if (e instanceof Error && /^(The |That )/.test(e.message)) throw e;
    throw new Error('Check your connection and try again');
  } finally {
    if (stop === abort) stop = null;
  }

  await openInstaller(file);
}

/** Stops a download under way, and deletes what was downloaded of it. */
export function stopDownload(): void {
  stop?.abort();
}

/** How the update is going: downloading, downloaded, or not started. */
export function useInstall(): Install {
  const [install, setInstall] = useState(state);
  useEffect(() => {
    listeners.add(setInstall);
    setInstall(state);
    return () => void listeners.delete(setInstall);
  }, []);
  return install;
}
