// The phone app's storage on the website: the calls AsyncStorage has, kept in the browser's IndexedDB
// (one store of text by key). localStorage would run out after a few dozen circuits' pictures.
const DB = 'bredbord-phone';
const STORE = 'kv';

let opened: Promise<IDBDatabase> | null = null;
function db(): Promise<IDBDatabase> {
  opened ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      opened = null;
      reject(req.error ?? new Error('This browser can’t keep circuits'));
    };
  });
  return opened;
}

async function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>[] | void): Promise<T[]> {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction(STORE, mode);
    const reqs = work(tx.objectStore(STORE)) ?? [];
    tx.oncomplete = () => resolve(reqs.map((r) => r.result));
    tx.onerror = () => reject(tx.error ?? new Error('Couldn’t save in this browser'));
    tx.onabort = () => reject(tx.error ?? new Error('Couldn’t save in this browser'));
  });
}

const text = (v: unknown): string | null => (typeof v === 'string' ? v : null);

const storage = {
  async getItem(key: string): Promise<string | null> {
    const [v] = await run('readonly', (s) => [s.get(key)]);
    return text(v);
  },
  async setItem(key: string, value: string): Promise<void> {
    await run('readwrite', (s) => void s.put(value, key));
  },
  async removeItem(key: string): Promise<void> {
    await run('readwrite', (s) => void s.delete(key));
  },
  async multiGet(keys: readonly string[]): Promise<[string, string | null][]> {
    const values = await run('readonly', (s) => keys.map((k) => s.get(k)));
    return keys.map((k, i) => [k, text(values[i])]);
  },
  async multiSet(pairs: readonly (readonly [string, string])[]): Promise<void> {
    await run('readwrite', (s) => void pairs.forEach(([k, v]) => s.put(v, k)));
  },
  async multiRemove(keys: readonly string[]): Promise<void> {
    await run('readwrite', (s) => void keys.forEach((k) => s.delete(k)));
  },
  async getAllKeys(): Promise<string[]> {
    const [keys] = await run('readonly', (s) => [s.getAllKeys()]);
    return (keys as IDBValidKey[]).map(String);
  },
};

export default storage;
