// Nobody ever loses a circuit: the ways one used to be written over without a word, on the phone. The same
// rules are tested for the website in its own repository (tests/nothing-lost.test.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Account, newPhone } from './phone.mjs';

/** A board with these wires on it. */
const board = (...ids) => ({
  version: 1,
  boards: [{ id: 'b1', type: 'bb830', x: 0, z: 0 }],
  parts: [],
  wires: ids.map((id, i) => ({
    id,
    a: { board: 'b1', hole: `a${i + 1}` },
    b: { board: 'b1', hole: `j${i + 1}` },
    color: 'red',
  })),
  nextId: 50,
});
const wires = (doc) => doc.wires.map((w) => w.id);

/**
 * The desk and the workbench round it, talking as src/embed.ts and Workbench.tsx do: the desk sends its
 * circuit a moment after each change (`send`), and answers a load.
 */
async function workbench(phone, id, { doc = board(), knows = () => true } = {}) {
  const desk = { doc, sent: 0, waiting: false, inbox: [], outbox: [] };
  const said = [];
  const made = [];
  const keep = new phone.DeskKeep(id, {
    send: (m) => desk.inbox.push(structuredClone(m)),
    make: async (circuit, from) => {
      const name = from ? `${from.name} copy` : 'New';
      const info = await phone.circuits.createCircuit(name, circuit);
      made.push(info);
      return info;
    },
    say: (text) => said.push(text),
    tell: (title, message) => said.push(`${title}. ${message}`),
    cantOpen: (why) => said.push(`closed: ${why}`),
    cantSave: () => said.push('not saved'),
  });
  /** The desk sends what's waiting. */
  const send = () => {
    if (!desk.waiting) return;
    desk.waiting = false;
    desk.outbox.push({ type: 'doc', doc: structuredClone(desk.doc), n: ++desk.sent });
  };
  /** The desk reads what the app sent it. */
  const deskReads = () => {
    for (const m of desk.inbox.splice(0)) {
      if (m.after !== undefined) {
        send();
        if (m.after !== desk.sent) continue;
      }
      if (m.doc.version > 1) {
        desk.outbox.push({ type: 'unopened', key: m.key, error: 'Saved by a newer version' });
        continue;
      }
      const parts = m.doc.parts.filter(knows);
      desk.doc = { ...m.doc, parts };
      desk.outbox.push({
        type: 'loaded',
        key: m.key,
        doc: structuredClone(desk.doc),
        whole: parts.length === m.doc.parts.length,
      });
    }
  };
  /** The app reads what the desk sent it. */
  const appReads = () => {
    for (const m of desk.outbox.splice(0)) {
      if (m.type === 'doc') void keep.changed(m.doc, m.n);
      else if (m.type === 'loaded') void keep.loaded(m.doc, m.key, m.whole);
      else void keep.unopened(m.key, m.error);
    }
  };
  /** Both, until there's nothing left to say. */
  const talk = async () => {
    do {
      deskReads();
      appReads();
      await keep.settled();
    } while (desk.inbox.length || desk.outbox.length);
  };
  const draw = (wire) => {
    desk.doc = { ...desk.doc, wires: [...desk.doc.wires, { ...board('x').wires[0], id: wire }] };
    desk.waiting = true;
  };
  await keep.open();
  await talk();
  return { desk, keep, said, made, draw, send, deskReads, appReads, talk, close: () => keep.close() };
}

/** A circuit in the account, on the phone, and on its desk. */
async function open(doc = board('w1'), options) {
  const account = new Account();
  account.add(doc);
  const phone = await newPhone(account);
  const [info] = await phone.circuits.listCircuits();
  const bench = await workbench(phone, info.id, options);
  const stored = async (id = info.id) => wires(await phone.circuits.readCircuit(id));
  const copy = async () => (await phone.circuits.listCircuits()).find((c) => c.name === 'Mine (other device)');
  return { account, row: account.rows[0], phone, info, stored, copy, ...bench };
}

