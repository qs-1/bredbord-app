// Full-screen schematic overlay for Workbench and Circuit: renders the schematic HTML page in a
// WebView with a steady top bar, bottom sheet switcher, and Save PDF using Android's folder picker.
import { useCallback, useEffect, useRef, useState, type ComponentRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAssets } from 'expo-asset';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { note } from './dialog';
import { savePdfToFile } from './files';
import { Overlay } from './overlay';
import { Press } from './Press';
import { Icon } from './Px';
import { TEST_BUILD } from './test-build';
import { C, F, R } from './theme';
import { EASE, IconButton } from './ui';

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
  const tabsScroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const tabX = useRef<number[]>([]);
  const [ready, setReady] = useState(false);
  const [sheets, setSheets] = useState(0);
  const [sheet, setSheet] = useState(0);
  const [empty, setEmpty] = useState(false);
  const barOpacity = useRef(new Animated.Value(0)).current;

  const send = useCallback((message: object): void => {
    web.current?.injectJavaScript(`window.bredbord&&window.bredbord.send(${JSON.stringify(message)});true;`);
  }, []);

  useEffect(() => {
    if (!open) {
      setReady(false);
      setSheets(0);
      setSheet(0);
      setEmpty(false);
      tabX.current = [];
      barOpacity.setValue(0);
    }
  }, [open, barOpacity]);

  useEffect(() => {
    if (open && ready && doc) send({ type: 'draw', doc, title });
  }, [open, ready, doc, title, send]);

  useEffect(() => {
    if (sheets > 1) Animated.timing(barOpacity, { toValue: 1, duration: 140, easing: EASE, useNativeDriver: true }).start();
    else barOpacity.setValue(0);
  }, [sheets, barOpacity]);

  useEffect(() => {
    const x = tabX.current[sheet];
    if (x !== undefined) tabsScroll.current?.scrollTo({ x: Math.max(0, x - 64), animated: true });
  }, [sheet]);

  if (!open) return null;
  const uri = assets?.[0]?.localUri;

  const pickSheet = (index: number): void => {
    if (index < 0 || index >= sheets || index === sheet) return;
    setSheet(index);
    send({ type: 'sheet', index });
  };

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
      <View style={[s.screen, { paddingTop: insets.top }]}>
        <View style={s.bar}>
          <IconButton icon="chevl" label="Close schematic" onPress={onClose} />
          <Text style={s.title} numberOfLines={1}>
            Schematic
          </Text>
          <Press
            style={[s.pdfBtn, (!ready || empty) && s.pdfDisabled]}
            disabled={!ready || empty}
            android_ripple={{ color: C.press }}
            onPress={() => send({ type: 'pdf' })}
          >
            <Text style={[s.pdfText, (!ready || empty) && { color: C.ink3 }]}>Save PDF</Text>
          </Press>
        </View>
        <View style={[s.body, sheets <= 1 && { paddingBottom: insets.bottom }]}>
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
        {sheets > 1 && (
          <Animated.View style={[s.bottomBar, { paddingBottom: insets.bottom + 10, opacity: barOpacity }]}>
            <Pressable
              style={[s.stepBtn, sheet <= 0 && s.stepOff]}
              disabled={sheet <= 0}
              onPress={() => pickSheet(sheet - 1)}
              accessibilityRole="button"
              accessibilityLabel="Previous sheet"
              android_ripple={{ color: C.press, borderless: true, radius: 20 }}
            >
              <Icon name="chevl" color={C.ink2} />
            </Pressable>
            <ScrollView
              ref={tabsScroll}
              horizontal
              fadingEdgeLength={28}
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
                    onLayout={(ev) => {
                      tabX.current[i] = ev.nativeEvent.layout.x;
                    }}
                    onPress={() => pickSheet(i)}
                  >
                    <Text style={[s.tabText, on && s.tabTextOn]}>Sheet {i + 1}</Text>
                  </Press>
                );
              })}
            </ScrollView>
            <Pressable
              style={[s.stepBtn, sheet >= sheets - 1 && s.stepOff]}
              disabled={sheet >= sheets - 1}
              onPress={() => pickSheet(sheet + 1)}
              accessibilityRole="button"
              accessibilityLabel="Next sheet"
              android_ripple={{ color: C.press, borderless: true, radius: 20 }}
            >
              <Icon name="chevr" color={C.ink2} />
            </Pressable>
          </Animated.View>
        )}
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
  bottomBar: {
    minHeight: 54,
    backgroundColor: C.bar,
    borderTopWidth: 1,
    borderTopColor: C.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 8,
    gap: 4,
  },
  stepBtn: {
    width: 38,
    height: 36,
    borderRadius: R.control,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepOff: { opacity: 0.3 },
  tabsWrap: { flex: 1 },
  tabs: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  tab: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: R.control,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabOn: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line2 },
  tabText: { fontFamily: F.regular, fontSize: 14, color: C.ink2 },
  tabTextOn: { fontFamily: F.medium, color: C.ink },
});
