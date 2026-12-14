// How much of the screen the on-screen keyboard leaves: what it covers at the foot, and (in a browser,
// keyboard.web.ts) how far the page was pushed up to make room for it.
import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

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