test('a newer version goes on a desk with nothing unsaved, and later work goes over it', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1', 'laptop2'));
  t.phone.toFront?.();
  await t.phone.sync.syncNow();
  await t.keep.settled();
  await t.talk();
  assert.deepEqual(wires(t.desk.doc), ['w1', 'laptop1', 'laptop2']);
  assert.deepEqual(t.said, ['Updated with the newer version from your account']);
  t.draw('phone1');
  t.send();
  await t.talk();
  await t.phone.sync.syncNow();
  assert.deepEqual(wires(t.row.doc), ['w1', 'laptop1', 'laptop2', 'phone1']);
  assert.equal((await t.phone.circuits.listCircuits()).length, 1);
  t.close();
});

test('a change not sent yet stays, and the newer version is kept as a copy', async () => {
  const t = await open();
  t.draw('phone1');
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.sync.syncNow();
  await t.keep.settled();
  await t.talk();
  assert.deepEqual(wires(t.desk.doc), ['w1', 'phone1']);
  assert.deepEqual(await t.stored(), ['w1', 'phone1']);
  assert.deepEqual(await t.stored((await t.copy()).id), ['w1', 'laptop1']);
  await t.phone.sync.syncNow();
  assert.deepEqual(wires(t.row.doc), ['w1', 'phone1']);
  assert.deepEqual(wires(t.account.rows[1].doc), ['w1', 'laptop1']);
  t.close();
});

test('a change that crosses the newer version on its way isn’t lost either', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.sync.syncNow();
  await t.keep.settled();
  // The load is on its way to the desk as the desk's change is on its way to the app.
  t.draw('phone1');
  t.send();
  await t.talk();
  assert.deepEqual(wires(t.desk.doc), ['w1', 'phone1']);
  assert.deepEqual(await t.stored(), ['w1', 'phone1']);
  assert.deepEqual(await t.stored((await t.copy()).id), ['w1', 'laptop1']);
  t.close();
});

test('a desk that never answers doesn’t save over what it never had', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.sync.syncNow();
  await t.keep.settled();
  t.desk.inbox.length = 0;
  await t.keep.changed(board('w1', 'phone1'));
  assert.deepEqual(await t.stored(), ['w1', 'phone1']);
  assert.deepEqual(await t.stored((await t.copy()).id), ['w1', 'laptop1']);
  t.close();
});

test('a change saved while the newer version was being written isn’t marked as in the account', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1'));
  let saving;
  t.phone.storage.beforeWrite = async () => {
    t.phone.storage.beforeWrite = async () => undefined;
    saving = t.keep.changed(board('w1', 'phone1'), 1);
    await new Promise((r) => setTimeout(r, 5));
  };
  await t.phone.sync.syncNow();
  await saving;
  await t.phone.sync.syncNow();
  assert.deepEqual(wires(t.row.doc), ['w1', 'phone1']);
  assert.deepEqual(await t.stored((await t.copy()).id), ['w1', 'laptop1']);
  t.close();
});

test('a like touches neither the desk nor the circuit', async () => {
  const t = await open();
  const written = [];
  t.phone.storage.beforeWrite = async (key) => void written.push(key);
  t.account.change(t.row, undefined, { title: 'Better name' });
  await t.phone.sync.syncNow();
  await t.keep.settled();
  assert.deepEqual(t.desk.inbox, []);
  assert.deepEqual(written, []);
  const now = await t.phone.circuits.getCircuit(t.info.id);
  assert.deepEqual([now.name, now.synced, now.dirty], ['Better name', t.row.updated_at, false]);
  t.close();
});

test('a like doesn’t take an edit made while the circuits were coming down', async () => {
  const t = await open();
  t.account.change(t.row);
  t.account.whileFetching = () => t.keep.changed(board('w1', 'phone1'), 1);
  await t.phone.sync.syncNow();
  assert.deepEqual(await t.stored(), ['w1', 'phone1']);
  assert.deepEqual(wires(t.row.doc), ['w1', 'phone1']);
  assert.equal(await t.copy(), undefined);
  t.close();
});

