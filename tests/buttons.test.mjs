// The buttons over the desk. Android gives a touch to the desk as well if the button hangs out of the box it's in:
// the desk let go of the part, and Delete, Duplicate and Rotate then had nothing to work on.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const source = readFileSync(new URL('../src/screens/Workbench.tsx', import.meta.url), 'utf8');

test('the box the buttons ride in is as tall as the desk', () => {
  const ride = /^ {2}ride: \{(.*)\},\r?$/m.exec(source)?.[1];
  assert.ok(ride);
  assert.match(ride, /\btop: 0\b/);
  assert.doesNotMatch(ride, /height/);
});

test('and so is the box round each panel that stands on the bottom of it', () => {
  for (const panel of ['ProblemsPanel', 'ProbesPanel'])
    assert.match(source, new RegExp(`style=\\{StyleSheet\\.absoluteFill\\}>\\s*<${panel}\\b`), panel);
});
