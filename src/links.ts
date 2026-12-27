// The website's addresses for the app's screens, so the phone version of the site keeps the site's
// URLs: /community and /mine (Home's two tabs), /c/<code> (a circuit), /u/<name> (a profile),
// /account (You), and /app (the desk). Only used on the web; the phone app has no addresses.
import {
  getPathFromState as defaultPath,
  getStateFromPath as defaultState,
  type LinkingOptions,
} from '@react-navigation/native';
import type { Screens } from '../App';
import { sharedNow } from './community';
import { EXAMPLES } from './examples';

const config = {
  initialRouteName: 'Home' as const,
  screens: {
    Home: { path: 'community', alias: ['mine', ''] },
    Circuit: 'c/:code?',
    Profile: 'u/:username',
    You: 'account',
    About: 'about',
    Edit: 'edit',
    Workbench: 'app',
  },
};

/** Only for the way a screen was opened: not worth an address. */
const HIDDEN = new Set(['dir', 'run']);

export const linking: LinkingOptions<Screens> = {
  prefixes: [],
  config,
  getStateFromPath(path, options) {
    const state = defaultState(path, options);
    // /mine is Home on its second tab.
    if (/^\/?mine\/?(\?|$)/.test(path) && state) {
      const last = state.routes[state.routes.length - 1];
      if (last?.name === 'Home') (last as { params?: object }).params = { tab: 'mine' };
    }
    const last = state?.routes[state.routes.length - 1] as
      { name: string; params?: { name?: string; example?: string | number; play?: string } } | undefined;
    if (last?.name === 'Workbench') {
      const { name: named, play } = last.params ?? {};
      const index = Number(last.params?.example ?? NaN);
      const example = EXAMPLES[index];
      // /app?play=<code>: that shared circuit, to try. With an example's number, /app?example=6&play=1.
      if (play) {
        const what = example ? { name: named ?? example.name, example: index } : { name: named ?? '', code: play };
        last.params = { ...what, play: true } as never;
      }
      // /app?example=6 (the landing page's 8-bit computer): that example to look at, running, as on the site.
      else if (example)
        last.params = { ...last.params, name: named ?? example.name, example: index, run: !named } as never;
      // /app on its own (the site's Open simulator): a new circuit, as + does; kept only once something's on it.
      else if (!named) last.params = { name: 'Untitled circuit', fresh: true } as never;
    }
    return state;
  },
  getPathFromState(state, options) {
    const route = state.routes[state.index ?? state.routes.length - 1] as { name: string; params?: { tab?: string } };
    if (route?.name === 'Home') return route.params?.tab === 'mine' ? '/mine' : '/community';
    // A shared circuit opened from a list: its link's address, as on the site, when its code is known.
    const remote = route?.name === 'Circuit' ? (route.params as { remote?: string; code?: string }).remote : undefined;
    const code = remote ? sharedNow(remote)?.link_code : undefined;
    if (code) return `/c/${encodeURIComponent(code)}`;
    const path = defaultPath(state, options);
    const [base, query] = path.split('?');
    if (!query) return path;
    const kept = new URLSearchParams(query);
    for (const k of HIDDEN) kept.delete(k);
    // Played, by its link's code: a computer sent this address opens the circuit's page (src/main.ts in the main project),
    // and for an example, which has no page, the example.
    if (kept.has('play')) {
      kept.set('play', kept.get('code') ?? '1');
      kept.delete('code');
    }
    const rest = kept.toString();
    return rest ? `${base}?${rest}` : base;
  },
};

/**
 * Opened at a screen deeper than Home (a circuit from the landing page's strip, say): the browser's own
 * history gets Community under it, so Back goes there and not off the site. Called before anything is
 * drawn; `openDeep` then opens the screen on top once the navigator is up. A reload, or a return with
 * Back or Forward, has its history already, and is left as it is.
 */
let deep: string | null = null;
export function prepareHistory(): void {
  if (typeof window === 'undefined' || window.history.state != null) return;
  const path = location.pathname.replace(/\/+$/, '') || '/';
  if (/^\/(community|mine)?$/.test(path)) return;
  deep = location.pathname + location.search;
  // Under the desk, My circuits, where a new circuit is kept; under anything else, Community.
  window.history.replaceState(null, '', /^\/app\b/.test(path) ? '/mine' : '/community');
}

export function takeDeepLink(): string | null {
  const d = deep;
  deep = null;
  return d;
}
