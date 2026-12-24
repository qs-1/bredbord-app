// Requests that give up. Android waits for an answer for as long as it takes, which on a connection that died
// without a word is forever. And every request to the account waits for the sign-in to be renewed first, so one
// that got no answer to that left Community empty, refreshed or not, until the app was started again.

/** How long an answer may take to begin, ms; and to something that's sent, which has to get there first. */
const ANSWER = 15_000;
const SENT = 60_000;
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
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<never>((_, fail) => {
      giveUp.signal.addEventListener('abort', () => fail(new Error('No answer. Are you online?')));
      timer = setTimeout(() => giveUp.abort(), long ? sent : answer);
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
