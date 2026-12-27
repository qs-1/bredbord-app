// How much of the screen the on-screen keyboard leaves: what it covers at the foot, and (in a browser,
// keyboard.web.ts) how far the page was pushed up to make room for it.
import { useEffect, useRef, useState } from 'react';
import { Keyboard, TextInput, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface KeyboardRoom {
  top: number;
  bottom: number;
}

export function useKeyboardRoom(): KeyboardRoom {
  const [bottom, setBottom] = useState(() => (Keyboard.isVisible() ? (Keyboard.metrics()?.height ?? 0) : 0));
  useEffect(() => {
    const up = Keyboard.addListener('keyboardDidShow', (e) => setBottom(e.endCoordinates.height));
    const down = Keyboard.addListener('keyboardDidHide', () => setBottom(0));
    return () => {
      up.remove();
      down.remove();
    };
  }, []);
  return { top: 0, bottom };
}

/**
 * How far what stands at the foot of the screen has to rise for the box being typed in to clear the keyboard, which
 * covers it without moving anything. 0 while `on` is false: something else is being typed in, over it.
 */
export function useFieldLift(on: boolean): number {
  const [lift, setLift] = useState(0);
  const { height } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  /** The foot of the box where it was before anything rose: a keyboard can say several heights as it comes up. */
  const foot = useRef<number | null>(null);
  useEffect(() => {
    if (!on) return setLift(0);
    const up = Keyboard.addListener('keyboardDidShow', (e) => {
      // Its height is counted from the top of the phone's own bar.
      const top = height - bottom - e.endCoordinates.height;
      const rise = (from: number): void => setLift(Math.max(0, Math.round(from + 12 - top)));
      if (foot.current !== null) return rise(foot.current);
      // Nothing, for a note typed on the desk's own page.
      TextInput.State.currentlyFocusedInput()?.measureInWindow((_x, y, _w, h) => rise((foot.current = y + h)));
    });
    const down = Keyboard.addListener('keyboardDidHide', () => {
      foot.current = null;
      setLift(0);
    });
    return () => {
      foot.current = null;
      up.remove();
      down.remove();
    };
  }, [on, height, bottom]);
  return lift;
}
