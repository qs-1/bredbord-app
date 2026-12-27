// Somebody else's program: the desk is told, so that a page it serves gets nothing from the web unasked. And a password
// in a program of the person's own: said once when the circuit is one others can open.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Account, newPhone } from './phone.mjs';

const board = (source) => ({
  version: 1,
  boards: [{ id: 'b1', type: 'bb830', x: 0, z: 0 }],
  parts: source ? [{ id: 'p1', def: 'esp32', pins: [], source }] : [],
  wires: [],
  nextId: 5,
});

async function desk(phone, id) {
  const sent = [];
  const told = [];
  const keep = new phone.DeskKeep(id, {
    send: (m) => sent.push(m),
    make: () => assert.fail('no copy is made'),
    say: () => undefined,
    tell: (title, message) => told.push(`${title}. ${message}`),
    cantOpen: (why) => assert.fail(why),
    cantSave: () => assert.fail('not saved'),
  });
  await keep.open();
  void keep.loaded(sent.at(-1).doc, sent.at(-1).key, true);
  await keep.settled();
  return { keep, sent, told };
}

test('the desk is told whose circuit it is', async () => {
  const account = new Account();
  const row = account.add(board(), { owner: 'them', visibility: 'link', title: 'Lamp', description: '' });
  const phone = await newPhone(account);
  const { putToPlay } = await phone.from('play');
  const sent = [];
  await putToPlay((m) => sent.push(m), { code: row.link_code });
  assert.match(sent.at(-1).theirs, /^By .|^Remix$/);

  const from = (remixOf) => phone.circuits.createCircuit('One', board(), remixOf ? { remixOf } : {});
  const theirs = async (info) => {
    const { keep, sent } = await desk(phone, info.id);
    keep.close();
    return sent.at(-1).theirs;
  };
  assert.equal(await theirs(await from({ name: 'Lamp', by: 'ann', remote: row.id })), 'Remix');
  assert.equal(await theirs(await from({ name: 'Original removed', by: '' })), 'Remix');
  // One of the examples, or the person's own.
  assert.equal(await theirs(await from({ name: 'WiFi lamp', by: 'Bredbord' })), undefined);
  assert.equal(await theirs(await from(null)), undefined);
});

test('a password typed into a shared circuit is said, once', async () => {
  const phone = await newPhone();
  const { id } = await phone.circuits.createCircuit('Lamp', board());
  const code = 'import network\npassword = "blue-kettle-42"\n';
  const { keep, told } = await desk(phone, id);
  await keep.changed(board(code), 1);
  assert.deepEqual(told, []);
  await phone.circuits.updateCircuit(id, { visibility: 'link' });
  await keep.changed(board(`${code}\n`), 2);
  await keep.changed(board(`${code}\n\n`), 3);
  assert.equal(told.length, 1);
  assert.match(told[0], /^This circuit is shared\. There seems to be a password on line 2 of the ESP32.*’s code\./);
  keep.close();
});

test('nor of one that was deleted meanwhile, which goes on as a copy', async () => {
  const phone = await newPhone();
  const { id } = await phone.circuits.createCircuit('Lamp', board());
  const told = [];
  const sent = [];
  const keep = new phone.DeskKeep(id, {
    send: (m) => sent.push(m),
    make: (doc) => phone.circuits.createCircuit('Lamp copy', doc),
    say: () => undefined,
    tell: (title) => told.push(title),
    cantOpen: (why) => assert.fail(why),
    cantSave: () => assert.fail('not saved'),
  });
  await keep.open();
  await keep.loaded(sent[0].doc, sent[0].key, true);
  await phone.circuits.dropDeletedElsewhere(id);
  await keep.changed(board('password = "blue-kettle-42"'), 1);
  assert.deepEqual(told, []);
  assert.deepEqual(
    (await phone.circuits.listCircuits()).map((c) => c.name),
    ['Lamp copy'],
  );
  keep.close();
});
