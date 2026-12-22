// In a browser, the phone screens keep circuits in their own store (storage.web.ts). Someone who made
// circuits on the website in this browser (its own store, src/app/circuits.ts, in localStorage, with
// pictures in IndexedDB) finds them here too: each start copies in the site's circuits this store
// hasn't seen, or has seen at an older change. One the phone deleted isn't brought back, since the
// site's copy hasn't changed since it was copied.

import AsyncStorage from './storage';
import type { CircuitInfo, Binned, Gone } from './circuits';

interface SiteInfo extends Omit<CircuitInfo, 'remixOf' | 'picture' | 'pictureCustom' | 'pictureUp'> {
  remixOf?: string | null;
  picture?: number;
  pictureCustom?: boolean;
  pictureUp?: number;
  picturePath?: string | null;
}

const SITE_LIST = 'breadboard-sim/circuits';
const SITE_BIN = 'breadboard-sim/bin';
const SITE_GONE = 'breadboard-sim/circuits-gone';
const siteDoc = (id: string): string => `breadboard-sim/circuit/${id}`;
const siteBinDoc = (id: string): string => `breadboard-sim/bin/${id}`;

const LIST = 'circuits/list';
const BIN = 'circuits/bin';
const GONE = 'circuits/gone';
/** Each site circuit copied in, by id: its `changed` when copied. */
const SEEN = 'circuits/site-seen';
const docKey = (id: string): string => `circuits/doc/${id}`;
const pictureKey = (id: string): string => `circuits/picture/${id}`;

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

async function readStore<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** The site's pictures (src/app/pictures.ts), by circuit id. */
function sitePictures(ids: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  if (!ids.length) return Promise.resolve(out);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open('bredbord-pictures', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('pictures');
      req.onerror = () => resolve(out);
      req.onsuccess = () => {
        try {
          const store = req.result.transaction('pictures', 'readonly').objectStore('pictures');
          let left = ids.length;
          for (const id of ids) {
            const get = store.get(id);
            get.onsuccess = () => {
              if (typeof get.result === 'string') out.set(id, get.result);
              if (--left === 0) resolve(out);
            };
            get.onerror = () => {
              if (--left === 0) resolve(out);
            };
          }
        } catch {
          resolve(out);
        }
      };
    } catch {
      resolve(out);
    }
  });
}

function toPhone(s: SiteInfo, hasPicture: boolean): CircuitInfo {
  const { picturePath: _path, remixOf, ...rest } = s;
  return {
    ...rest,
    description: s.description ?? '',
    tags: s.tags ?? null,
    visibility: s.visibility ?? 'me',
    remote: s.remote ?? null,
    parts: s.parts ?? {},
    // Circuit.tsx looks the original up by its id; the name is only shown if it's gone.
    remixOf: remixOf ? { name: 'Original removed', by: '', remote: remixOf } : null,
    picture: hasPicture ? (s.picture ?? s.changed) : 0,
    pictureCustom: !!s.pictureCustom,
    pictureUp: hasPicture ? (s.pictureUp ?? 0) : 0,
    owner: s.owner ?? null,
    dirty: s.dirty ?? true,
    rev: s.rev ?? 0,
    synced: s.synced ?? null,
  };
}

/** A copy on its own: nobody else's to see, and not yet in the account. */
const ALONE = {
  visibility: 'me',
  remote: null,
  synced: null,
  base: undefined,
  pictureUp: 0,
  dirty: true,
} as const satisfies Partial<CircuitInfo>;

/** A stored circuit's text with another name in it, or as it is if it can't be read. */
function renamed(text: string, name: string): string {
  try {
    return JSON.stringify({ ...(JSON.parse(text) as object), name });
  } catch {
    return text;
  }
}

async function run(): Promise<void> {
  const list = readLocal<SiteInfo[]>(SITE_LIST, []).filter((c) => c && typeof c.id === 'string');
  const bin = readLocal<{ info: SiteInfo; deleted: number }[]>(SITE_BIN, []).filter(
    (b) => b?.info && typeof b.info.id === 'string',
  );
  const siteGone = readLocal<{ id: string; owner: string }[]>(SITE_GONE, []);
  if (!list.length && !bin.length && !siteGone.length) return;

  const seen = await readStore<Record<string, number>>(SEEN, {});
  const fresh = (s: SiteInfo): boolean => !(s.id in seen) || (s.changed ?? 0) > seen[s.id];
  const take = list.filter(fresh);
  const takeBin = bin.filter((b) => fresh(b.info));

  const pictures = await sitePictures([...take, ...takeBin.map((b) => b.info)].map((c) => c.id));
  const writes: [string, string][] = [];

  const phone = await readStore<CircuitInfo[]>(LIST, []);
  const byId = new Map(phone.map((c) => [c.id, c]));
  for (const s of take) {
    const doc = localStorage.getItem(siteDoc(s.id));
    if (!doc) continue;
    const picture = pictures.get(s.id);
    const here = byId.get(s.id);
    const last = seen[s.id];
    seen[s.id] = s.changed ?? 0;
    // Changed on this side too since it was brought in, and not in the account: both are kept.
    if (here?.dirty && here.changed !== last) {
      const text = await AsyncStorage.getItem(docKey(s.id));
      if (text === doc) continue;
      if (text !== null) {
        const id = `${s.id}-${(s.changed ?? 0).toString(36)}`;
        const name = `${s.name} (other device)`;
        writes.push([docKey(id), renamed(doc, name)]);
        if (picture) writes.push([pictureKey(id), picture]);
        byId.set(id, { ...toPhone(s, !!picture), id, name, ...ALONE });
        continue;
      }
    }
    writes.push([docKey(s.id), doc]);
    if (picture) writes.push([pictureKey(s.id), picture]);
    byId.set(s.id, toPhone(s, !!picture));
  }

  const phoneBin = await readStore<Binned[]>(BIN, []);
  const binById = new Map(phoneBin.map((b) => [b.info.id, b]));
  for (const b of takeBin) {
    if (byId.has(b.info.id)) continue;
    const doc = localStorage.getItem(siteBinDoc(b.info.id));
    if (!doc) continue;
    writes.push([docKey(b.info.id), doc]);
    const picture = pictures.get(b.info.id);
    if (picture) writes.push([pictureKey(b.info.id), picture]);
    binById.set(b.info.id, { info: toPhone(b.info, !!picture), deleted: b.deleted });
    seen[b.info.id] = b.info.changed ?? 0;
  }

  const gone = await readStore<Gone[]>(GONE, []);
  const goneIds = new Set(gone.map((g) => g.id));
  const newGone = siteGone.filter((g) => g?.id && !goneIds.has(g.id)).map((g) => ({ ...g, code: '' }));

  if (!writes.length && !newGone.length) return;
  writes.push([LIST, JSON.stringify([...byId.values()])]);
  writes.push([BIN, JSON.stringify([...binById.values()])]);
  if (newGone.length) writes.push([GONE, JSON.stringify([...gone, ...newGone])]);
  writes.push([SEEN, JSON.stringify(seen)]);
  await AsyncStorage.multiSet(writes);
}

let started: Promise<void> | null = null;

/** Copies in the website's circuits from this browser, once per start; circuits.ts waits for it. */
export function importSiteCircuits(): Promise<void> {
  started ??= run().catch(() => undefined);
  return started;
}
