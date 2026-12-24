// The desk's page (the 3D view and simulator), the schematic's or the Code editor's, shown in a web view. They talk in
// JSON: `send` hands it a message, `onMessage` gets its own. On the website (DeskPage.web.tsx) the
// same page sits in a frame instead.
import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { WebView } from 'react-native-webview';
import { useAssets } from 'expo-asset';
import { TEST_BUILD } from './test-build';

export interface DeskPageHandle {
  send(message: object): void;
}

export interface DeskPageProps {
  page: 'desk' | 'schematic' | 'code';
  onMessage: (data: string) => void;
  style?: StyleProp<ViewStyle>;
}

const PAGES = {
  desk: require('../assets/desk.html'),
  schematic: require('../assets/schematic.html'),
  code: require('../assets/code.html'),
};

/**
 * The page's own words out of what came from its web view, or null for what isn't its. The desk says a pass before each
 * message, the first of them before it shows anything of anyone else's; after that, nothing without it counts. A frame
 * in the desk (the page an ESP32 serves) could send here too.
 */
function usePass(): { own(data: string): string | null; reset(): void } {
  const pass = useRef<string | null>(null);
  return {
    own(data) {
      const said = /^~\w+~/.exec(data)?.[0] ?? '';
      pass.current ??= said;
      return said === pass.current ? data.slice(said.length) : null;
    },
    reset: () => void (pass.current = null),
  };
}

export const DeskPage = forwardRef<DeskPageHandle, DeskPageProps>(function DeskPage({ page, onMessage, style }, ref) {
  const [assets] = useAssets([PAGES[page]]);
  const web = useRef<WebView<object>>(null);
  useImperativeHandle(ref, () => ({
    send(message: object) {
      web.current?.injectJavaScript(`window.bredbord&&window.bredbord.send(${JSON.stringify(message)});true;`);
    },
  }));
  const pass = usePass();
  const uri = assets?.[0]?.localUri;
  if (!uri) return null;
  return (
    <WebView<object>
      ref={web}
      source={{ uri }}
      webviewDebuggingEnabled={TEST_BUILD}
      originWhitelist={['*']}
      allowFileAccess
      allowFileAccessFromFileURLs
      javaScriptEnabled
      domStorageEnabled={false}
      mediaPlaybackRequiresUserAction={false}
      overScrollMode="never"
      bounces={false}
      setBuiltInZoomControls={false}
      textZoom={100}
      style={style}
      onLoadStart={pass.reset}
      onMessage={(e) => {
        const data = pass.own(e.nativeEvent.data);
        if (data !== null) onMessage(data);
      }}
    />
  );
});
