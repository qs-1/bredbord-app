// Trying somebody's circuit, or one of the examples, leaves the phone's own circuits and the account just as they were.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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

const theirs = { owner: 'them', visibility: 'link', title: 'Lamp', description: 'It glows' };

/** A phone with a circuit of the person's own, everything sent, and one somebody else shared in the account. */
async function start() {
  const account = new Account();
  const row = account.add(board('w1'), theirs);
  const phone = await newPhone(account);
  await phone.circuits.createCircuit('Mine', board('m1'));
  await phone.sync.syncNow();
  const { putToPlay } = await phone.from('play');
  const kept = () => ({ phone: [...phone.storage.items], account: structuredClone(account.rows) });
  return { account, row, phone, putToPlay, kept, was: kept() };
}

/** The workbench's part in it, with a desk that sends everything a desk can, as one from before it could be told does. */
async function workbench(phone) {
  const made = [];
  const said = [];
  const keep = new phone.DeskKeep(
    null,
    {
      send: () => assert.fail('nothing of the user’s own goes on this desk'),
      make: async (doc) => {
        made.push(doc);
        return phone.circuits.createCircuit('Made', doc);
      },
      say: (text) => said.push(text),
      tell: (title) => said.push(title),
      cantOpen: (why) => said.push(why),
      cantSave: () => said.push('not saved'),
    },
    true,
  );
  await keep.open();
  void keep.loaded(board('w1'), 0, true);
  void keep.changed(board('w1', 'w2'), 1);
  void keep.changed(board(), 2);
  await keep.settled();
  return { keep, made, said };
}

test('nothing is kept of a shared circuit that’s played, whatever the desk sends', async () => {
  const { row, phone, putToPlay, kept, was } = await start();
  const sent = [];
  const shared = await putToPlay((m) => sent.push(m), { code: row.link_code });
  // The desk is told before it has anything on it.
  assert.deepEqual(
    sent.map((m) => m.type),
    ['visit', 'load'],
  );
  assert.deepEqual(sent[1].doc, row.doc);
  assert.equal(shared.description, 'It glows');
  const { keep, made, said } = await workbench(phone);
  assert.equal(keep.id, null);
  assert.equal(keep.unsaved, false);
  assert.deepEqual([made, said, phone.notes], [[], [], []]);
  keep.close();
  await phone.sync.syncNow();
  assert.deepEqual(kept(), was);
});

test('nor of an example', async () => {
  const { phone, putToPlay, kept, was } = await start();
  const sent = [];
  assert.equal(await putToPlay((m) => sent.push(m), { example: 6 }), null);
  assert.deepEqual(sent, [{ type: 'visit' }, { type: 'example', index: 6 }]);
  const { keep, made } = await workbench(phone);
  assert.deepEqual(made, []);
  keep.close();
  await phone.sync.syncNow();
  assert.deepEqual(kept(), was);
});

test('the workbench says so to what keeps circuits, and has no other way to keep one', () => {
  const source = readFileSync(new URL('../src/screens/Workbench.tsx', import.meta.url), 'utf8');
  assert.match(source, /const visiting = !!route\.params\.play;/);
  assert.match(source, /new DeskKeep\((?:(?!\);)[\s\S])*?\},\s*visiting,?\s*\);/);
  // What makes or changes one of the person's own is behind the menu's other half, which is left out.
  const menu = /groups=\{\s*visiting\s*\?\s*\[\[([^\]]*)\]\]/.exec(source)?.[1];
  assert.equal(menu, 'toFileAction, ...listAction');
});

test('a desk that starts over gets it again without asking for it', async () => {
  const { account, row, putToPlay } = await start();
  const had = await putToPlay(() => undefined, { code: row.link_code });
  account.offline = true;
  const sent = [];
  await putToPlay((m) => sent.push(m), { code: row.link_code }, had);
  assert.deepEqual(sent[1].doc, row.doc);
});

test('it says why one can’t be had', async () => {
  const { account, row, putToPlay } = await start();
  const sent = [];
  await assert.rejects(
    putToPlay((m) => sent.push(m), { code: 'gone' }),
    /isn’t there any more/,
  );
  account.offline = true;
  await assert.rejects(
    putToPlay((m) => sent.push(m), { code: row.link_code }),
    /Are you online/,
  );
  assert.ok(sent.every((m) => m.type === 'visit'));
});

test('a remix of it is one copy, as it was shared, credited to it, and opened to be edited', async () => {
  const { row, phone, putToPlay } = await start();
  const shared = await putToPlay(() => undefined, { code: row.link_code });
  const { keep } = await workbench(phone);
  keep.close();
  const { remixAndOpen } = await phone.from('menus');
  const opened = [];
  await remixAndOpen(shared, (to) => opened.push(to));
  assert.deepEqual((await phone.circuits.listCircuits()).map((c) => c.name).sort(), ['Copy of Lamp', 'Mine']);
  const [{ id }] = opened;
  assert.deepEqual(opened, [{ id, name: 'Copy of Lamp' }]);
  assert.equal((await phone.circuits.getCircuit(id)).remixOf.remote, row.id);
  assert.deepEqual(await phone.circuits.readCircuit(id), row.doc);
});

test('so is one of an example, or the desk makes it where it hasn’t been made here yet', async () => {
  const { phone } = await start();
  const { remixExample } = await phone.from('menus');
  phone.examples[0] = board('w1');
  const opened = [];
  await remixExample(0, (to) => opened.push(to));
  const { id, remixOf } = await phone.circuits.getCircuit(opened[0].id);
  assert.deepEqual(remixOf, { name: 'NAND gate', by: 'Bredbord' });
  assert.deepEqual(await phone.circuits.readCircuit(id), board('w1'));
  await remixExample(1, (to) => opened.push(to));
  assert.deepEqual(opened[1], { name: '555 clock', example: 1, keep: true });
  assert.equal((await phone.circuits.listCircuits()).length, 2);
});

test('its address on the website opens it to be tried again, and on a computer too', async () => {
  const { phone } = await start();
  const { linking } = await phone.from('links');
  const address = (params) => linking.getPathFromState({ routes: [{ name: 'Workbench', params }] }, linking.config);
  const at = (path) => linking.getStateFromPath(path, linking.config).routes.at(-1);
  const shared = { name: 'Lamp', code: 'a1B2_c3-', play: true };
  // The website sends /app/?play=<code> on to the circuit's page (src/main.ts in the main project), and only a code.
  const codeIn = (path) => /^[A-Za-z0-9_-]{4,64}$/.exec(new URLSearchParams(path.split('?')[1]).get('play') ?? '')?.[0];
  assert.equal(codeIn(address(shared)), 'a1B2_c3-');
  assert.deepEqual(at(address(shared)).params, shared);
  const example = { name: '555 clock', example: 1, play: true };
  assert.equal(codeIn(address(example)), undefined);
  assert.deepEqual(at(address(example)).params, example);
  assert.deepEqual(at('/app/?play=a1B2_c3-').params, { name: '', code: 'a1B2_c3-', play: true });
  // The rest are as they were.
  assert.deepEqual(at('/app?example=1').params, { name: '555 clock', example: 1, run: true });
  assert.deepEqual(at('/app').params, { name: 'Untitled circuit', fresh: true });
});
