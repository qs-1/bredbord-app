// Play: somebody's shared circuit, or one of Bredbord's examples, on the workbench to try. The desk is told so before
// it has the circuit (`visit` in src/embed.ts in the main project), and from then on takes what a hand does at the
// bench and no edits. Nothing of it is kept on this phone or in the account: the workbench's DeskKeep is told as well.
import { getAccount } from './account';
import { getShared } from './community';
import type { RemoteCircuit } from './supabase';

/** What there is to a circuit, as the desk works it out. */
export interface Played {
  notes: string[];
  /** There's a program to read. */
  code: boolean;
}

/** From a desk that says nothing of it: one from before it could be told. */
export const UNTOLD: Played = { notes: [], code: false };

/**
 * Puts one of the examples, or the shared circuit with this link code, on a desk that has just started. Gives back the
 * shared one, for what's said of it and for a remix, or null for an example. `had` is what was given back before, for a
 * desk that starts over. Throws with what to say when it can't be had.
 */
export async function putToPlay(
  send: (message: object) => void,
  what: { example?: number; code?: string },
  had: RemoteCircuit | null = null,
): Promise<RemoteCircuit | null> {
  send({ type: 'visit' });
  if (what.example !== undefined) {
    send({ type: 'example', index: what.example });
    return null;
  }
  const shared =
    had ??
    (await getShared({ code: what.code }).catch(() => {
      throw new Error('It couldn’t be opened. Are you online?');
    }));
  if (!shared?.doc) throw new Error('This circuit isn’t there any more, or isn’t shared');
  // With a key, a desk that can't open it says why.
  const by = shared.maker?.username;
  const own = shared.owner === getAccount().session?.user.id && !shared.is_remix;
  send({ type: 'load', doc: shared.doc, key: 0, ...(own ? {} : { theirs: by ? `By ${by}` : 'Remix' }) });
  return shared;
}
