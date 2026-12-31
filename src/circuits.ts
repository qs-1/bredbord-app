// The circuits on this phone ("My circuits"). Each belongs to an account (saved there too, by
// sync.ts) or, when made while signed out, to this phone only. My circuits shows the signed-in
// account's, or the phone's when signed out; the others stay here, out of sight, until their account
// signs in again.
//
// The list (everything but the documents) is one small entry, read to draw the home screen; each
// circuit's document and its picture are entries of their own, read only when wanted.
//
// Nobody loses a circuit: what's written over is always something the writer had seen (`over` in
// saveCircuit), another version found there is kept as a copy first (keepTheirs), and the account's
// copies are kept just as they come, so what a newer version of the app put in one stays in it. The
// same rules as the website's src/app/circuits.ts.
import AsyncStorage from './storage';
import { importSiteCircuits } from './siteImport';
import { boardsOf, partsOf, type BoardCount, type PartCounts } from './parts';

/** Who can open a circuit: its owner only, anyone with its link, or everyone (in Community). */
export type Visibility = 'me' | 'link' | 'public';

export interface CircuitInfo {
  id: string;
  name: string;
  description: string;
  /** Tags the user set, or null to use the ones worked out from the parts. */
  tags: string[] | null;
  visibility: Visibility;
  /** Where it was remixed from, if it was: a name and who made it, and the shared original's id. */
  remixOf: { name: string; by: string; remote?: string } | null;
  /** Its copy in the account: the circuit's id there, its link's code, and whose it is. */
  remote: { id: string; code: string; owner: string } | null;
  /** The parts in it by kind, worked out each time it's saved. */
  parts: PartCounts;
  /** Its boards as Parts lists them, kept with the parts so both show at once (missing on older records). */
  boards?: BoardCount[];
  created: number;
  changed: number;
  /** Bumped whenever the picture is retaken, so the home screen knows to read it again. */
  picture: number;
  /** The picture was framed by the person, so it isn't retaken from above when the circuit changes. */
  pictureCustom: boolean;
  /** The account (its user id) that keeps it, or null: made while signed out, on this phone only. */
  owner: string | null;
  /** Changed since it was last saved to the account. */
  dirty: boolean;
  /** Counts its changes, so a save to the account that raced a change leaves it marked changed. */
  rev: number;
  /** The account's copy's updated_at when the two last matched. */
  synced: string | null;
  /** The `picture` stamp last saved to the account. */
  pictureUp: number;
  /** How wide the picture is, in pixels, when this phone's desk took it. Not there for one from when they were 480. */
  pictureWidth?: number;
  /**
   * docHash of the circuit as it was when the phone and the account last matched. updated_at moves
   * for likes and remixes too, so this is what tells a real change made on another device.
   */
  base?: string;
  /**
   * What's been sent to the account since the two last matched: docHash of a change, `rowHash` of a new circuit. An answer
   * can be lost on the way back: what's found there then is this circuit, not another one or another device's.
   */
  sent?: string[];
  /** Fills the space the account's answer will need, so a circuit that went up can always be marked so. */
  room?: string;
  /** Its picture in the account didn't come when it was last asked for. */
  pictureLate?: boolean;
}

/**
 * A short fingerprint of a circuit's document, the same however its keys are ordered (the database
 * hands JSON back with its keys reordered). The same as the website's, in src/app/circuits.ts.
 */
export function docHash(doc: unknown): string {
  const canon = (v: unknown): string =>
    Array.isArray(v)
      ? `[${v.map(canon).join(',')}]`
      : v && typeof v === 'object'
        ? `{${Object.keys(v)
            .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
            .sort()
            .map((k) => `${JSON.stringify(k)}:${canon((v as Record<string, unknown>)[k])}`)
            .join(',')}}`
        : (JSON.stringify(v) ?? 'null');
  const text = canon(doc);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  return `${(h >>> 0).toString(36)}.${text.length}`;
}

/** What changes in a part as the circuit runs: its switches, and what it writes in its memories. */
const RUNNING = { state: undefined, data: undefined, eeprom: undefined };

/**
 * The same circuit in two stored texts, whatever it's called in each: a new name isn't another version.
 * With `running`, what changes in it while it runs doesn't count either.
 */
