// A phone for the tests, without React Native: the app's own circuits.ts, sync.ts and desk-keep.ts, with
// what's round them (the phone's storage, the account, notes on the screen) kept in memory. Node runs the
// TypeScript as it is; the hooks below only find files the way Metro does and put the stand-ins in.
//
//   node --test --test-force-exit "tests/*.test.mjs"
//
// (Forced, since sync.ts leaves timers behind for its next try.)
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath } from 'node:url';

/** Each phone's own stand-ins, by number: the app's modules keep what they've read, so each gets its own. */
const phones = (globalThis.phones = []);

/** What each stand-in exports; `p` is the phone. */
const STAND_INS = {
  'react-native': 'export const AppState = { addEventListener: (_, fn) => { p.toFront = () => fn("active"); } };',
  './storage': 'export default p.storage;',
  './siteImport': 'export const importSiteCircuits = async () => undefined;',
  './dialog': 'export const note = (text) => void p.notes.push(text); export const alert = () => undefined;',
  './account':
    'export const getAccount = () => ({ ready: true, session: { user: { id: "me" } }, profile: p.account.named ? { id: "me" } : null });' +
    'export const onAccountChange = () => () => undefined; export const idOf = (a) => a?.session?.user.id ?? null;',
  './supabase':
    'export const supabase = p.account; export const fetchPicture = (url) => p.account.picture(url); export const pictureUrl = (path) => path;' +
    'export const linkFor = (code) => `/c/${code}`;',
  './examples':
    'export const EXAMPLES = [{ name: "NAND gate" }, { name: "555 clock" }]; export const examplePicture = (i) => `${i}.jpg`;' +
    'export const readExampleDoc = async (i) => p.examples[i] ?? null;',
  'expo-clipboard': '',
  '@react-navigation/native': `export * from ${JSON.stringify(import.meta.resolve('@react-navigation/core'))};`,
};

