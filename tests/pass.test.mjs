// Only the desk itself is heard, not a page shown in it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Pass } from '../src/pass.ts';

test('holds the desk to the pass it said first', () => {
  const pass = new Pass();
  assert.equal(pass.own('~abc1~{"type":"ready"}'), '{"type":"ready"}');
  assert.equal(pass.own('{"type":"doc"}'), null);
  assert.equal(pass.own('~other~{"type":"doc"}'), null);
  assert.equal(pass.own('~abc1~{"type":"state"}'), '{"type":"state"}');
  pass.reset();
  assert.equal(pass.own('~new2~{"type":"ready"}'), '{"type":"ready"}');
});

test('hears a page that has none', () => {
  const pass = new Pass();
  assert.equal(pass.own('{"type":"ready"}'), '{"type":"ready"}');
  assert.equal(pass.own('{"type":"code"}'), '{"type":"code"}');
  assert.equal(pass.own('~abc1~{"type":"code"}'), null);
});
