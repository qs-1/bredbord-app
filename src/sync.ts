// Keeps the signed-in account's circuits and the phone's in step. Every circuit of the account is
// saved there (private ones as 'private', seen by nobody else), so signing in on another phone brings
// them all back. Changes go up a few seconds after they're made; the account's copies come down when
// the person signs in, the app comes back to the front, or My circuits is pulled down; when the
// account can't be reached, changes try again every half minute. A circuit changed on the phone and
// not yet saved keeps the phone's version; if the account's copy was changed on another device
// meanwhile, that version is kept as a private copy first, so neither is lost.
//
// Circuits go up and come down as they're stored: one made with a newer version of Bredbord may have
// things in it that this one's desk doesn't know, and they stay in it.
//
// Signing in: circuits made while signed out join the account. Signing out: they stay on the phone,
// out of sight, until that account signs in again.
import { AppState } from 'react-native';
import { getAccount, idOf, onAccountChange, type Account } from './account';
import {
  adopt,
  allCircuits,
  docHash,
  dropDeletedElsewhere,
  fromAccount,
  getCircuit,
  isOnDesk,
  keepTheirs,
  markSent,
  markSynced,
  onCircuitsChange,
  readCircuit,
  readGone,
  readPicture,
  rowHash,
  setGone,
  setOwner,
  whenKeptAsCopy,
  type Visibility,
  type CircuitInfo,
} from './circuits';
import { note } from './dialog';
import { autoTags } from './parts';
import { fetchPicture, pictureUrl, supabase } from './supabase';

type Online = 'private' | 'link' | 'public';
export const toOnline = (v: Visibility): Online => (v === 'me' ? 'private' : v);
const fromOnline = (v: string): Visibility => (v === 'link' || v === 'public' ? v : 'me');

const same = (a: string[], b: string[]): boolean => a.length === b.length && a.every((t, i) => t === b[i]);

let pictureCustomColumnMissing = false;
function missingPictureCustomColumn(error: { code?: string; message?: string } | null): boolean {
  return !!error && ['42703', 'PGRST204'].includes(error.code ?? '') && /picture_custom/i.test(error.message ?? '');
}

