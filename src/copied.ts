// What was copied or cut last on any desk. Each circuit gets a desk's page of its own, with no storage (DeskPage.tsx),
// so without this a part cut from one circuit was gone by the time the next one was open. The desk says each new copy
// as a text of its own (src/app/copied.ts in the main project); it's kept here just as it came and handed to the next
// desk. A desk from before this says nothing of copies, and doesn't mind being told of one.
import { note } from './dialog';
import AsyncStorage from './storage';

const KEY = 'copied';
/** The longest text kept in storage: Android can't read an entry of over 2 MB back. */
const MOST = 1_000_000;

/** The last one, while storage hasn't got it: it's on its way there, or there was no room for it. */
let unkept: string | null = null;
let writing: Promise<void> = Promise.resolve();

/** Keeps what the desk says was copied, in place of the one before. */
export function keepCopied(text: string): Promise<void> {
  unkept = text;
  writing = writing.then(async () => {
    // Something else has been copied since, and is next.
    if (unkept !== text) return;
    try {
      if (text.length > MOST) throw new Error('Too long to keep');
      await AsyncStorage.setItem(KEY, text);
      if (unkept === text) unkept = null;
    } catch {
      // The one before mustn't come back in its place once the app has been closed.
      await AsyncStorage.multiRemove([KEY]).catch(() => undefined);
      if (unkept === text) note('There’s no room to keep what you copied. Paste it before you close Bredbord');
    }
  });
  return writing;
}

/** Tells a desk that has just started what there is to paste. It has to know before there's anything on it to cut. */
export async function handCopied(send: (message: object) => void): Promise<void> {
  const text = unkept ?? (await AsyncStorage.getItem(KEY).catch(() => null));
  send({ type: 'copied', text });
}
