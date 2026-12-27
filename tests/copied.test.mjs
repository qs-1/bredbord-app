// A part cut from one circuit is there to paste on the next one. Each circuit's desk is a page of its own that keeps
// nothing, so it was gone once the circuit was closed, and from the one it was cut from too.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { newPhone } from './phone.mjs';

const text = (id) => JSON.stringify({ id, what: 'parts', doc: { version: 1, parts: [{ id: 'r1', def: 'resistor' }] } });

/** The app's copied.ts, as it is after a start; and what it hands a desk that has just opened. */
async function app(phone, start = '') {
  const copied = await phone.from('copied', start);
  const handed = async () => {
    const sent = [];
    await copied.handCopied((m) => sent.push(m));
    assert.equal(sent.length, 1);
    assert.equal(sent[0].type, 'copied');
    return sent[0].text;
  };
  return { ...copied, handed };
}

test('what’s cut on one desk is handed to the next, and to one after the app was closed', async () => {
  const phone = await newPhone();
  const a = await app(phone);
  assert.equal(await a.handed(), null);
  await a.keepCopied(text('one'));
  assert.equal(await a.handed(), text('one'));
  await a.keepCopied(text('two'));
  assert.equal(await a.handed(), text('two'));
  assert.equal(await (await app(phone, '&again')).handed(), text('two'));
  assert.deepEqual(phone.notes, []);
});

test('it’s there for a desk opened before the phone has written it', async () => {
  const phone = await newPhone();
  const a = await app(phone);
  const { storage } = phone;
  const write = storage.setItem.bind(storage);
  let go;
  const held = new Promise((r) => (go = r));
  storage.setItem = async (k, v) => (await held, write(k, v));
  const kept = [a.keepCopied(text('one')), a.keepCopied(text('two'))];
  assert.equal(await a.handed(), text('two'));
  go();
  await Promise.all(kept);
  assert.equal(await (await app(phone, '&again')).handed(), text('two'));
});

test('with no room for it, it’s there till the app is closed, and that’s said', async () => {
  const phone = await newPhone();
  const a = await app(phone);
  await a.keepCopied(text('one'));
  phone.storage.full = true;
  await a.keepCopied(text('two'));
  assert.equal(await a.handed(), text('two'));
  assert.equal(phone.notes.length, 1);
  assert.match(phone.notes[0], /no room/);
  // The one before doesn't come back as if it were the last.
  assert.equal(await (await app(phone, '&again')).handed(), null);
  phone.storage.full = false;
  await a.keepCopied(text('three'));
  assert.equal(await (await app(phone, '&later')).handed(), text('three'));
});

test('more than Android can read back isn’t written', async () => {
  const phone = await newPhone();
  const a = await app(phone);
  await a.keepCopied(text('one'));
  const long = text('x'.repeat(1_000_001));
  await a.keepCopied(long);
  assert.equal(await a.handed(), long);
  assert.equal(phone.notes.length, 1);
  assert.equal(await (await app(phone, '&again')).handed(), null);
});

test('a phone that can’t read it still opens the desk', async () => {
  const phone = await newPhone();
  const a = await app(phone);
  phone.storage.getItem = async () => {
    throw new Error('Row too big to fit into CursorWindow');
  };
  assert.equal(await a.handed(), null);
});

test('the workbench hands it over before anything is put on the desk, and keeps what the desk says', () => {
  const source = readFileSync(new URL('../src/screens/Workbench.tsx', import.meta.url), 'utf8');
  const ready = /case 'ready':([\s\S]*?)\n {6}case /.exec(source)?.[1] ?? '';
  const handed = ready.indexOf('handCopied(send).then(');
  assert.ok(handed > 0);
  for (const put of ['saved.open()', "type: 'example'"]) assert.ok(ready.indexOf(put) > handed, put);
  // One that's only played has nothing pasted into it: it's put on the desk by play.ts, and that's all.
  assert.match(ready.slice(0, handed), /if \(visiting\) \{\s*void putToPlay\([\s\S]*?return;\s*\}/);
  assert.match(source, /case 'copied':\s*void keepCopied\(m\.text/);
});
