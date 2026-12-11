// Full-screen schematic overlay for Workbench and Circuit: renders the schematic HTML page in a
// WebView with sheet tabs, fit, and Save PDF using Android's folder picker.
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAssets } from 'expo-asset';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { note } from './dialog';
import { savePdfToFile } from './files';
import { Overlay } from './overlay';
import { Press } from './Press';
import { TEST_BUILD } from './test-build';
import { C, F, R } from './theme';
import { IconButton } from './ui';

export function SchematicModal({
  open,
  doc,
  title,
  onClose,
}: {
  open: boolean;
  doc: unknown;
  title: string;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const [assets] = useAssets([require('../assets/schematic.html')]);
  const web = useRef<WebView<object>>(null);
  const [ready, setReady] = useState(false);
  const [sheets, setSheets] = useState(0);
  const [sheet, setSheet] = useState(0);
  const [empty, setEmpty] = useState(false);

  const send = useCallback((message: object): void => {
    web.current?.injectJavaScript(`window.bredbord&&window.bredbord.send(${JSON.stringify(message)});true;`);
  }, []);

  useEffect(() => {
    if (!open) {
      setReady(false);
      setSheets(0);
      setSheet(0);
      setEmpty(false);
    }
  }, [open]);

  useEffect(() => {
    if (open && ready && doc) send({ type: 'draw', doc, title });
  }, [open, ready, doc, title, send]);

  if (!open) return null;
  const uri = assets?.[0]?.localUri;

  const onMessage = (e: WebViewMessageEvent): void => {
    let m: { type: string; [key: string]: unknown };
    try {
      m = JSON.parse(e.nativeEvent.data);
    } catch {
      return;
    }
    switch (m.type) {
      case 'ready':
        setReady(true);
        if (doc) send({ type: 'draw', doc, title });
        return;
      case 'drawn':
        setSheets(Number(m.sheets ?? 0));
        setSheet(Number(m.sheet ?? 0));
        setEmpty(Boolean(m.empty));
        return;
      case 'sheet':
        setSheet(Number(m.index ?? 0));
        return;
      case 'pdf': {
        const base64 = String(m.base64 ?? '');
        const filename = String(m.filename ?? 'circuit schematic.pdf');
        if (!base64) return;
        void savePdfToFile(filename, base64)
          .then((saved) => saved && note(`Saved ${saved}`))
          .catch((err) => note(err instanceof Error ? err.message : 'Couldn’t save PDF'));
        return;
      }
    }
  };

  return (
    <Overlay onBack={onClose}>
      <View style={[s.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={s.bar}>
          <IconButton icon="chevl" label="Close schematic" onPress={onClose} />
          {sheets > 1 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              overScrollMode="never"
              contentContainerStyle={s.tabs}
              style={s.tabsWrap}
            >
              {Array.from({ length: sheets }, (_, i) => {
                const on = i === sheet;
                return (
                  <Press
                    key={i}
                    style={[s.tab, on && s.tabOn]}
                    android_ripple={{ color: C.press }}
                    onPress={() => {
                      setSheet(i);
                      send({ type: 'sheet', index: i });
                    }}
                  >
                    <Text style={[s.tabText, on && s.tabTextOn]}>Sheet {i + 1}</Text>
                  </Press>
                );
              })}
            </ScrollView>
          ) : (
            <Text style={s.title} numberOfLines={1}>
              Schematic
            </Text>
          )}
          {!empty && <IconButton icon="fit" label="Fit schematic" onPress={() => send({ type: 'fit' })} />}
          <Press
            style={[s.pdfBtn, (!ready || empty) && s.pdfDisabled]}
            disabled={!ready || empty}
            android_ripple={{ color: C.press }}
            onPress={() => send({ type: 'pdf' })}
          >
            <Text style={[s.pdfText, (!ready || empty) && { color: C.ink3 }]}>Save PDF</Text>
          </Press>
        </View>
        <View style={s.body}>
          {uri && (
            <WebView<object>
              ref={web}
              source={{ uri }}
              webviewDebuggingEnabled={TEST_BUILD}
              originWhitelist={['*']}
              allowFileAccess
              allowFileAccessFromFileURLs
              javaScriptEnabled
              domStorageEnabled={false}
              overScrollMode="never"
              bounces={false}
              setBuiltInZoomControls={false}
              textZoom={100}
              style={{ backgroundColor: C.desk }}
              onMessage={onMessage}
            />
          )}
        </View>
      </View>
    </Overlay>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bar },
  bar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 4,
    paddingRight: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  title: { flex: 1, fontFamily: F.medium, fontSize: 16, color: C.ink },
  tabsWrap: { flex: 1 },
  tabs: { alignItems: 'center', gap: 4, paddingRight: 8 },
  tab: {
    height: 32,
    paddingHorizontal: 12,
    borderRadius: R.control,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabOn: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line2 },
  tabText: { fontFamily: F.regular, fontSize: 14, color: C.ink2 },
  tabTextOn: { fontFamily: F.medium, color: C.ink },
  pdfBtn: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  pdfDisabled: { opacity: 0.5 },
  pdfText: { fontFamily: F.medium, fontSize: 14, color: C.ink },
  body: { flex: 1, backgroundColor: C.desk },
});