const newer = { ...board('w1'), parts: [{ id: 'p1', def: 'dht22', pins: [{ board: 'b1', hole: 'c10' }] }] };

test('a circuit with a part the desk doesn’t know is never saved over: a change makes a copy', async () => {
  const t = await open(newer, { knows: (p) => p.def !== 'dht22' });
  assert.match(t.said.join(), /can’t be shown here/);
  t.draw('phone1');
  t.send();
  t.draw('phone2');
  t.send();
  await t.talk();
  await t.phone.sync.syncNow();
  assert.deepEqual(t.row.doc, newer);
  assert.equal(t.made.length, 1);
  assert.equal(t.account.rows[1].title, 'Mine copy');
  assert.deepEqual(wires(t.account.rows[1].doc), ['w1', 'phone1', 'phone2']);
  t.close();
});

test('so it is with a desk too old to say it left something out', async () => {
  const t = await open(newer, { knows: () => true });
  await t.keep.open();
  t.desk.inbox.length = 0;
  await t.keep.loaded({ ...newer, parts: [] });
  assert.equal(t.keep.partial, true);
  await t.keep.changed(board('w1', 'phone1'));
  assert.deepEqual(await t.phone.circuits.readCircuit(t.info.id), newer);
  t.close();
});

test('a circuit the desk can’t open closes the workbench, and nothing is saved over it', async () => {
  const t = await open({ ...board('w1'), version: 2 });
  assert.deepEqual(t.said, ['closed: Saved by a newer version']);
  await t.keep.changed(board('scratch'));
  assert.deepEqual(await t.stored(), ['w1']);
  t.close();
});

test('the other device’s version is kept even when this desk couldn’t open it', async () => {
  const t = await open();
  await t.keep.changed(board('w1', 'phone1'), 1);
  const theirs = { ...board('w9'), version: 2, future: true };
  t.account.change(t.row, theirs);
  await t.phone.sync.syncNow();
  const raw = await t.phone.circuits.readCircuit((await t.copy()).id);
  assert.deepEqual(raw, { ...theirs, name: 'Mine (other device)' });
  assert.deepEqual(wires(t.row.doc), ['w1', 'phone1']);
  t.close();
});

test('with no room for the other version, nothing is written over it', async () => {
  const t = await open();
  await t.keep.changed(board('w1', 'phone1'), 1);
  t.account.change(t.row, board('w1', 'laptop1'));
  t.phone.storage.full = true;
  await t.phone.sync.syncNow();
  assert.deepEqual(wires(t.row.doc), ['w1', 'laptop1']);
  assert.match(t.phone.notes.join(), /no room/);
  t.close();
});

test('a save the phone refuses is said once, kept in hand and tried again', async () => {
  const t = await open();
  t.phone.storage.full = true;
  await t.keep.changed(board('w1', 'phone1'), 1);
  await t.keep.changed(board('w1', 'phone1', 'phone2'), 2);
  assert.deepEqual(t.said, ['not saved']);
  assert.equal(t.keep.unsaved, true);
  t.phone.storage.full = false;
  await t.keep.settled();
  assert.equal(t.keep.unsaved, false);
  assert.deepEqual(await t.stored(), ['w1', 'phone1', 'phone2']);
  t.close();
});

test('one open on the desk isn’t taken away when it’s deleted on another device', async () => {
  const t = await open();
  t.account.rows = [];
  await t.phone.sync.syncNow();
  t.draw('phone1');
  t.send();
  await t.talk();
  await t.phone.sync.syncNow();
  assert.deepEqual(wires(t.account.rows[0].doc), ['w1', 'phone1']);
  t.close();
});

test('an example becomes a circuit with its first change, and one circuit only', async () => {
  const phone = await newPhone();
  const t = await workbench(phone, null, { doc: board('w1') });
  t.draw('a');
  t.send();
  t.draw('b');
  t.send();
  await t.talk();
  assert.equal(t.made.length, 1);
  assert.deepEqual(wires(await phone.circuits.readCircuit(await t.keep.id)), ['w1', 'a', 'b']);
  // The desk starts over: it's given the circuit as it is now.
  t.desk.sent = 0;
  await t.keep.open();
  await t.talk();
  assert.deepEqual(wires(t.desk.doc), ['w1', 'a', 'b']);
  t.close();
});

