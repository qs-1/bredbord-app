// Requests that give up. Android waits for an answer for as long as it takes, which on a connection that died
// without a word is forever. And every request to the account waits for the sign-in to be renewed first, so one
// that got no answer to that left Community empty, refreshed or not, until the app was started again.

/** How long an answer may take to begin, ms; and to something that's sent, which has to get there first. */
const ANSWER = 15_000;
const SENT = 60_000;
/** And one that runs something in the account, such as deleting it with all its pictures. */
const RUN = 150_000;
/** How long the rest of an answer may take, ms: a big circuit over a slow connection. */
const REST = 60_000;

type Fetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

/** `ask`, failing as it would with no connection when there's no answer in time. */
export const inTime =
  (ask: Fetch = (input, init) => fetch(input, init), { answer = ANSWER, sent = SENT, rest = REST } = {}): Fetch =>
  async (input, init) => {
    const giveUp = new AbortController();
    const address = typeof input === 'string' ? input : 'url' in input ? input.url : input.href;
    // Renewing the sign-in sends a few letters, and everything else waits for it.
    const long = !!init?.body && !address.includes('/auth/');
    const wait = address.includes('/functions/') ? RUN : long ? sent : answer;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<never>((_, fail) => {
      giveUp.signal.addEventListener('abort', () => fail(new Error('No answer. Are you online?')));
      timer = setTimeout(() => giveUp.abort(), wait);
    });
    init?.signal?.addEventListener('abort', () => giveUp.abort());
    if (init?.signal?.aborted) giveUp.abort();
    try {
      const got = await Promise.race([ask(input, { ...init, signal: giveUp.signal }), late]);
      // Once it's all here, giving up on it does nothing.
      setTimeout(() => giveUp.abort(), rest);
      return got;
    } finally {
      clearTimeout(timer);
    }
  };

/**
 * Whether a picture (a WebP or a JPEG, as a data URL) came to its end. With the connection lost on the way, Android hands
 * over the part that came as if it were all of it.
 */
export function cameWhole(picture: string): boolean {
  const data = picture.slice(picture.indexOf(',') + 1);
  const start = atob(data.slice(0, 16));
  if (!start.startsWith('RIFF')) return atob(data.slice(-8)).endsWith('\xff\xd9');
  // A WebP has no mark at its end, but says at its start how many bytes come after the first eight.
  const said = [7, 6, 5, 4].reduce((n, i) => n * 256 + start.charCodeAt(i), 0) + 8;
  return (data.length / 4) * 3 - (/=*$/.exec(data)?.[0].length ?? 0) >= said;
}
