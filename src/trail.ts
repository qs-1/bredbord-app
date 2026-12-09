// Previous and next on a circuit's page: the list it was opened from (Community with its filters, From
// Bredbord, My circuits, someone's page). The list that opens a circuit sets the trail; the page steps
// through it with ‹ and › or a sideways swipe. As on the website (src/site/browse.ts there).
import type { Screens } from '../App';

export type Stop = Pick<Screens['Circuit'], 'id' | 'example' | 'remote'>;

interface Trail {
  stops: Stop[];
  /** Fetches the next part of the list; absent when it's all there. */
  more?: () => Promise<Stop[]>;
}

let trail: Trail | null = null;

export function setTrail(stops: Stop[], more?: () => Promise<Stop[]>): void {
  trail = { stops, more };
}

const same = (a: Stop, b: Stop): boolean =>
  (!!a.id && a.id === b.id) ||
  (!!a.remote && a.remote === b.remote) ||
  (a.example !== undefined && a.example === b.example);

const indexOf = (p: Stop): number => (trail ? trail.stops.findIndex((s) => same(s, p)) : -1);

/** Whether the page shows arrows, and which way each can go. */
export function stepsFrom(p: Stop): { on: boolean; prev: Stop | null; next: Stop | null; more: boolean } {
  const i = indexOf(p);
  if (!trail || i < 0 || (trail.stops.length < 2 && !trail.more))
    return { on: false, prev: null, next: null, more: false };
  return {
    on: true,
    prev: trail.stops[i - 1] ?? null,
    next: trail.stops[i + 1] ?? null,
    more: !trail.more ? false : i >= trail.stops.length - 1,
  };
}

let fetching: Promise<void> | null = null;

/** The next part of the list, once at a time. */
export function fetchMore(): Promise<void> {
  const t = trail;
  if (!t?.more) return Promise.resolve();
  fetching ??= t
    .more()
    .then((got) => {
      const fresh = got.filter((g) => !t.stops.some((s) => same(s, g)));
      t.stops.push(...fresh);
      if (!fresh.length) t.more = undefined;
    })
    .catch(() => {})
    .finally(() => (fetching = null));
  return fetching;
}

/** Where a step from `p` goes, fetching more of the list if it's at the end; null if nowhere. */
export async function stepTo(p: Stop, dir: -1 | 1): Promise<Stop | null> {
  let i = indexOf(p);
  if (i < 0 || !trail) return null;
  if (dir > 0 && i === trail.stops.length - 1 && trail.more) {
    await fetchMore();
    i = indexOf(p);
  }
  return trail?.stops[i + dir] ?? null;
}

/** Near the end of what's loaded: fetch on before it's asked for. */
export function nearEnd(p: Stop): boolean {
  const i = indexOf(p);
  return !!trail?.more && i >= 0 && i >= trail.stops.length - 2;
}

/** A circuit that's gone since the list was made: out of it, so the steps go past it. */
export function dropFromTrail(p: Stop): void {
  const i = indexOf(p);
  if (trail && i >= 0) trail.stops.splice(i, 1);
}