/** What kind of picture a data URL is: a WebP from the desk as it is now, a JPEG from Safari or from before. */
const typeOf = (dataUrl: string): string => (dataUrl.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg');

/** A picture's bytes. An ArrayBuffer: on the phone, Supabase's upload sends a Uint8Array as nothing. */
function bytesOf(dataUrl: string): ArrayBuffer {
  const raw = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out.buffer;
}

/**
 * Where a circuit's picture is in the account. The name ends in .jpg for a WebP too, as on the website: older versions of
 * the app put a JPEG there and delete that name, so there's always one picture of a circuit and never one left behind.
 */
const picturePath = (owner: string, remoteId: string): string => `${owner}/${remoteId}.jpg`;

/** Who's signed in with a name, the only time anything is saved to an account. */
function signedIn(): { uid: string } | null {
  const { session, profile } = getAccount();
  return supabase && session && profile ? { uid: session.user.id } : null;
}

/** The phone has no room left for something that has to be kept before the sync can go on. */
class NoRoom extends Error {}
let saidNoRoom = false;
/** Said once, not at every sync, until there's room again. */
function noRoom(text: string | null): void {
  if (text && !saidNoRoom) note(text);
  saidNoRoom = !!text;
}

// One talk with the account at a time. Sharing, leaving the desk and the timed sync can each ask at
// once: two saves of a circuit not in the account yet each added it, so it was shared twice; and a
// read of the account's circuits while one was being added brought it down as a second copy.
let queue: Promise<unknown> = Promise.resolve();
function oneAtATime<T>(work: () => Promise<T>): Promise<T> {
  const next = queue.catch(() => undefined).then(work);
  queue = next;
  return next;
}

/**
 * Saves one circuit to the account: its row, then its picture if that changed. Throws with the
 * reason when it couldn't. A circuit with nothing on it yet waits until it has something.
 */
export const push = (id: string): Promise<void> => oneAtATime(() => pushOne(id));

async function pushOne(id: string): Promise<void> {
  const me = signedIn();
  if (!supabase || !me) throw new Error('Sign in first');
  const sb = supabase;
  const info = await getCircuit(id);
  if (!info || info.owner !== me.uid) return;
  const doc = await readCircuit(id);
  if (!doc) return;
  const rev = info.rev;
  const fields = {
    title: info.name.slice(0, 60) || 'Untitled circuit',
    description: info.description.slice(0, 500),
    tags: (info.tags ?? autoTags(info.parts)).slice(0, 8),
    parts: info.parts,
    doc,
    visibility: toOnline(info.visibility),
  };
  const fieldsWithPictureCustom = { ...fields, picture_custom: info.pictureCustom };
  const writeFields = pictureCustomColumnMissing ? fields : fieldsWithPictureCustom;

  let remote = info.remote?.owner === me.uid ? info.remote : null;
  let stamp = '';
  let isNew = false;
  const ours = docHash(doc);
  // Only the picture is new: the circuit itself isn't sent, so a newer one from another device is never
  // written over (it comes down instead).
  if (remote && !info.dirty) {
    const sent = pictureToSend(info) ? await sendPicture(info, remote.id, me.uid, info.synced) : null;
    if (sent)
      await markSynced(
        id,
        rev,
        { remote, synced: sent, pictureUp: info.picture, base: info.base ?? ours },
        remote.id,
      );
    return;
  }
  if (remote) {
    const remoteId = remote.id;
    // Only over the copy this phone last saw (its updated_at, `seen`).
    const update = (seen: string) => {
      const write = (f: typeof fields) =>
        sb.from('circuits').update(f).eq('id', remoteId).eq('updated_at', seen).select('updated_at');
      return write(writeFields).then((r) => {
        if (!missingPictureCustomColumn(r.error)) return r;
        pictureCustomColumnMissing = true;
        return write(fields);
      });
    };
    // Something was sent and no answer came: a look at what's there first.
    let seen = info.sent?.length ? null : info.synced;
    let base = info.base;
    for (let tries = 0; ; tries++) {
      if (seen) {
        await markSent(id, ours);
        const { data, error } = await update(seen);
        if (error) throw error;
        if (data?.length) {
          stamp = data[0].updated_at as string;
          break;
        }
        // Someone else is saving it over and over: the next sync has another go.
        if (tries > 4) throw new Error('Couldn’t save to your account');
      }
      // Anything else changed it since (another device, or just a like): look before writing over it.
      const found = await sb.from('circuits').select('title, doc, updated_at').eq('id', remoteId);
      if (found.error) throw found.error;
      if (!found.data) throw new Error('No answer');
      const there = found.data[0];
      // Deleted from the account elsewhere while it was changed here: it goes back up as new.
      if (!there) {
        remote = null;
        break;
      }
      // Changed on another device too: that version is kept as a copy, then this one goes up.
      const theirs = docHash(there.doc);
      if (theirs !== base && theirs !== ours && !info.sent?.includes(theirs))
        await keepTheirs(there.title as string, there.doc, me.uid).catch(() => {
          throw new NoRoom('Also changed on another device, but there’s no room here to keep both versions');
        });
      base = theirs;
      seen = there.updated_at as string;
    }
  }
  if (!remote) {
    // Sent before, with no answer: it may have arrived all the same.
    if (info.sent?.length) {
      const readAll = await pull(me.uid);
      const now = await getCircuit(id);
      if (!now) return;
      if (now.remote && now.remote.id !== info.remote?.id) return pushOne(id);
      if (!readAll) throw new Error('No answer');
    }
    // With no room to say afterwards that it's there, it would be sent as a new one again and again.
    if (!(await markSent(id, rowHash(fields, ours), true)))
      throw new NoRoom(`This phone is full, so “${info.name}” can’t be saved to your account`);
    let { data, error } = await sb
      .from('circuits')
      .insert({ ...writeFields, remix_of: info.remixOf?.remote ?? null, is_remix: !!info.remixOf })
      .select('id, link_code, updated_at')
      .single();
    if (missingPictureCustomColumn(error)) {
      pictureCustomColumnMissing = true;
      const legacy = await sb
        .from('circuits')
        .insert({ ...fields, remix_of: info.remixOf?.remote ?? null, is_remix: !!info.remixOf })
        .select('id, link_code, updated_at')
        .single();
      data = legacy.data as typeof data;
      error = legacy.error;
    }
    if (error) throw error;
    if (!data) throw new Error('Circuit could not be saved');
    remote = { id: data.id as string, code: data.link_code as string, owner: me.uid };
    stamp = data.updated_at as string;
    isNew = true;
  }

  // Before the picture, which can take a while to send: with the connection lost on the way, the circuit would be taken
  // for one that isn't in the account yet, or for one changed on another device.
  await markSynced(id, rev, { remote, synced: stamp, base: ours }, info.remote?.id);
  if ((await getCircuit(id))?.remote?.id !== remote.id) {
    // Deleted here while it was on its way, so what arrived as new is deleted there.
    if (!isNew) return;
    await setGone([...(await readGone()), remote]);
    return flushGone(me.uid);
  }
  const sent = pictureToSend(info) ? await sendPicture(info, remote.id, me.uid, stamp) : null;
  if (sent) await markSynced(id, rev, { remote, synced: sent, pictureUp: info.picture, base: ours }, remote.id);
}

/** The phone has a picture of it the account hasn't got yet. */
const pictureToSend = (c: CircuitInfo): boolean => !!c.picture && c.picture !== c.pictureUp;

/**
 * The circuit's picture up to the account, over the row as it was at `synced`: sending it can take a
 * while, and what another device saved meanwhile mustn't be taken for seen. Resolves to the row's new
 * updated_at, or null when it didn't go (the newer circuit comes down first, then it's tried again).
 */
async function sendPicture(
  info: CircuitInfo,
  remoteId: string,
  uid: string,
  synced: string | null,
): Promise<string | null> {
  const picture = synced ? await readPicture(info.id) : null;
  if (!supabase || !picture || !synced) return null;
  const sb = supabase;
  const path = picturePath(uid, remoteId);
  const up = await sb.storage
    .from('pictures')
    .upload(path, bytesOf(picture), { contentType: typeOf(picture), upsert: true });
  if (up.error) return null;
  const write = (fields: Record<string, unknown>) =>
    sb.from('circuits').update(fields).eq('id', remoteId).eq('updated_at', synced).select('updated_at');
  let { data, error } = await write(
    pictureCustomColumnMissing ? { picture_path: path } : { picture_path: path, picture_custom: info.pictureCustom },
  );
  if (missingPictureCustomColumn(error)) {
    pictureCustomColumnMissing = true;
    ({ data, error } = await write({ picture_path: path }));
  }
  if (error) throw error;
  return (data?.[0]?.updated_at as string | undefined) ?? null;
}

/**
 * Stops unless it's still `uid` who's signed in. With the sign-in run out, the account answers as it does
 * a stranger, with the public circuits only, and the rest would look deleted.
 */
async function stillIn(uid: string): Promise<void> {
  const { data } = await supabase!.auth.getSession();
  if (data.session?.user.id !== uid) throw new Error('Not signed in any more');
}

whenKeptAsCopy((name) => note(`Also changed on another device. That version is kept as “${name}”`));

/** Deletes from the account the circuits deleted on this phone. */
async function flushGone(uid: string): Promise<void> {
  if (!supabase) return;
  const gone = await readGone();
  const left = [];
  for (const g of gone) {
    if (g.owner !== uid) {
      left.push(g);
      continue;
    }
    const { error } = await supabase.from('circuits').delete().eq('id', g.id);
    if (error) left.push(g);
    else await supabase.storage.from('pictures').remove([picturePath(g.owner, g.id)]);
  }
  if (left.length !== gone.length) await setGone(left);
}

/** Brings down what the account has that the phone doesn't, or has newer. False if one that isn't here couldn't be read. */
async function pull(uid: string): Promise<boolean> {
  if (!supabase) return false;
  const sb = supabase;
  await stillIn(uid);
  // Recheck on pulls so the flag starts syncing after the migration is applied.
  pictureCustomColumnMissing = false;
  const columns =
    'id, link_code, title, description, tags, parts, picture_path, visibility, remix_of, is_remix, created_at, updated_at';
  let { data, error } = await sb.from('circuits').select(`${columns}, picture_custom`).eq('owner', uid);
  if (missingPictureCustomColumn(error)) {
    pictureCustomColumnMissing = true;
    const legacy = await sb.from('circuits').select(columns).eq('owner', uid);
    data = legacy.data as typeof data;
    error = legacy.error;
  }
  if (error) throw error;
  await stillIn(uid);
  // An answer cut off before it began isn't an account with nothing in it.
  if (!data) throw new Error('No answer');
  const rows = data;
  const mine = (await allCircuits()).filter((c) => c.owner === uid);
  const gone = new Set((await readGone()).map((g) => g.id));
  const online = new Set(rows.map((r) => r.id as string));
  // Synced before, unchanged since, and no longer in the account: deleted on another phone. One open on
  // the desk stays, and goes back up if it's changed.
  for (const c of mine)
    if (c.remote && c.synced && !c.dirty && !online.has(c.remote.id) && !isOnDesk(c.id))
      await dropDeletedElsewhere(c.id);

  let left = false;
  let readAll = true;
  for (const r of rows) {
    if (gone.has(r.id as string)) continue;
    const here = mine.find((c) => c.remote?.id === r.id);
    if (here?.dirty) continue;
    // Its picture didn't come the last time, unless there's a newer one here to go up.
    if (here && here.synced === r.updated_at && (!here.pictureLate || pictureToSend(here))) continue;
    const { data: full } = await sb.from('circuits').select('doc').eq('id', r.id).single();
    if (!full?.doc) {
      if (!here) readAll = false;
      continue;
    }
    const base = docHash(full.doc);
    const remote = { id: r.id as string, code: r.link_code as string, owner: uid };
    // Sent from here, and the answer never came: it's that one, which goes up again as it is by now.
    const hash = rowHash(r as unknown as Parameters<typeof rowHash>[0], base);
    const sent = here
      ? undefined
      : (await allCircuits()).find(
          (c) => c.owner === uid && c.sent?.includes(hash) && !(c.remote && online.has(c.remote.id)),
        );
    if (sent) {
      await markSynced(sent.id, -1, { remote, synced: r.updated_at as string, base }, sent.remote?.id);
      continue;
    }
    const picture = await fetchPicture(pictureUrl(r.picture_path as string | null, r.updated_at as string));
    let remixOf = here?.remixOf ?? null;
    if (!remixOf && r.is_remix) {
      const { data: o } = r.remix_of
        ? await sb
            .from('circuits')
            .select('title, maker:profiles!circuits_owner_fkey(username)')
            .eq('id', r.remix_of)
            .maybeSingle()
        : { data: null };
      const original = o as { title: string; maker: { username: string } | null } | null;
      remixOf = {
        name: original?.title ?? 'Original removed',
        by: original?.maker?.username ?? '',
        remote: (r.remix_of as string | null) ?? undefined,
      };
    }
    const tags = r.tags as string[];
    const parts = r.parts as Record<string, number>;
    await fromAccount(here ?? null, {
      name: r.title as string,
      description: r.description as string,
      tags: same(tags, autoTags(parts)) ? null : tags,
      visibility: fromOnline(r.visibility as string),
      remixOf,
      remote,
      synced: r.updated_at as string,
      base,
      owner: uid,
      pictureCustom: pictureCustomColumnMissing ? (here?.pictureCustom ?? false) : r.picture_custom === true,
      doc: full.doc,
      picture: picture ?? null,
      pictureLate: picture === undefined || undefined,
      created: new Date(r.created_at as string).getTime(),
      changed: new Date(r.updated_at as string).getTime(),
    }).catch(() => {
      // The others may still fit, and the next sync tries this one again.
      left = true;
    });
  }
  noRoom(left ? 'There’s no room here for some of the circuits in your account' : null);
  return readAll;
}

/** What the account wouldn't take, and how it was then: it isn't sent again until it has changed. */
const refused = new Map<string, number>();

async function pushChanged(uid: string): Promise<void> {
  for (const c of await allCircuits()) {
    if (c.owner !== uid || !(c.dirty || (c.remote && pictureToSend(c))) || refused.get(c.id) === c.rev) continue;
    try {
      await push(c.id);
    } catch (e) {
      // A limit or a rule said no: say so once; being offline just waits for next time.
      const text = (e as { message?: string } | null)?.message ?? '';
      if (e instanceof NoRoom) {
        // The phone is full, not the account: what's in the account already can still go.
        noRoom(text);
        pushSoon(30000);
        continue;
      }
      // The database's own check on a circuit, which is how big it is: the others can still go.
      if (/violates check constraint/.test(text)) {
        refused.set(c.id, c.rev);
        note(`“${c.name}” is too big for your account. It’s still on this phone`);
        continue;
      }
      if (/Too many|most circuits/.test(text)) note(text);
      // Couldn't reach the account: try again in a while, not only at the next change.
      else pushSoon(30000);
      return;
    }
  }
}

let running: Promise<void> | null = null;
let again = false;

/** Everything in step now: deletions, then the account's copies down, then the phone's changes up. */
export function syncNow(): Promise<void> {
  if (running) {
    again = true;
    return running;
  }
  running = (async () => {
    do {
      again = false;
      const me = signedIn();
      if (!me) break;
      try {
        await oneAtATime(async () => {
          await flushGone(me.uid);
          await pull(me.uid);
        });
        await pushChanged(me.uid);
      } catch {
        // Offline: it tries again in a while, and when the app comes back to the front.
        pushSoon(30000);
      }
    } while (again);
  })().finally(() => {
    running = null;
  });
  return running;
}

// Changes go up a few seconds after the last one, not at every step of building.
let timer: ReturnType<typeof setTimeout> | undefined;
function pushSoon(wait = 6000): void {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const me = signedIn();
    if (me && !running) void pushChanged(me.uid).catch(() => undefined);
  }, wait);
}

