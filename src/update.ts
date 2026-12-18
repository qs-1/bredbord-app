// Whether a newer Bredbord is out on GitHub Releases: a dot on the picture that opens Settings, and the
// update first in Settings. No pop-ups. Asked each time the app opens or is come back to (not again
// within 5 minutes), the answer kept on the phone; with no network it says nothing.
import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
import AsyncStorage from './storage';
import { expo } from '../app.json';

const PAGE = 'https://github.com/qs-1/bredbord-app/releases/latest';
const LATEST = 'https://api.github.com/repos/qs-1/bredbord-app/releases/latest';
const DOWNLOADS = 'https://github.com/qs-1/bredbord-app/releases/download';
const KEY = 'update';
const EVERY = 5 * 60 * 1000;

export interface Update {
  /** The newer version, e.g. "0.1.8". */
  version: string;
  /** Its release page, with what's new. */
  url: string;
  /** The APK itself, named as the Release workflow names it. */
  apk: string;
}

interface Kept {
  checkedAt: number;
  version: string;
  url: string;
}

/** True when version a is newer than b ("0.1.10" is newer than "0.1.9"). */
export function newer(a: string, b: string): boolean {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d > 0;
  }
  return false;
}

function asUpdate(kept: Kept | null): Update | null {
  if (!kept || !newer(kept.version, expo.version)) return null;
  const { version, url } = kept;
  return { version, url, apk: `${DOWNLOADS}/v${version}/bredbord-${version}.apk` };
}

async function check(): Promise<Update | null> {
  let kept: Kept | null = null;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) kept = JSON.parse(raw) as Kept;
  } catch {
    // Nothing kept: ask.
  }
  if (kept && Date.now() - kept.checkedAt < EVERY) return asUpdate(kept);
  const found = (await fromPage()) ?? (await fromApi());
  if (found) {
    kept = { checkedAt: Date.now(), ...found };
    void AsyncStorage.setItem(KEY, JSON.stringify(kept)).catch(() => undefined);
  }
  return asUpdate(kept);
}

type Found = { version: string; url: string };

/** The releases page sends .../releases/latest on to .../releases/tag/v0.1.8: no rate limit. */
async function fromPage(): Promise<Found | null> {
  try {
    const res = await fetch(PAGE, { method: 'HEAD' });
    const m = /\/releases\/tag\/v?([\d.]+)$/.exec(res.url);
    return m ? { version: m[1], url: res.url } : null;
  } catch {
    return null;
  }
}

/** GitHub's API: 60 asks an hour per network, so only when the page didn't say. */
async function fromApi(): Promise<Found | null> {
  try {
    const res = await fetch(LATEST, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return null;
    const json = (await res.json()) as { tag_name?: string; html_url?: string };
    if (!json.tag_name || !json.html_url) return null;
    return { version: json.tag_name.replace(/^v/, ''), url: json.html_url };
  } catch {
    return null;
  }
}

let current: Update | null = null;
let asking = false;
const listeners = new Set<(u: Update | null) => void>();

async function look(): Promise<void> {
  if (asking) return;
  asking = true;
  try {
    current = await check();
    listeners.forEach((fn) => fn(current));
  } finally {
    asking = false;
  }
}

// The website is always the newest: nothing to update. The app can stay open in the background for
// days, so it looks again each time it's come back to.
if (Platform.OS !== 'web') {
  void look();
  AppState.addEventListener('change', (state) => state === 'active' && void look());
}

/** A newer version, if one is out; null otherwise, or until the answer is known. */
export function useUpdate(): Update | null {
  const [update, setUpdate] = useState(current);
  useEffect(() => {
    listeners.add(setUpdate);
    setUpdate(current);
    return () => void listeners.delete(setUpdate);
  }, []);
  return update;
}
