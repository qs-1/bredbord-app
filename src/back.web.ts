// In a browser, its Back does what Android's back does in the app: what's open (a menu, a sheet, the
// card) closes first, one at a time, then the screen. Screens and overlays add handlers as they do on
// Android; App.tsx asks them when the browser's Back would take a screen away, and if one takes it the
// screen stays (React Navigation puts the address back).

type Handler = () => boolean | null | undefined;
const handlers: Handler[] = [];

// Set while the browser handles its Back or Forward, so the app's own goBack isn't stopped.
let fromBrowser = false;
if (typeof window !== 'undefined')
  window.addEventListener('popstate', () => {
    fromBrowser = true;
    setTimeout(() => (fromBrowser = false), 0);
  });

export const BackHandler = {
  addEventListener(_event: 'hardwareBackPress', fn: Handler): { remove: () => void } {
    handlers.push(fn);
    return {
      remove: () => {
        const i = handlers.lastIndexOf(fn);
        if (i >= 0) handlers.splice(i, 1);
      },
    };
  },
};

/** The browser's Back, taken by the newest handler that wants it. */
export function browserBack(): boolean {
  if (!fromBrowser) return false;
  for (let i = handlers.length - 1; i >= 0; i--) if (handlers[i]()) return true;
  return false;
}
