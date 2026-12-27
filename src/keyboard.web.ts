// In a browser the keyboard lies over the page without a word to it: only the part that can be seen (the
// visual viewport) gets smaller, and an iPhone also pushes the page up.
import { useEffect, useState } from 'react';
import type { KeyboardRoom } from './keyboard';

export type { KeyboardRoom } from './keyboard';

const NONE: KeyboardRoom = { top: 0, bottom: 0 };

export function useKeyboardRoom(): KeyboardRoom {
  const [room, setRoom] = useState(NONE);
  useEffect(() => {
    const seen = window.visualViewport;
    if (!seen) return;
    const fit = (): void => {
      const top = Math.round(seen.offsetTop);
      const bottom = Math.max(0, Math.round(window.innerHeight - seen.offsetTop - seen.height));
      // Pinched bigger, what's out of sight isn't under a keyboard.
      const next = seen.scale > 1.01 ? NONE : { top, bottom };
      setRoom((was) => (was.top === next.top && was.bottom === next.bottom ? was : next));
    };
    fit();
    seen.addEventListener('resize', fit);
    seen.addEventListener('scroll', fit);
    return () => {
      seen.removeEventListener('resize', fit);
      seen.removeEventListener('scroll', fit);
    };
  }, []);
  return room;
}

/** A browser brings the box that's typed in into sight by itself. */
export const useFieldLift = (_on: boolean): number => 0;