const JPEG = 'data:image/jpeg;base64,AAAA';

test('a picture taken on the way out doesn’t send the phone’s older circuit over a newer one', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.circuits.savePicture(t.info.id, JPEG);
  await t.phone.sync.push(t.info.id);
  assert.deepEqual(wires(t.row.doc), ['w1', 'laptop1']);
  await t.phone.sync.syncNow();
  assert.deepEqual(await t.stored(), ['w1', 'laptop1']);
  assert.equal(await t.copy(), undefined);
});

test('a change made elsewhere while the picture goes up still comes down', async () => {
  const t = await open();
  t.draw('phone1');
  t.send();
  await t.talk();
  await t.phone.circuits.savePicture(t.info.id, JPEG);
  t.account.whileUploading = async () => {
    t.account.whileUploading = async () => undefined;
    t.account.change(t.row, board('w1', 'laptop1'));
  };
  await t.phone.sync.push(t.info.id);
  assert.deepEqual(wires(t.row.doc), ['w1', 'laptop1']);
  await t.phone.sync.syncNow();
  assert.deepEqual(await t.stored(), ['w1', 'laptop1']);
});

test('a picture framed on the phone goes up by itself, and a newer circuit doesn’t take its place', async () => {
  const t = await open();
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.circuits.savePicture(t.info.id, JPEG, true);
  await t.phone.sync.syncNow();
  assert.deepEqual(await t.stored(), ['w1', 'laptop1']);
  assert.equal(t.row.picture_custom, true);
  assert.equal(await t.phone.circuits.readPicture(t.info.id), JPEG);
  const info = await t.phone.circuits.getCircuit(t.info.id);
  assert.equal(info.pictureUp, info.picture);
});

test('a picture goes up as the kind it is, over the one that was there, and goes with its circuit', async () => {
  const t = await open();
  for (const type of ['image/jpeg', 'image/webp']) {
    await t.phone.circuits.savePicture(t.info.id, `data:${type};base64,AAAA`);
    await t.phone.sync.push(t.info.id);
    assert.deepEqual([...t.account.pictures.values()], [type]);
  }
  await t.phone.circuits.deleteCircuit(t.info.id);
  await t.phone.sync.syncNow();
  assert.equal(t.account.pictures.size, 0);
});

test('a small picture from before that comes down is known from a sharp one', async () => {
  const t = await open();
  const width = async () => (await t.phone.circuits.getCircuit(t.info.id)).pictureWidth;
  for (const [picture, wide] of [
    ['data:image/webp;base64,AAAA', 1200],
    [JPEG, undefined],
  ]) {
    t.account.picture = async () => picture;
    t.account.change(t.row, t.row.doc);
    await t.phone.sync.syncNow();
    assert.equal(await t.phone.circuits.readPicture(t.info.id), picture);
    assert.equal(await width(), wide);
  }
});

test('a desk under another one still hears of a newer version', async () => {
  const t = await open();
  const heard = [];
  const release = t.phone.circuits.holdOnDesk(t.info.id, () => heard.push('second'));
  release();
  assert.equal(t.phone.circuits.isOnDesk(t.info.id), true);
  t.account.change(t.row, board('w1', 'laptop1'));
  await t.phone.sync.syncNow();
  await t.keep.settled();
  await t.talk();
  assert.deepEqual(wires(t.desk.doc), ['w1', 'laptop1']);
  assert.deepEqual(heard, []);
});

test('with the sign-in run out, nothing is taken for deleted', async () => {
  const account = new Account();
  account.add(board('w1'));
  const phone = await newPhone(account);
  account.signedIn = false;
  await phone.sync.syncNow();
  assert.equal((await phone.circuits.listCircuits()).length, 1);
});