function sameCircuit(a: string, b: string, running = false): boolean {
  if (a === b) return true;
  const [x, y] = [a, b].map((text) => {
    let doc: { parts?: object[] } | null;
    try {
      doc = JSON.parse(text) as { parts?: object[] } | null;
    } catch {
      return null;
    }
    if (!doc || typeof doc !== 'object') return null;
    const parts = running && Array.isArray(doc.parts) ? doc.parts.map((p) => ({ ...p, ...RUNNING })) : doc.parts;
    return docHash({ ...doc, parts, name: undefined });
  });
  return x !== null && x === y;
}

const LIST = 'circuits/list';
/** Circuits deleted here whose account copies are still to be deleted (when back online). */
const GONE = 'circuits/gone';
/** Deleted circuits, kept on this phone for BIN_DAYS (their documents and pictures stay where they were). */
const BIN = 'circuits/bin';
const docKey = (id: string): string => `circuits/doc/${id}`;
const pictureKey = (id: string): string => `circuits/picture/${id}`;

/**
 * A list kept in the phone's storage, empty if there's none yet. Throws when the phone can't read it, after a few tries:
 * taken for an empty one it would be written back as that, with every circuit gone from it.
 */
async function readList<T>(key: string): Promise<T[]> {
  for (let tries = 1; ; tries++) {
    let text: string | null;
    try {
      await importSiteCircuits();
      text = await AsyncStorage.getItem(key);
    } catch (e) {
      if (tries === 3) throw e;
      await new Promise((again) => setTimeout(again, 100 * tries));
      continue;
    }
    try {
      const list = JSON.parse(text ?? '[]') as unknown;
      return Array.isArray(list) ? (list as T[]) : [];
    } catch {
      return [];
    }
  }
}

const listeners = new Set<() => void>();
let cache: CircuitInfo[] | null = null;

export function onCircuitsChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}
const tell = (): void => listeners.forEach((fn) => fn());

async function writeList(list: CircuitInfo[], quietly = false): Promise<void> {
  cache = list;
  await AsyncStorage.setItem(LIST, JSON.stringify(list));
  if (!quietly) tell();
}

/** Records from before a field existed get its default. */
function upgrade(c: Partial<CircuitInfo> & { id: string; name: string }): CircuitInfo {
  const now = Date.now();
  return {
    description: '',
    tags: null,
    visibility: 'me',
    remixOf: null,
    remote: null,
    parts: {},
    created: now,
    changed: now,
    picture: 0,
    pictureCustom: false,
    // Shared before accounts kept everything: it's that account's.
    owner: c.remote?.owner ?? null,
    dirty: true,
    rev: 0,
    synced: null,
    pictureUp: 0,
    ...c,
  };
}

async function all(): Promise<CircuitInfo[]> {
  // Someone else may have read it, and changed it, meanwhile.
  return cache ?? (await readList<CircuitInfo>(LIST).then((list) => (cache ??= list.map(upgrade))));
}

// Whose circuits show: set by sync.ts once the saved sign-in has been read. Until then the list waits,
// so the phone's own circuits don't flash up before the account's.
let owner: string | null = null;
let ownerKnown: () => void = () => undefined;
const ownerReady = new Promise<void>((done) => {
  ownerKnown = done;
  setTimeout(done, 4000);
});

export function setOwner(next: string | null): void {
  owner = next;
  ownerKnown();
  tell();
}

/** The circuits that show: the signed-in account's, or the phone's own when signed out. Newest change first. */
export async function listCircuits(): Promise<CircuitInfo[]> {
  await ownerReady;
  return (await all()).filter((c) => c.owner === owner).sort((a, b) => b.changed - a.changed);
}

/** Every circuit on the phone, whoever's it is. */
export async function allCircuits(): Promise<CircuitInfo[]> {
  return [...(await all())];
}

/** The circuit, if the list has been read already. */
export function circuitNow(id: string): CircuitInfo | null {
  return cache?.find((c) => c.id === id) ?? null;
}

export async function getCircuit(id: string): Promise<CircuitInfo | null> {
  return (await all()).find((c) => c.id === id) ?? null;
}

