// A connection that dies without a word: Community stayed empty until the app was started again.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createClient } from '@supabase/supabase-js';
import { cameWhole, inTime } from '../src/in-time.ts';

/** The account, for someone whose sign-in has to be renewed, over a connection that's `dead` to begin with. */
function account() {
  const line = { dead: true, asked: [] };
  const wire = async (url) => {
    const { pathname } = new URL(url);
    line.asked.push(pathname);
    if (line.dead) return new Promise(() => undefined);
    const renewed = { access_token: 'new', refresh_token: 'new', expires_in: 3600, token_type: 'bearer', user: {} };
    return Response.json(pathname.includes('/token') ? renewed : [{ id: 'r1' }]);
  };
  const kept = new Map([['s', JSON.stringify({ access_token: 'old', refresh_token: 'old', expires_at: 1, user: {} })]]);
  line.sb = createClient('https://x.supabase.co', 'key', {
    global: { fetch: inTime(wire, { answer: 100, sent: 100 }) },
    auth: {
      storageKey: 's',
      storage: {
        getItem: async (k) => kept.get(k) ?? null,
        setItem: async (k, v) => void kept.set(k, v),
        removeItem: async (k) => void kept.delete(k),
      },
    },
  });
  return line;
}

test('a sign-in whose renewal gets no answer doesn’t hold everything else up for good', { timeout: 20_000 }, async () => {
  const line = account();
  const first = line.sb.from('circuits').select('*');
  setTimeout(() => (line.dead = false), 300);
  await first;
  const { data } = await line.sb.from('circuits').select('*');
  assert.deepEqual(data, [{ id: 'r1' }]);
  assert.ok(line.asked[0].includes('/token'));
});

test('an answer that comes in time is passed on, and calling a request off still does', async () => {
  const quick = inTime(async () => Response.json({ ok: 1 }));
  assert.deepEqual(await (await quick('https://x.test/a')).json(), { ok: 1 });
  const off = new AbortController();
  const asked = inTime(() => new Promise(() => undefined))('https://x.test/a', { signal: off.signal });
  off.abort();
  await assert.rejects(asked);
});

test('sending a circuit up is given longer than asking for one', async () => {
  const slow = inTime(() => new Promise((ok) => setTimeout(() => ok(new Response()), 200)), { answer: 50, sent: 1000 });
  await assert.rejects(slow('https://x.test/rest/v1/circuits'));
  await slow('https://x.test/rest/v1/circuits', { method: 'POST', body: '{}' });
  await assert.rejects(slow('https://x.test/auth/v1/token', { method: 'POST', body: '{}' }));
  // Deleting an account sends nothing, and answers once all its pictures are gone.
  await slow('https://x.test/functions/v1/delete-account', { method: 'POST' });
});

test('half a picture isn’t taken for a whole one', () => {
  const jpeg = readFileSync(new URL('../assets/examples/0.jpg', import.meta.url));
  const url = (bytes) => `data:image/jpeg;base64,${bytes.toString('base64')}`;
  assert.ok(cameWhole(url(jpeg)));
  for (const end of [-1, -2, -3, 20_000]) assert.ok(!cameWhole(url(jpeg.subarray(0, end))));
  // A WebP says at its start how long it is: here in all the ways its length can end as base64.
  for (const more of [70_000, 70_002, 70_004]) {
    const webp = Buffer.alloc(8 + more, 7);
    webp.write('RIFF', 0, 'latin1');
    webp.writeUInt32LE(more, 4);
    webp.write('WEBP', 8, 'latin1');
    const kept = (bytes) => `data:image/webp;base64,${bytes.toString('base64')}`;
    assert.ok(cameWhole(kept(webp)));
    for (const end of [-1, -2, -3, 20_000]) assert.ok(!cameWhole(kept(webp.subarray(0, end))));
  }
});
