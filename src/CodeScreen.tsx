// The Code editor over the whole app. The editor is the website's own, in a page (embed/code.html in the
// main project); the circuit is on the desk, so what one says to the other passes through here.
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DeskPage, type DeskPageHandle } from './DeskPage';
import { useKeyboardRoom } from './keyboard';
import { Overlay } from './overlay';
import { getSettings, setSetting } from './settings';
import { C, F } from './theme';
import { IconButton } from './ui';

export interface CodeScreenHandle {
  /** What the desk says to show. */
  show(state: unknown): void;
}

export const CodeScreen = forwardRef<
  CodeScreenHandle,
  { title: string; terminal?: boolean; send: (message: object) => void; onClose: () => void }
>(function CodeScreen({ title, terminal, send, onClose }, ref) {
  const insets = useSafeAreaInsets();
  const keyboard = useKeyboardRoom();
  const page = useRef<DeskPageHandle>(null);
  useImperativeHandle(ref, () => ({
    show: (state) => page.current?.send({ type: 'state', state, theme: getSettings().codeTheme }),
  }));
  const onMessage = (data: string): void => {
    let m: { type: string; request?: unknown; theme?: string };
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (m.type === 'ready') send({ type: 'codeOpen', on: true });
    else if (m.type === 'request') send({ type: 'code', request: m.request });
    else if (m.type === 'theme' && m.theme) setSetting('codeTheme', m.theme);
  };
  return (
    <Overlay onBack={onClose}>
      <View
        style={[
          s.screen,
          // With the keyboard up there's nothing of the phone's own at the foot to keep clear of.
          { paddingTop: keyboard.top + insets.top, paddingBottom: keyboard.bottom || insets.bottom },
        ]}
      >
        <View style={s.bar}>
          <IconButton icon="chevl" label={terminal ? 'Close the terminal' : 'Close the code'} onPress={onClose} />
          <Text style={s.title} numberOfLines={1}>
            {terminal ? 'Terminal' : 'Code'}
          </Text>
          <Text style={s.part} numberOfLines={1}>
            {title}
          </Text>
        </View>
        <DeskPage ref={page} page="code" style={{ backgroundColor: C.bar }} onMessage={onMessage} />
      </View>
    </Overlay>
  );
});

const s = StyleSheet.create({
  screen: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: C.bar },
  bar: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingLeft: 4,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  title: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  part: { flex: 1, textAlign: 'right', fontFamily: F.regular, fontSize: 13, color: C.ink3 },
});