/** The user's circuit that is `remoteId` in the account, if it's on this phone. */
export async function localOf(remoteId: string): Promise<CircuitInfo | null> {
  return (await listCircuits()).find((c) => c.remote?.id === remoteId) ?? null;
}

const newId = (): string => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** A name not already in the list, if that can be read: `base`, then `base 2`, `base 3`… */
export async function freeName(base: string): Promise<string> {
  const taken = new Set((await listCircuits().catch(() => [])).map((c) => c.name));
  let name = base;
  for (let n = 2; taken.has(name); n++) name = `${base} ${n}`;
  return name;
}

async function change(id: string, patch: (c: CircuitInfo) => Partial<CircuitInfo>): Promise<void> {
  const list = await all();
  await writeList(list.map((c) => (c.id === id ? { ...c, ...patch(c), dirty: true, rev: c.rev + 1 } : c)));
}

/** A new circuit of the signed-in account (or the phone's): empty (the desk makes the empty document), or holding `doc`. */
export async function createCircuit(
  name: string,
  doc?: unknown,
  extra: Partial<Pick<CircuitInfo, 'description' | 'tags' | 'remixOf' | 'owner'>> = {},
): Promise<CircuitInfo> {
  const now = Date.now();
  const info = upgrade({
    id: newId(),
    name,
    created: now,
    changed: now,
    owner,
    ...extra,
    parts: partsOf(doc),
    boards: boardsOf(doc),
  });
  if (doc !== undefined) await AsyncStorage.setItem(docKey(info.id), JSON.stringify(doc));
  await writeList([...(await all()), info]);
  return info;
}

