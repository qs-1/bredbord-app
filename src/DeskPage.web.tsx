// The desk's page, the schematic's or the Code editor's on the website: the site's own /embed/ pages, in a frame on the
// same site, so the app talks to it directly and it answers with postMessage. In development (the app
// served on its own, without the site) the pages packed into the app are used instead.
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useAssets } from 'expo-asset';
import type { DeskPageHandle, DeskPageProps } from './DeskPage';

export type { DeskPageHandle, DeskPageProps } from './DeskPage';

/** Set when the app is built into the website: where its desk pages are. */
const SITE = process.env.EXPO_PUBLIC_SITE_PAGES === '1';
const SITE_PAGES = { desk: '/embed/', schematic: '/embed/schematic.html', code: '/embed/code.html' };
const TITLES = { desk: 'Desk', schematic: 'Schematic', code: 'Code' };

type Framed = Window & { bredbord?: { send(message: object): void } };

export const DeskPage = forwardRef<DeskPageHandle, DeskPageProps>(function DeskPage({ page, onMessage, style }, ref) {
  const frame = useRef<HTMLIFrameElement>(null);
  const handler = useRef(onMessage);
  handler.current = onMessage;
  useImperativeHandle(ref, () => ({
    send(message: object) {
      (frame.current?.contentWindow as Framed | null)?.bredbord?.send(message);
    },
  }));
  useEffect(() => {
    const listen = (e: MessageEvent): void => {
      if (e.origin !== location.origin || !frame.current || e.source !== frame.current.contentWindow) return;
      if (typeof e.data === 'string') handler.current(e.data);
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, []);
  const src = useSource(page);
  if (!src) return null;
  return (
    <View style={[s.fill, style]}>
      <iframe ref={frame} src={src} title={TITLES[page]} style={frameStyle} />
    </View>
  );
});

function packed(page: DeskPageProps['page']): number {
  if (page === 'desk') return require('../assets/desk.html');
  return page === 'code' ? require('../assets/code.html') : require('../assets/schematic.html');
}

function useSource(page: DeskPageProps['page']): string | null {
  // Only in development: the build for the site never loads the packed pages.
  const [assets] = useAssets(SITE ? [] : [packed(page)]);
  if (SITE) return SITE_PAGES[page];
  return assets?.[0]?.uri ?? null;
}

const frameStyle = { border: 0, width: '100%', height: '100%', display: 'block' } as const;
const s = StyleSheet.create({ fill: { flex: 1 } });