registerHooks({
  resolve(specifier, context, next) {
    const phone = /[?&]phone=(\d+)/.exec(context.parentURL ?? '')?.[1];
    if (phone === undefined)
      return specifier.includes('?phone=')
        ? { url: specifier, format: 'module-typescript', shortCircuit: true }
        : next(specifier, context);
    if (specifier in STAND_INS)
      return { url: `stand-in:${specifier}?phone=${phone}`, format: 'module', shortCircuit: true };
    if (!specifier.startsWith('.')) return next(specifier, context);
    const file = new URL(specifier, context.parentURL);
    for (const end of ['.ts', '.tsx']) {
      const url = new URL(`${file.pathname}${end}`, file);
      if (existsSync(fileURLToPath(url)))
        return { url: `${url.href}?phone=${phone}`, format: 'module-typescript', shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    const m = /^stand-in:(.+)\?phone=(\d+)$/.exec(url);
    if (!m) return next(url, context);
    return {
      format: 'module',
      source: `const p = globalThis.phones[${m[2]}]; ${STAND_INS[m[1]]}`,
      shortCircuit: true,
    };
  },
});

/** A new phone, signed in to `account`; or one that had the app before, with what's in its `storage`. */
export async function newPhone(account = new Account(), storage = new Storage()) {
  const n = phones.length;
  const p = { storage, account, notes: [], examples: [], toFront: () => undefined };
  phones.push(p);
  /** One of the app's files as this phone has it. `start`: as the app starts again, with nothing read yet. */
  const from = (file, start = '') => import(new URL(`../src/${file}.ts?phone=${n}${start}`, import.meta.url).href);
  const circuits = await from('circuits');
  const sync = await from('sync');
  Object.assign(p, { circuits, sync });
  const { DeskKeep } = await from('desk-keep');
  // Following the account starts by itself, and syncs once.
  await circuits.listCircuits();
  await sync.syncNow();
  return { ...p, circuits, sync, DeskKeep, from };
}

/** The phone's storage. `full` makes it refuse what's written. */
class Storage {
  items = new Map();
  full = false;
  /** Runs when a circuit's document is about to be written: what else happens in that moment. */
  beforeWrite = async () => undefined;

  async getItem(k) {
    return this.items.get(k) ?? null;
  }
  async setItem(k, v) {
    if (k.startsWith('circuits/doc/')) await this.beforeWrite(k);
    if (this.full) throw new Error('database or disk is full');
    this.items.set(k, v);
  }
  async multiSet(pairs) {
    for (const [k, v] of pairs) await this.setItem(k, v);
  }
  async multiRemove(keys) {
    for (const k of keys) this.items.delete(k);
  }
}

/** An account's circuits, and the few calls sync.ts makes to them. */
export class Account {
  rows = [];
  clock = 0;
  /** Runs while a circuit's document is on its way down. */
  whileFetching = async () => undefined;
  /** Runs while a picture is on its way up. */
  whileUploading = async () => undefined;
  /** The kind of each picture it was sent, by name. */
  pictures = new Map();
  storage = {
    from: () => ({
      upload: async (name, _bytes, { contentType }) => {
        await this.whileUploading();
        this.pictures.set(name, contentType);
        return { error: null };
      },
      remove: async (names) => (names.forEach((n) => this.pictures.delete(n)), {}),
    }),
  };
  /** Whether a name has been picked. */
  named = true;
  /** How many of the next circuits sent arrive without the phone hearing that they did. */
  unheard = 0;
  /** Whether nothing gets there at all. */
  offline = false;
  /** How many of the next documents asked for don't come. */
  unread = 0;
  /** How many of the next circuits to delete aren't. */
  undeleted = 0;
  /** What the person does between a circuit arriving in the account and the phone hearing of it, once. */
  onceSent = null;
  /** The same while the list of circuits is on its way down. */
  onceListing = null;
  /** Whether answers come back with nothing in them. */
  empty = false;
  /** What comes back when a circuit's picture is asked for. */
  picture = async () => null;
  /** What the database says to a circuit it won't have, if it won't. */
  refuse = () => null;
  /** Whether the sign-in still holds. Without it the account answers with the public circuits only. */
  signedIn = true;
  auth = { getSession: async () => ({ data: { session: this.signedIn ? { user: { id: 'me' } } : null } }) };

  stamp() {
    return new Date(Date.UTC(2026, 11, 1) + ++this.clock * 1000).toISOString();
  }

  add(doc, row = {}) {
    const n = this.rows.length + 1;
    const full = {
      id: `r${n}`,
      link_code: `code${n}`,
      owner: 'me',
      title: 'Mine',
      description: '',
      tags: [],
      parts: {},
      visibility: 'private',
      picture_path: null,
      picture_custom: false,
      remix_of: null,
      is_remix: false,
      created_at: this.stamp(),
      updated_at: this.stamp(),
      ...row,
      doc: structuredClone(doc),
    };
    this.rows.push(full);
    return full;
  }

  /** Changed on another device; or, with no `doc`, only the row (someone liked it). */
  change(row, doc = row.doc, more = {}) {
    Object.assign(row, more, { doc: structuredClone(doc), updated_at: this.stamp() });
  }

  from() {
    return new Query(this);
  }

  /** A shared circuit by its link, whoever asks. */
  async rpc(_, { code }) {
    if (this.offline) throw new Error('Network request failed');
    return { data: structuredClone(this.rows.filter((r) => r.link_code === code)), error: null };
  }
}

class Query {
  op = 'select';
  columns = '';
  body = {};
  filters = [];
  one = false;

  constructor(account) {
    this.account = account;
  }
  select(columns = '*') {
    this.columns = columns;
    return this;
  }
  update(body) {
    Object.assign(this, { op: 'update', body });
    return this;
  }
  insert(body) {
    Object.assign(this, { op: 'insert', body });
    return this;
  }
  delete() {
    this.op = 'delete';
    return this;
  }
  eq(column, value) {
    this.filters.push([column, value]);
    return this;
  }
  single() {
    this.one = true;
    return this;
  }
  maybeSingle() {
    return this.single();
  }
  async run() {
    const { account } = this;
    const failed = { data: null, error: { message: 'Network request failed' } };
    if (account.offline) return failed;
    if (this.op === 'delete' && account.undeleted > 0) return (account.undeleted--, failed);
    if (this.op === 'select' && this.columns === 'doc' && account.unread > 0) return (account.unread--, failed);
    const refused = ['insert', 'update'].includes(this.op) && this.body.doc && account.refuse(this.body);
    if (refused) return { data: null, error: refused };
    const seen = account.signedIn ? account.rows : account.rows.filter((r) => r.visibility === 'public');
    const inserted = this.op === 'insert';
    const hit = inserted
      ? [account.add(this.body.doc, this.body)]
      : seen.filter((r) => this.filters.every(([k, v]) => r[k] === v));
    if (this.op === 'update') for (const r of hit) account.change(r, this.body.doc ?? r.doc, this.body);
    if (this.op === 'delete') account.rows = account.rows.filter((r) => !hit.includes(r));
    if (this.body.doc && account.unheard > 0) {
      account.unheard--;
      return failed;
    }
    const now = this.body.doc ? 'onceSent' : this.columns.startsWith('id, link_code') ? 'onceListing' : null;
    const act = now && account[now];
    if (now) account[now] = null;
    await act?.();
    if (account.empty) return { data: null, error: null };
    const data = structuredClone(hit);
    if (this.op === 'select' && this.columns === 'doc') await account.whileFetching();
    return { data: this.one ? (data[0] ?? null) : data, error: null };
  }
  then(ok, no) {
    return this.run().then(ok, no);
  }
}