/** After a circuit changed and the person is done with it for now (leaving the desk): up at once. */
export function syncOnline(id: string): void {
  if (signedIn()) void push(id).catch(() => undefined);
}

// ---------- Following the account ----------

let shownFor: string | null | undefined;
/** The account the phone's own circuits have joined since it was signed in to. */
let adopted: string | null = null;
let followed = 0;
async function follow(a: Account): Promise<void> {
  if (!a.ready) {
    // The person last signed in: their circuits show at once, not when the sign-in has been read.
    const last = idOf(a);
    if (last && shownFor === undefined) setOwner(last);
    return;
  }
  const n = ++followed;
  const uid = a.session?.user.id ?? null;
  let who = uid;
  try {
    // Until a name is picked nothing becomes the account's, unless something has already: it could up to 0.8.0.
    if (uid && !a.profile && !(await allCircuits()).some((c) => c.owner === uid)) who = null;
    if (who && adopted !== who) await adopt(who);
    if (n === followed) adopted = who;
  } catch {
    // The phone couldn't read them, or keep them, just now.
    setTimeout(() => n === followed && void follow(getAccount()), 3000);
  }
  // Signed in or out again meanwhile.
  if (n !== followed) return;
  if (who !== shownFor) {
    shownFor = who;
    setOwner(who);
  }
  if (uid && a.profile) void syncNow();
}

if (supabase) {
  void follow(getAccount());
  onAccountChange((a) => void follow(a));
  AppState.addEventListener('change', (state) => state === 'active' && void syncNow());
  onCircuitsChange(() => {
    if (signedIn()) pushSoon();
  });
} else setOwner(null);