test('a circuit changed on both sides of one browser is kept twice', async () => {
  const phone = await newPhone();
  const site = new Map();
  globalThis.localStorage = { getItem: (k) => site.get(k) ?? null };
  const run = async (n) =>
    (await import(new URL(`../src/siteImport.web.ts?phone=${n}`, import.meta.url))).importSiteCircuits();
  const onSite = (changed, doc) => {
    site.set('breadboard-sim/circuits', JSON.stringify([{ id: 'x', name: 'Mine', changed, dirty: true }]));
    site.set('breadboard-sim/circuit/x', JSON.stringify(doc));
  };
  const read = (k) => JSON.parse(phone.storage.items.get(k));
  // Each start of the page is a module of its own.
  const n = globalThis.phones.findIndex((p) => p.storage === phone.storage);
  const again = () => {
    globalThis.phones.push(globalThis.phones[n]);
    return globalThis.phones.length - 1;
  };
  onSite(1, board('w1'));
  await run(again());
  const list = read('circuits/list');
  phone.storage.items.set('circuits/list', JSON.stringify([{ ...list[0], changed: 5, dirty: true }]));
  phone.storage.items.set('circuits/doc/x', JSON.stringify(board('w1', 'phone1')));
  onSite(9, board('w1', 'site1'));
  await run(again());
  assert.deepEqual(wires(read('circuits/doc/x')), ['w1', 'phone1']);
  const copy = read('circuits/list').find((c) => c.id !== 'x');
  assert.equal(copy.name, 'Mine (other device)');
  assert.deepEqual(wires(read(`circuits/doc/${copy.id}`)), ['w1', 'site1']);
  await run(again());
  assert.equal(read('circuits/list').length, 2);
});

test('a connection lost while its picture goes up doesn’t put a circuit in the account twice', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  await phone.circuits.savePicture(id, 'data:image/jpeg;base64,AAAA');
  account.whileUploading = async () => {
    throw new Error('Network request failed');
  };
  await phone.sync.syncNow();
  account.whileUploading = async () => undefined;
  await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => [r.title, !!r.picture_path]),
    [['Blinky', true]],
  );
  assert.equal((await phone.circuits.listCircuits()).length, 1);
});

test('nor makes the phone’s own changes look like another device’s', async () => {
  const account = new Account();
  account.add(board('w1'));
  const phone = await newPhone(account);
  const [{ id }] = await phone.circuits.listCircuits();
  const edit = async (...ids) => {
    const { text } = await phone.circuits.openCircuit(id);
    await phone.circuits.saveCircuit(id, board(...ids), text);
  };
  await edit('w1', 'w2');
  await phone.circuits.savePicture(id, 'data:image/jpeg;base64,AAAA');
  account.whileUploading = async () => {
    throw new Error('Network request failed');
  };
  await phone.sync.syncNow();
  account.whileUploading = async () => undefined;
  await edit('w1', 'w2', 'w3');
  await phone.sync.syncNow();
  assert.deepEqual(phone.notes, []);
  assert.deepEqual(
    (await phone.circuits.listCircuits()).map((c) => c.name),
    ['Mine'],
  );
  assert.deepEqual(wires(account.rows[0].doc), ['w1', 'w2', 'w3']);
});

test('a list the phone couldn’t read isn’t taken for an empty one', async () => {
  const account = new Account();
  const first = await newPhone(account);
  for (const name of ['One', 'Two', 'Three']) await first.circuits.createCircuit(name, board('w1'));
  await first.circuits.deleteCircuit((await first.circuits.listCircuits()).find((c) => c.name === 'Three').id);
  /** The app started again on the same phone, its storage failing `times` over for each of the lists. */
  const again = async (times) => {
    const phone = await newPhone(account, first.storage);
    const read = first.storage.getItem.bind(first.storage);
    const failed = new Map();
    first.storage.getItem = async (k) => {
      const n = failed.get(k) ?? 0;
      if (!k.startsWith('circuits/doc/') && n < times) {
        failed.set(k, n + 1);
        throw new Error('disk I/O error');
      }
      return read(k);
    };
    const circuits = await phone.from('circuits', '&later');
    circuits.setOwner('me');
    return { circuits, done: () => (first.storage.getItem = read) };
  };
  const names = async (circuits) => (await circuits.listCircuits()).map((c) => c.name).sort();

  // Once, and it's read again.
  const once = await again(1);
  assert.deepEqual(await names(once.circuits), ['One', 'Two']);
  once.done();

  // Every time, and nothing is written over it.
  const always = await again(Infinity);
  await assert.rejects(always.circuits.createCircuit('Four', board('w1')));
  await assert.rejects(always.circuits.listBin());
  always.done();
  await always.circuits.createCircuit('Five', board('w1'));
  assert.deepEqual(await names(always.circuits), ['Five', 'One', 'Two']);
  assert.equal((await always.circuits.listBin()).length, 1);
});

