// Playing what a Pico draws: the desk shows the picture as big as it fits (its `game` screen), between
// a bar to close it with and a pad of buttons, arrows on the left and the game's own keys on the right.
// Each button holds its key down on the desk for as long as it's held, as a keyboard would (the desk's
// `key` message, with the key's KeyboardEvent.code).
import { useEffect, useRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from './Px';
import { C, F, R } from './theme';

const PAD_HEIGHT = 176;
const BAR = 52;

type Send = (message: object) => void;

/**
 * Over the whole screen: the app's bar and the desk's foot are covered, and the desk between shows the
 * game. `deskBottom` is where the desk ends, from the top of the screen.
 */
export function GameScreen({
  title,
  deskBottom,
  send,
  onClose,
}: {
  title: string;
  deskBottom: number;
  send: Send;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const panel = PAD_HEIGHT + insets.bottom;
  // How much of the desk the pad covers: the picture fits in what's left.
  const covered = Math.max(0, panel - (height - deskBottom));
  useEffect(() => {
    send({ type: 'game', on: true, bottom: covered });
  }, [send, covered]);
  useEffect(() => () => send({ type: 'game', on: false }), [send]);
  return (
    <View style={[StyleSheet.absoluteFill, s.over]} pointerEvents="box-none">
      <View style={[s.bar, { paddingTop: insets.top, height: insets.top + BAR }]}>
        <Pressable
          style={s.icon}
          onPress={onClose}
          android_ripple={{ color: C.press, borderless: true }}
          accessibilityRole="button"
          accessibilityLabel="Back to the desk"
        >
          <Icon name="chevl" color={C.ink} />
        </Pressable>
        <Text style={s.title} numberOfLines={1}>
          {title}
        </Text>
      </View>
      <View style={[s.panel, { height: panel, paddingBottom: insets.bottom }]}>
        <GamePad send={send} />
      </View>
    </View>
  );
}

function GamePad({ send }: { send: Send }) {
  // Anything still held when the pad goes (closed under a finger) is let go.
  const held = useRef(new Set<string>());
  const sendRef = useRef(send);
  sendRef.current = send;
  useEffect(
    () => () => {
      for (const key of held.current) sendRef.current({ type: 'key', key, down: false });
      held.current.clear();
    },
    [],
  );
  const key = (code: string, body: ReactNode, style: object) => (
    <Pressable
      key={code}
      style={({ pressed }) => [s.key, style, pressed && s.pressed]}
      onPressIn={() => {
        held.current.add(code);
        send({ type: 'key', key: code, down: true });
      }}
      onPressOut={() => {
        held.current.delete(code);
        send({ type: 'key', key: code, down: false });
      }}
      hitSlop={4}
    >
      {body}
    </Pressable>
  );
  const arrow = (name: 'chev' | 'chevl' | 'chevr', turn = 0) => (
    <View style={turn ? { transform: [{ rotate: `${turn}deg` }] } : undefined}>
      <Icon name={name} color={C.ink} />
    </View>
  );
  const word = (text: string) => <Text style={s.word}>{text}</Text>;
  return (
    <View style={s.pad}>
      <View style={s.cross}>
        {key('ArrowUp', arrow('chev', 180), s.up)}
        {key('ArrowLeft', arrow('chevl'), s.left)}
        {key('ArrowRight', arrow('chevr'), s.right)}
        {key('ArrowDown', arrow('chev'), s.down)}
      </View>
      <View style={s.grid}>
        {key('ControlLeft', word('Fire'), s.big)}
        {key('Space', word('Use'), s.big)}
        {key('Escape', word('Menu'), s.small)}
        {key('Enter', word('OK'), s.small)}
      </View>
    </View>
  );
}

const CELL = 46;
const GAP = 4;

const s = StyleSheet.create({
  // Over the sheets and the tool bar too.
  over: { zIndex: 20, elevation: 20 },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
    backgroundColor: C.bar,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontFamily: F.medium, fontSize: 16, color: C.ink },
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: C.bar,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  pad: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  cross: { width: CELL * 3 + GAP * 2, height: CELL * 3 + GAP * 2 },
  key: {
    position: 'absolute',
    width: CELL,
    height: CELL,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: C.press },
  up: { left: CELL + GAP, top: 0 },
  left: { left: 0, top: CELL + GAP },
  right: { left: (CELL + GAP) * 2, top: CELL + GAP },
  down: { left: CELL + GAP, top: (CELL + GAP) * 2 },
  grid: { width: 152, flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  big: { position: 'relative', width: 72, height: 64 },
  small: { position: 'relative', width: 72, height: 40 },
  word: { fontFamily: F.medium, fontSize: 14, color: C.ink },
});
