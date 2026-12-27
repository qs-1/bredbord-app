import assert from 'node:assert/strict';
import test from 'node:test';
import { exampleQueue } from '../src/example-queue.ts';

/** Runs a queue against a desk that answers in `wait` ms, or before it's even done being asked with none. */
async function made(todo, wait) {
  const kept = {};
  let finished = false;
  let hear;
  const answer = (index) => hear(JSON.stringify({ type: 'loaded', doc: `example ${index}` }));
  await new Promise((done) => {
    hear = exampleQueue(todo, {
      send: ({ index }) => (wait === null ? answer(index) : setTimeout(answer, wait, index)),
      save: async (index, doc) => {
        assert.equal(kept[index], undefined, `example ${index} kept twice`);
        kept[index] = doc;
        await new Promise((r) => setTimeout(r, 2));
      },
      done: () => done((finished = true)),
    });
    hear('not a message');
    hear(JSON.stringify({ type: 'state' }));
    hear(JSON.stringify({ type: 'ready' }));
  });
  assert.ok(finished);
  return kept;
}

test('each example is kept under its own number, however fast the desk answers', async () => {
  const right = { 0: 'example 0', 1: 'example 1', 2: 'example 2', 5: 'example 5' };
  for (const wait of [null, 0, 5]) assert.deepEqual(await made([0, 1, 2, 5], wait), right);
});
