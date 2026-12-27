// The app's own lists beside the desk's: a part the desk has and the app doesn't know would go missing from
// the parts CSV, and an example it doesn't know would never be shown.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('.') && context.parentURL?.includes('/src/') && !specifier.endsWith('.ts'))
      return next(`${specifier}.ts`, context);
    return next(specifier, context);
  },
});
const { PARTS } = await import('../src/generated/parts.ts');
const { CATALOGUE } = await import('../src/generated/catalogue.ts');
const { autoTags, chipsOf, partTitle } = await import('../src/parts.ts');
const { partsCsv } = await import('../src/csv.ts');

test('every part is in the parts CSV, with letters and a number', () => {
  for (const def of Object.keys(PARTS)) {
    const [, row] = partsCsv({ parts: [{ id: 'a', def }] }).split('\r\n');
    assert.match(row, /^[A-Z]+1,1,[^,]/, `${def}: ${row}`);
    assert.ok(partTitle(def), def);
  }
});

test('a part with letters of its own keeps them', () => {
  const csv = partsCsv({
    parts: ['servo-sg90', 'relay-5v', 'speaker-8ohm', 'IRLZ44N', 'L7805'].map((def, i) => ({ id: `p${i}`, def })),
  });
  for (const ref of ['MT1', 'K1', 'LS1', 'Q1', 'U1']) assert.match(csv, new RegExp(`^${ref},`, 'm'));
});

test('the new kinds of part bring their tags', () => {
  assert.deepEqual(autoTags({ 'sensor-bme280': 1, 'oled-ssd1306': 1, 'servo-sg90': 1, 'buzzer-passive': 1 }).sort(), [
    'Displays',
    'Motors',
    'Sensors',
    'Sound',
  ]);
});

test('an Arduino Uno is one thing in the lists, though it lies on the desk as a board does', () => {
  assert.deepEqual(autoTags({ uno: 1 }), ['Arduino']);
  assert.deepEqual(chipsOf({ uno: 1, NE555: 2 }), ['NE555', 'Uno']);
  const csv = partsCsv({ boards: [{ type: 'uno' }], parts: [{ id: 'p1', def: 'uno' }] });
  assert.equal(csv.match(/Uno/g).length, 1, csv);
});

test('every tile of the parts list places something the app has a name for', () => {
  for (const t of CATALOGUE) if (t.send.type === 'place') assert.ok(PARTS[t.send.part], t.id);
});

test('the examples are the desk’s, in its order', () => {
  const ours = [
    ...readFileSync(new URL('../src/examples.ts', import.meta.url), 'utf8').matchAll(/\{ name: '(.+?)' \}/g),
  ];
  const desk = readFileSync(new URL('../assets/desk.html', import.meta.url), 'utf8');
  // The desk's page is built, so its list is found by its first names, whatever quotes it has.
  const at = desk.search(/\{\s*title:\s*["'`]NAND gate["'`]/);
  assert.ok(at > 0, 'the desk’s list of examples');
  const list = desk.slice(at, desk.indexOf(']', at));
  const theirs = [...list.matchAll(/title:\s*["'`](.+?)["'`]/g)].map((m) => m[1]);
  assert.deepEqual(
    ours.map((m) => m[1]),
    theirs,
  );
});