/** The circuit's document as saved, or null for one that has never been saved (a new, empty circuit). */
export async function readCircuit(id: string): Promise<unknown | null> {
  const raw = await AsyncStorage.getItem(docKey(id));
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Writing a circuit takes a few steps with the phone's storage in between: looking at what's there,
// writing the document, then its line in the list. One circuit at a time, so that the desk saving and a
// newer version coming down from the account can't each do half of theirs over the other's.
let writing: Promise<unknown> = Promise.resolve();
function inTurn<T>(work: () => Promise<T>): Promise<T> {
  const next = writing.catch(() => undefined).then(work);
  writing = next;
  return next;
}

/**
 * The circuit for the desk, and the text it's stored as, to save over later: null for one that has
 * never been saved (a new, empty circuit). Throws when it's there and can't be read.
 */
export function openCircuit(id: string): Promise<{ doc: unknown; text: string | null }> {
  return inTurn(async () => {
    const text = await AsyncStorage.getItem(docKey(id));
    return { doc: text === null ? null : (JSON.parse(text) as unknown), text };
  });
}

/**
 * The desk's circuit changed: keeps it, and marks it to go up. `over` is the stored text the desk's
 * changes were made to: if something else is there by now (another device's version that came down),
 * that's kept as a copy first. Resolves to the text now stored, or null when the circuit isn't in the
 * list any more. Throws when the phone wouldn't keep it.
 */
export function saveCircuit(id: string, doc: unknown, over: string | null): Promise<string | null> {
  return inTurn(async () => {
    const info = await getCircuit(id);
    if (!info) return null;
    const text = JSON.stringify(doc);
    const there = await AsyncStorage.getItem(docKey(id));
    const mine = there === null || (over !== null && sameCircuit(there, over)) || sameCircuit(there, text);
    if (!mine) await keepTheirs(info.name, JSON.parse(there), info.owner);
    await AsyncStorage.setItem(docKey(id), text);
    await change(id, () => ({ changed: Date.now(), parts: partsOf(doc), boards: boardsOf(doc) }));
    return text;
  });
}

/** Called with the copy's name when another version of a circuit was kept as a copy. */
let onKeptTheirs: (name: string) => void = () => undefined;
export const whenKeptAsCopy = (fn: (name: string) => void): void => void (onKeptTheirs = fn);

/**
 * Another device's version of a circuit, kept beside it as a private copy before it's written over:
 * just as it is, even if this version of the app can't open it. Throws when the phone wouldn't keep it,
 * and then it mustn't be written over.
 */
export async function keepTheirs(title: string, raw: unknown, whose: string | null): Promise<void> {
  if (raw === null || raw === undefined) return;
  // A circuit running on two devices writes its memories on both, over and over. The copy already made
  // of it takes the newest, rather than another being made each time.
  const text = JSON.stringify(raw);
  const list = await all();
  for (const c of list) {
    if (c.owner !== whose || !c.name.startsWith(`${title} (other device`)) continue;
    const there = await AsyncStorage.getItem(docKey(c.id));
    if (there === null || !sameCircuit(there, text, true)) continue;
    await AsyncStorage.setItem(docKey(c.id), JSON.stringify({ ...(raw as object), name: c.name }));
    await change(c.id, () => ({ changed: Date.now() }));
    return;
  }
  const taken = new Set(list.map((c) => c.name));
  let name = `${title} (other device)`;
  for (let n = 2; taken.has(name); n++) name = `${title} (other device ${n})`;
  await createCircuit(name, typeof raw === 'object' ? { ...raw, name } : raw, { owner: whose });
  onKeptTheirs(name);
}

// ---------- On the desk ----------

/** The circuits on a desk now, and what to call when the account's newer version takes one's place. */
const desks = new Map<string, Set<() => void>>();
export function holdOnDesk(id: string, replaced: () => void): () => void {
  // One circuit can be on two: framing its picture opens a desk over the one it was asked from.
  const there = desks.get(id) ?? new Set();
  desks.set(id, there.add(replaced));
  return () => {
    there.delete(replaced);
    if (!there.size && desks.get(id) === there) desks.delete(id);
  };
}
const replacedOnDesk = (id: string): void => desks.get(id)?.forEach((fn) => fn());
export const isOnDesk = (id: string): boolean => desks.has(id);

/** Title, description, tags or who can open it. */
export async function updateCircuit(
  id: string,
  patch: Partial<Pick<CircuitInfo, 'name' | 'description' | 'tags' | 'visibility'>>,
): Promise<void> {
  await change(id, () => patch);
}

/** A copy beside it, with its picture; "Name copy". */
export async function duplicateCircuit(id: string): Promise<CircuitInfo | null> {
  const from = await getCircuit(id);
  if (!from) return null;
  const doc = await readCircuit(id);
  const copy = await createCircuit(await freeName(`${from.name} copy`), doc ?? undefined, {
    description: from.description,
    tags: from.tags,
    remixOf: from.remixOf,
  });
  const picture = await readPicture(id);
  if (picture) await savePicture(copy.id, picture, from.pictureCustom, from.pictureWidth);
  return copy;
}

/** Pictures read or saved since the app started, so one seen once shows at once after. */
const pictures = new Map<string, string | null>();

/** The picture if it's been read already (null: it has none), or undefined: not read yet. */
export function pictureNow(id: string): string | null | undefined {
  return pictures.get(id);
}

/**
 * `picture` is a data URL; `custom` when the person framed it (otherwise it's the automatic one, from above); `width` when
 * the desk just took it.
 * The circuit itself hasn't changed: sync.ts sends the picture without it.
 */
export async function savePicture(id: string, picture: string, custom = false, width?: number): Promise<void> {
  await AsyncStorage.setItem(pictureKey(id), picture);
  pictures.set(id, picture);
  const list = await all();
  const now = { picture: Date.now(), pictureCustom: custom, pictureWidth: width };
  await writeList(list.map((c) => (c.id === id ? { ...c, ...now } : c)));
}

/** How wide the desk's pictures are (PICTURE in the website's src/view/picture.ts). */
export const PICTURE_WIDTH = 1200;

export async function readPicture(id: string): Promise<string | null> {
  const known = pictures.get(id);
  if (known !== undefined) return known;
  const read = await AsyncStorage.getItem(pictureKey(id));
  pictures.set(id, read);
  return read;
}

/**
 * Moves it to Deleted, on this phone for BIN_DAYS; its account copy, if it has one, is deleted by
 * sync.ts (now, or once online), so a shared one's link stops working at once.
 */
export async function deleteCircuit(id: string): Promise<void> {
  const c = await getCircuit(id);
  if (!c) return;
  if (c.remote) await setGone([...(await readGone()), c.remote]);
  await writeBin([...(await bin()).filter((b) => b.info.id !== id), { info: c, deleted: Date.now() }]);
  await writeList((await all()).filter((x) => x.id !== id));
}

// ---------- Deleted ----------

/** How long a deleted circuit stays in Deleted. */
export const BIN_DAYS = 30;

export interface Binned {
  info: CircuitInfo;
  /** When it was deleted. */
  deleted: number;
}

let binCache: Binned[] | null = null;

async function bin(): Promise<Binned[]> {
  return binCache ?? (await readList<Binned>(BIN).then((list) => (binCache ??= list)));
}

async function writeBin(list: Binned[]): Promise<void> {
  binCache = list;
  await AsyncStorage.setItem(BIN, JSON.stringify(list));
  tell();
}

/** The signed-in account's (or the phone's) deleted circuits, last deleted first; old ones go for good. */
export async function listBin(): Promise<Binned[]> {
  await ownerReady;
  const all = await bin();
  const cutoff = Date.now() - BIN_DAYS * 24 * 60 * 60 * 1000;
  const old = all.filter((b) => b.deleted < cutoff);
  if (old.length) {
    await AsyncStorage.multiRemove(old.flatMap((b) => [docKey(b.info.id), pictureKey(b.info.id)]));
    await writeBin(all.filter((b) => b.deleted >= cutoff));
  }
  return (binCache ?? []).filter((b) => b.info.owner === owner).sort((a, b) => b.deleted - a.deleted);
}

/**
 * Back in My circuits, private: its account copy was deleted with it, so it goes up again as a new
 * one (a shared one gets a new link, without its likes).
 */
export async function restoreCircuit(id: string): Promise<CircuitInfo | null> {
  const from = (await bin()).find((b) => b.info.id === id);
  if (!from) return null;
  const back: CircuitInfo = {
    ...from.info,
    visibility: 'me',
    remote: null,
    synced: null,
    base: undefined,
    pictureUp: 0,
    dirty: true,
    rev: from.info.rev + 1,
  };
  await writeBin((await bin()).filter((b) => b.info.id !== id));
  await writeList([...(await all()), back]);
  return back;
}

/** Gone for good: out of Deleted, with its document and picture. */
export async function deleteForever(id: string): Promise<void> {
  await AsyncStorage.multiRemove([docKey(id), pictureKey(id)]);
  pictures.delete(id);
  await writeBin((await bin()).filter((b) => b.info.id !== id));
}

async function dropCircuit(id: string): Promise<void> {
  await AsyncStorage.multiRemove([docKey(id), pictureKey(id)]);
  pictures.delete(id);
  await writeList((await all()).filter((c) => c.id !== id));
}

// ---------- For sync.ts ----------

export type Gone = NonNullable<CircuitInfo['remote']>;
export const readGone = (): Promise<Gone[]> => readList<Gone>(GONE);
export async function setGone(list: Gone[]): Promise<void> {
  await AsyncStorage.setItem(GONE, JSON.stringify(list));
}

/**
 * Saved to the account as it was at `rev`: still changed if it changed again meanwhile. `was` is its id there when it was
 * sent: deleted and brought back since, it's a new circuit, and the answer is about the old one.
 */
export async function markSynced(
  id: string,
  rev: number,
  done: Pick<CircuitInfo, 'remote' | 'synced' | 'base'> & { pictureUp?: number },
  was: string | undefined,
): Promise<void> {
  const list = await all();
  await writeList(
    list.map((c) =>
      c.id === id && c.remote?.id === was
        ? {
            ...c,
            remote: done.remote,
            synced: done.synced,
            base: done.base ?? c.base,
            pictureUp: done.pictureUp ?? c.pictureUp,
            sent: undefined,
            room: undefined,
            dirty: c.rev !== rev,
          }
        : c,
    ),
  );
}

/** `sent` for a new circuit: its document, and what tells it from another one made from the same example. */
export const rowHash = (row: { title: string; description: string; tags: string[]; visibility: string }, doc: string) =>
  docHash([row.title, row.description, row.tags, row.visibility, doc]);
/** More than an account's answer adds to a circuit's line in the list. */
const ROOM = ' '.repeat(300);

/** About to be sent to the account as `hash`: see `sent`. Nobody has to hear of it. False if there's no room to note it. */
export async function markSent(id: string, hash: string, isNew = false): Promise<boolean> {
  if ((await getCircuit(id))?.sent?.includes(hash)) return true;
  const room = isNew ? { room: ROOM } : {};
  const list = await all();
  const next = list.map((c) => (c.id === id ? { ...c, ...room, sent: [...(c.sent ?? []), hash].slice(-5) } : c));
  try {
    await writeList(next, true);
    return true;
  } catch {
    if (cache === next) cache = list;
    return false;
  }
}

/** Circuits made while signed out join the account that signs in, deleted ones too. */
export async function adopt(account: string): Promise<void> {
  const binned = await bin();
  if (binned.some((b) => b.info.owner === null))
    await writeBin(binned.map((b) => (b.info.owner === null ? { ...b, info: { ...b.info, owner: account } } : b)));
  const list = await all();
  if (!list.some((c) => c.owner === null)) return;
  await writeList(list.map((c) => (c.owner === null ? { ...c, owner: account, dirty: true, rev: c.rev + 1 } : c)));
}

/** The account was deleted: its circuits go from the phone too. */
export async function forgetAccount(account: string): Promise<void> {
  for (const c of await all()) if (c.owner === account) await dropCircuit(c.id);
  for (const b of await bin()) if (b.info.owner === account) await deleteForever(b.info.id);
  await setGone((await readGone()).filter((g) => g.owner !== account));
}

/** Deleted on another phone: gone from here too, quietly. */
export const dropDeletedElsewhere = dropCircuit;

/**
 * A circuit as the account has it: new to this phone (`here` null), or its row is newer than the phone's
 * copy, which was `here` when the account was asked. Changed or deleted here since then, it's left as it
 * is, for the push to sort out. When only its row is newer (someone liked it, or it got a new title), the
 * document isn't touched; when the circuit is, a desk that has it open hears.
 */
export function fromAccount(
  here: CircuitInfo | null,
  data: Pick<
    CircuitInfo,
    | 'name'
    | 'description'
    | 'tags'
    | 'visibility'
    | 'remixOf'
    | 'remote'
    | 'synced'
    | 'base'
    | 'owner'
    | 'pictureCustom'
    | 'pictureLate'
  > & {
    doc: unknown;
    picture: string | null;
    created: number;
    changed: number;
  },
): Promise<void> {
  return inTurn(async () => {
    const { doc, picture: theirs, ...info } = data;
    const now = here && (await getCircuit(here.id));
    if (here && (!now || now.dirty || now.rev !== here.rev)) return;
    if (!here && (await all()).some((c) => c.remote?.id === info.remote?.id)) return;
    const same = !!now && now.base !== undefined && now.base === info.base;
    const target = here?.id ?? newId();
    if (!same) await AsyncStorage.setItem(docKey(target), JSON.stringify(doc));
    // One framed here that hasn't gone up yet stays: it's what the person asked for.
    const framed = !!now && now.pictureCustom && now.picture !== now.pictureUp;
    const picture = framed ? null : theirs;
    if (picture) {
      await AsyncStorage.setItem(pictureKey(target), picture);
      pictures.set(target, picture);
    }
    const stamp = picture ? Date.now() : 0;
    const list = await all();
    const was = list.find((c) => c.id === target);
    // Renamed, shared or deleted while that was being written: what the person did stands, and goes up.
    if (here && was?.rev !== here.rev) return void (!same && replacedOnDesk(target));
    const next: CircuitInfo = {
      ...(was ?? upgrade({ id: target, name: info.name })),
      ...info,
      pictureCustom: framed || info.pictureCustom,
      ...(same ? { created: now.created, changed: now.changed } : { parts: partsOf(doc), boards: boardsOf(doc) }),
      picture: picture ? stamp : (was?.picture ?? 0),
      pictureUp: picture ? stamp : (was?.pictureUp ?? 0),
      // A JPEG may be a small one from before.
      pictureWidth: picture ? (picture.startsWith('data:image/webp') ? PICTURE_WIDTH : undefined) : was?.pictureWidth,
      dirty: false,
    };
    await writeList(was ? list.map((c) => (c.id === target ? next : c)) : [...list, next]);
    if (!same) replacedOnDesk(target);
  });
}
