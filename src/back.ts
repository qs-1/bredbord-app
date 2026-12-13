// Android's back: the handlers screens and overlays add, newest first. In a browser it's the browser's
// Back (back.web.ts).
export { BackHandler } from 'react-native';

/** Only in a browser: whether its Back was taken by something open. */
export function browserBack(): boolean {
  return false;
}