test('a circuit too big for the account doesn’t keep the others out of it, and is said once', async () => {
  const account = new Account();
  account.refuse = ({ title }) => (title === 'Huge' ? { code: '23514', message: 'violates check constraint' } : null);
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Huge', board('w1'));
  await phone.circuits.createCircuit('After', board('w1'));
  await phone.sync.syncNow();
  await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => r.title),
    ['After'],
  );
  assert.deepEqual(phone.notes, ['“Huge” is too big for your account. It’s still on this phone']);
  // Made smaller, it goes.
  account.refuse = () => null;
  const { text } = await phone.circuits.openCircuit(id);
  await phone.circuits.saveCircuit(id, board(), text);
  await phone.sync.syncNow();
  assert.equal(account.rows.length, 2);
});

test('circuits stay the phone’s own until the account they’d join has a name', async () => {
  const account = new Account();
  account.named = false;
  const { storage } = await newPhone();
  await storage.setItem('circuits/list', JSON.stringify([{ id: 'c1', name: 'Mine', owner: null }]));
  const shown = async () => (await (await newPhone(account, storage)).circuits.listCircuits()).map((c) => c.owner);
  assert.deepEqual(await shown(), [null]);
  account.named = true;
  assert.deepEqual(await shown(), ['me']);
});

/** The phone's circuits, by name. */
const names = async (phone) => (await phone.circuits.listCircuits()).map((c) => c.name).sort();
const edit = async (phone, id, ...ids) => {
  const { text } = await phone.circuits.openCircuit(id);
  await phone.circuits.saveCircuit(id, board(...ids), text);
};

test('a new circuit that arrived, with its answer lost, isn’t sent again as another', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  account.unheard = 1;
  await phone.sync.syncNow();
  assert.equal(account.rows.length, 1);
  // Changed before it's tried again, and tried without a look at the account first.
  await edit(phone, id, 'w1', 'w2');
  await phone.sync.push(id);
  await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => wires(r.doc)),
    [['w1', 'w2']],
  );
  assert.deepEqual(await names(phone), ['Blinky']);
});

test('nor comes down beside itself', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  await phone.circuits.createCircuit('Blinky', board('w1'));
  account.unheard = 1;
  await phone.sync.syncNow();
  await phone.sync.syncNow();
  assert.equal(account.rows.length, 1);
  assert.deepEqual(await names(phone), ['Blinky']);
  assert.equal((await phone.circuits.listCircuits())[0].dirty, false);
});

test('changes that arrived, with their answers lost, aren’t another device’s', async () => {
  const account = new Account();
  account.add(board('w1'));
  const phone = await newPhone(account);
  const [{ id }] = await phone.circuits.listCircuits();
  for (const more of [['w2'], ['w2', 'w3']]) {
    await edit(phone, id, 'w1', ...more);
    account.unheard = 1;
    await phone.sync.syncNow();
  }
  await edit(phone, id, 'w1', 'w2', 'w3', 'w4');
  await phone.sync.syncNow();
  assert.deepEqual(phone.notes, []);
  assert.deepEqual(await names(phone), ['Mine']);
  assert.deepEqual(wires(account.rows[0].doc), ['w1', 'w2', 'w3', 'w4']);
});

