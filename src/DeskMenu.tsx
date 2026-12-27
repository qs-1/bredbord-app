// The desk's ⋯ menu, top right: Share and the circuit's details, files, the settings that matter while
// building (the same ones as on the You page) and what fingers do on the desk. The website keeps these in
// its hamburger and More menus; a phone has room for one.
import { type ReactNode, useEffect, useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { ClassicPicture, HighPicture, LowPicture, TidyPicture } from './Choices';
import { Overlay } from './overlay';
import { Press } from './Press';
import { Icon, type IconName } from './Px';
import { setSetting, useSettings } from './settings';
import { C, F } from './theme';
import { BottomSheet, EASE, SheetHead, Tick } from './ui';

export interface DeskAction {
  label: string;
  icon: IconName;
  onPress: () => void;
}

export function DeskMenu({
  open,
  top,
  groups,
  toggles: desk = [],
  played,
  onHelp,
  onClose,
}: {
  open: boolean;
  /** Where the menu's top edge goes: under the top bar. */
  top: number;
  /** Actions, a line between each group. */
  groups: DeskAction[][];
  /** Switches for this circuit on the desk (Hide notes), above the settings. */
  toggles?: { label: string; on: boolean; flip: () => void }[];
  /** The circuit is only played, so there are no settings for building. */
  played?: boolean;
  onHelp: () => void;
  onClose: () => void;
}) {
  const settings = useSettings();
  const { height } = useWindowDimensions();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (open) Animated.timing(a, { toValue: 1, duration: 120, easing: EASE, useNativeDriver: true }).start();
    else a.setValue(0);
  }, [open, a]);
  if (!open) return null;

  const act = (fn: () => void) => () => {
    onClose();
    fn();
  };
  // Settings stay open, so several can be changed in one go.
  const toggles: { label: string; on: boolean; flip: () => void }[] = [
    ...desk,
    { label: 'Mute', on: settings.muted, flip: () => setSetting('muted', !settings.muted) },
    ...(played
      ? []
      : [
          {
            label: 'Snap boards into line',
            on: settings.snapping,
            flip: () => setSetting('snapping', !settings.snapping),
          },
          {
            label: 'Magnifier while placing',
            on: settings.magnifier,
            flip: () => setSetting('magnifier', !settings.magnifier),
          },
        ]),
    {
      label: 'Hide pin names',
      on: settings.hidePinNames,
      flip: () => setSetting('hidePinNames', !settings.hidePinNames),
    },
  ];
  // Graphics and Wires: a tap flips between the two, with the same small picture Settings shows.
  const low = settings.graphics === 'low';
  const classic = settings.wires === 'classic';
  const pickers: { label: string; value: string; picture: ReactNode; flip: () => void }[] = [
    {
      label: 'Graphics',
      value: low ? 'Low' : 'High',
      picture: low ? <LowPicture /> : <HighPicture />,
      flip: () => setSetting('graphics', low ? 'high' : 'low'),
    },
    {
      label: 'Wires',
      value: classic ? 'Classic' : 'Tidy',
      picture: classic ? <ClassicPicture /> : <TidyPicture />,
      flip: () => setSetting('wires', classic ? 'tidy' : 'classic'),
    },
  ];

  return (
    <Overlay onBack={onClose}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <Animated.View
        style={[
          s.menu,
          { top, maxHeight: height - top - 24 },
          {
            opacity: a,
            transform: [
              { translateY: a.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] }) },
              { scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) },
            ],
          },
        ]}
      >
        <ScrollView bounces={false} overScrollMode="never">
          {groups.map((g, gi) =>
            g.map((it, i) => (
              <Press
                key={it.label}
                style={[s.row, (gi > 0 || i > 0) && s.line, gi > 0 && i === 0 && s.groupLine]}
                android_ripple={{ color: C.press }}
                onPress={act(it.onPress)}
              >
                <Text style={s.text}>{it.label}</Text>
                <Icon name={it.icon} color={C.ink2} />
              </Press>
            )),
          )}
          {toggles.map((t, i) => (
            <Press
              key={t.label}
              style={[s.row, s.line, i === 0 && s.groupLine]}
              android_ripple={{ color: C.press }}
              onPress={t.flip}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: t.on }}
            >
              <Text style={s.text}>{t.label}</Text>
              <Tick on={t.on} />
            </Press>
          ))}
          {pickers.map((p) => (
            <Press
              key={p.label}
              style={[s.row, s.line]}
              android_ripple={{ color: C.press }}
              onPress={p.flip}
              accessibilityRole="button"
              accessibilityLabel={`${p.label}: ${p.value}`}
              accessibilityHint="Switches to the other one"
            >
              <Text style={s.text}>{p.label}</Text>
              <Text style={s.value}>{p.value}</Text>
              <View style={s.thumb}>{p.picture}</View>
            </Press>
          ))}
          <Press style={[s.row, s.line, s.groupLine]} android_ripple={{ color: C.press }} onPress={act(onHelp)}>
            <Text style={s.text}>Touch gestures</Text>
            <Icon name="help" color={C.ink2} />
          </Press>
        </ScrollView>
      </Animated.View>
    </Overlay>
  );
}

const LOOKING: [string, string][] = [
  ['Drag the desk', 'Move around'],
  ['Pinch', 'Zoom'],
  ['Twist two fingers', 'Turn the view'],
];
const PLAYING: [string, string][] = [
  ...LOOKING,
  ['Tap a part', 'Shows what it is and how it’s doing'],
  ['Press a button or flip a switch', 'Works it. A button is down for as long as you hold it'],
  ['Drag a knob', 'Turns it'],
];
const BUILDING: [string, string][] = [
  ...LOOKING,
  ['Tap a part', 'Select it. Drag it once it’s selected to move it'],
  ['Tap a hole while wiring', 'Ends the wire there'],
  ['Tap off the holes while wiring', 'Bends the wire there'],
  ['Hold still on a hole while wiring', 'Bends the wire there instead of ending it'],
  ['Select, then drag', 'Draws a box round several things; taps add more'],
];

export function GesturesSheet({
  open,
  played,
  onClose,
}: {
  open: boolean;
  /** For a circuit that's only played. */
  played?: boolean;
  onClose: () => void;
}) {
  return (
    <BottomSheet open={open} onClose={onClose}>
      <SheetHead left="" onLeft={onClose} title="Touch gestures" right="Done" onRight={onClose} />
      <View style={s.list}>
        {(played ? PLAYING : BUILDING).map(([what, does], i) => (
          <View key={what} style={[s.gesture, i > 0 && s.line]}>
            <Text style={s.what}>{what}</Text>
            <Text style={s.does}>{does}</Text>
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}

const s = StyleSheet.create({
  menu: {
    position: 'absolute',
    right: 12,
    width: 260,
    backgroundColor: C.card,
    borderRadius: 12,
    elevation: 12,
    overflow: 'hidden',
  },
  row: {
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  line: { borderTopWidth: 1, borderTopColor: C.line },
  // Between groups: a heavier line, as the website's menus have.
  groupLine: { borderTopWidth: 6, borderTopColor: C.bar },
  text: { flex: 1, fontFamily: F.regular, fontSize: 15, color: C.ink },
  value: { fontFamily: F.regular, fontSize: 15, color: C.ink2 },
  thumb: {
    width: 56,
    height: 30,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.desk,
    overflow: 'hidden',
  },
  list: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
    overflow: 'hidden',
  },
  gesture: { paddingHorizontal: 16, paddingVertical: 12, gap: 2 },
  what: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  does: { fontFamily: F.regular, fontSize: 14, color: C.ink3 },
});
