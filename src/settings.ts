// The app's settings (the You screen), kept on the phone. Read once, then held here; every screen
// that uses them hears when one changes.
import { useEffect, useState } from 'react';
import AsyncStorage from './storage';

export interface Settings {
  graphics: 'high' | 'low';
  /** Someone picked the graphics, or the phone already moved itself to Low once: they're left alone. */
  graphicsPicked: boolean;
  /** How wires are laid out: side by side in bundles (tidy) or each on its own, as before (classic). */
  wires: 'tidy' | 'classic';
  vibrate: boolean;
  keepAwake: boolean;
  magnifier: boolean;
  hidePinNames: boolean;
  /** Wires out of sight on the desk (the Colour panel's tick), as Hide wires on the website. */
  hideWires: boolean;
  /** Boards and instruments line up with each other when put down, as Snap on the website. */
  snapping: boolean;
  /** Nothing on the desk makes a sound, as Mute on the website. */
  muted: boolean;
  /** The electricity shows in the wires while the power is on; how fast its marks go; and its key is folded small. */
  electricity: boolean;
  marks: 'slow' | 'normal' | 'fast';
  voltKeyFolded: boolean;
  /** The Code editor's colour theme, by its id; null for the editor's own default. */
  codeTheme: string | null;
}

const DEFAULTS: Settings = {
  graphics: 'high',
  graphicsPicked: false,
  wires: 'tidy',
  vibrate: true,
  keepAwake: true,
  magnifier: true,
  hidePinNames: false,
  hideWires: false,
  snapping: true,
  muted: false,
  electricity: false,
  marks: 'normal',
  voltKeyFolded: false,
  codeTheme: null,
};
const KEY = 'settings';

let current: Settings = DEFAULTS;
const listeners = new Set<(s: Settings) => void>();

const loaded = AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (raw) current = { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Settings>) };
  })
  .catch(() => undefined)
  .then(() => listeners.forEach((fn) => fn(current)));

export function getSettings(): Settings {
  return current;
}

export function setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
  current = { ...current, [key]: value };
  if (key === 'graphics') current.graphicsPicked = true;
  listeners.forEach((fn) => fn(current));
  void loaded.then(() => AsyncStorage.setItem(KEY, JSON.stringify(current)));
}

export function useSettings(): Settings {
  const [s, set] = useState(current);
  useEffect(() => {
    listeners.add(set);
    set(current);
    return () => void listeners.delete(set);
  }, []);
  return s;
}