test('nor after a long time offline since', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w0'));
  account.unheard = 1;
  await phone.sync.syncNow();
  account.offline = true;
  for (let n = 1; n < 9; n++) {
    await edit(phone, id, `w${n}`);
    await phone.sync.push(id).catch(() => undefined);
  }
  account.offline = false;
  await phone.sync.syncNow();
  for (let n = 9; n < 18; n++) {
    await edit(phone, id, `w${n}`);
    account.unheard = n === 9 ? 1 : 0;
    account.offline = n > 9;
    await phone.sync.push(id).catch(() => undefined);
  }
  account.offline = false;
  await phone.sync.syncNow();
  assert.deepEqual(phone.notes, []);
  assert.deepEqual(await names(phone), ['Blinky']);
  assert.deepEqual(
    account.rows.map((r) => wires(r.doc)),
    [['w17']],
  );
});

test('an answer with nothing in it isn’t an account with nothing in it', async () => {
  const account = new Account();
  account.add(board('w1'));
  const phone = await newPhone(account);
  account.empty = true;
  await phone.sync.syncNow();
  assert.deepEqual(await names(phone), ['Mine']);
});

test('a picture that didn’t come is asked for again', async () => {
  const account = new Account();
  account.add(board('w1'), { picture_path: 'me/r1.jpg' });
  account.picture = async () => undefined;
  const phone = await newPhone(account);
  const [{ id }] = await phone.circuits.listCircuits();
  assert.equal(await phone.circuits.readPicture(id), null);
  account.picture = async () => 'data:image/jpeg;base64,AAAA';
  await phone.sync.syncNow();
  assert.equal(await phone.circuits.readPicture(id), 'data:image/jpeg;base64,AAAA');
  account.picture = async () => assert.fail('asked for once more');
  await phone.sync.syncNow();
  assert.deepEqual(await names(phone), ['Mine']);
});

test('circuits an account without a name has already still show', async () => {
  const account = new Account();
  account.named = false;
  const { storage } = await newPhone();
  const list = [
    { id: 'c1', name: 'Mine', owner: 'me' },
    { id: 'c2', name: 'Made signed out', owner: null },
  ];
  await storage.setItem('circuits/list', JSON.stringify(list));
  assert.deepEqual(await names(await newPhone(account, storage)), ['Made signed out', 'Mine']);
});

test('a phone that couldn’t be read as the app started shows its circuits once it can', async () => {
  const { storage } = await newPhone();
  await storage.setItem('circuits/list', JSON.stringify([{ id: 'c1', name: 'Mine', owner: null }]));
  const read = storage.getItem.bind(storage);
  storage.getItem = async (k) => {
    if (k === 'circuits/list') throw new Error('disk I/O error');
    return read(k);
  };
  const phone = await newPhone(new Account(), storage).catch((e) => e);
  assert.ok(phone instanceof Error);
  storage.getItem = read;
  const { circuits } = globalThis.phones.at(-1);
  for (let i = 0; i < 60 && (await circuits.listCircuits())[0]?.owner !== 'me'; i++)
    await new Promise((done) => setTimeout(done, 100));
  assert.deepEqual(
    (await circuits.listCircuits()).map((c) => [c.name, c.owner]),
    [['Mine', 'me']],
  );
});

test('a new circuit has a name even when the list can’t be read', async () => {
  const phone = await newPhone();
  const later = await phone.from('circuits', '&later');
  phone.storage.getItem = async () => {
    throw new Error('blocked');
  };
  assert.equal(await later.freeName('Untitled circuit'), 'Untitled circuit');
});

test('a new circuit that can’t be read to see what it is isn’t sent again', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  account.unheard = 1;
  await phone.sync.syncNow();
  account.unread = 1;
  await phone.sync.push(id).catch(() => undefined);
  await phone.sync.syncNow();
  assert.equal(account.rows.length, 1);
  assert.deepEqual(await names(phone), ['Blinky']);
});

test('a circuit that didn’t arrive isn’t taken for one like it made on another device', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  account.offline = true;
  await phone.sync.push(id).catch(() => undefined);
  account.offline = false;
  account.add(board('w1'), { title: 'For class', description: 'my notes', visibility: 'public' });
  await edit(phone, id, 'w1', 'w2');
  await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => [r.title, r.description, r.visibility, wires(r.doc)]),
    [
      ['For class', 'my notes', 'public', ['w1']],
      ['Blinky', '', 'private', ['w1', 'w2']],
    ],
  );
  assert.deepEqual(await names(phone), ['Blinky', 'For class']);
});

test('a new circuit deleted while it’s on its way doesn’t come back', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  account.onceSent = () => phone.circuits.deleteCircuit(id);
  await phone.sync.syncNow();
  await phone.sync.syncNow();
  assert.deepEqual(account.rows, []);
  assert.deepEqual(await names(phone), []);
  assert.equal((await phone.circuits.listBin()).length, 1);
});

test('nor is it sent when it was deleted before it went', async () => {
  const account = new Account();
  const phone = await newPhone(account);
  const { id } = await phone.circuits.createCircuit('Blinky', board('w1'));
  account.offline = true;
  await phone.sync.push(id).catch(() => undefined);
  account.offline = false;
  account.onceListing = () => phone.circuits.deleteCircuit(id);
  await phone.sync.push(id);
  assert.deepEqual(account.rows, []);
});

test('one deleted and brought back while it’s on its way stays, whatever becomes of the old one', async () => {
  const account = new Account();
  account.add(board('w1'));
  const phone = await newPhone(account);
  const [{ id }] = await phone.circuits.listCircuits();
  await edit(phone, id, 'w1', 'w2');
  account.onceSent = async () => {
    await phone.circuits.deleteCircuit(id);
    await phone.circuits.restoreCircuit(id);
  };
  account.undeleted = 2;
  await phone.sync.push(id);
  for (let i = 0; i < 3; i++) await phone.sync.syncNow();
  assert.deepEqual(await names(phone), ['Mine']);
  assert.deepEqual(
    account.rows.map((r) => wires(r.doc)),
    [['w1', 'w2']],
  );
});

test('a new circuit isn’t sent while the phone has no room to note that it arrived, and the others still are', async () => {
  const account = new Account();
  account.add(board('w1'), { title: 'Other' });
  const phone = await newPhone(account);
  const [other] = await phone.circuits.listCircuits();
  await phone.circuits.createCircuit('Blinky', board('w1'));
  await edit(phone, other.id, 'w1', 'w2');
  const write = phone.storage.setItem;
  phone.storage.setItem = async (k, v) => {
    if (v.includes(' '.repeat(300))) throw new Error('database or disk is full');
    return write.call(phone.storage, k, v);
  };
  for (let i = 0; i < 3; i++) await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => [r.title, wires(r.doc)]),
    [['Other', ['w1', 'w2']]],
  );
  assert.match(phone.notes[0], /full, so “Blinky”/);
  phone.storage.setItem = write;
  await phone.sync.syncNow();
  assert.deepEqual(
    account.rows.map((r) => r.title),
    ['Other', 'Blinky'],
  );
});

test('a picture taken since goes up, rather than the old one it’s still waiting for coming down', async () => {
  const account = new Account();
  account.add(board('w1'), { picture_path: 'me/r1.jpg' });
  account.picture = async () => undefined;
  const phone = await newPhone(account);
  const [{ id }] = await phone.circuits.listCircuits();
  await edit(phone, id, 'w1', 'w2');
  await phone.sync.syncNow();
  account.offline = true;
  await phone.circuits.savePicture(id, 'data:image/jpeg;base64,TkVX');
  await phone.sync.push(id).catch(() => undefined);
  account.offline = false;
  account.picture = async () => 'data:image/jpeg;base64,T0xE';
  await phone.sync.syncNow();
  assert.equal(await phone.circuits.readPicture(id), 'data:image/jpeg;base64,TkVX');
  const [c] = await phone.circuits.listCircuits();
  assert.equal(c.picture, c.pictureUp);
});
