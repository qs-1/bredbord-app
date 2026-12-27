// The key to the wires' colours while the electricity shows, as the website has it (src/ui/volt-key.ts there): which
// colour is what voltage, what grey means, and how fast the marks go. A tap folds it down to the colours alone.
import { StyleSheet, Text, View } from 'react-native';
import { Press } from './Press';
import { type Settings, setSetting, useSettings } from './settings';
import { C, F, R } from './theme';
import { Chip } from './ui';

/** The colours from the lowest voltage to the highest, what's written along them, and the grey of a wire on nothing. */
export interface Volts {
  colors: readonly string[];
  marks: string[];
  nothing: string;
}

const PACES: readonly [Settings['marks'], string][] = [
  ['slow', 'Slow'],
  ['normal', 'Normal'],
  ['fast', 'Fast'],
];

export function VoltKey({
  volts,
  wire,
}: {
  volts: Volts | null | undefined;
  /** What's in the selected wire, which has no card to say it on. */
  wire: string;
}) {
  const { voltKeyFolded: folded, marks } = useSettings();
  if (!volts) return null;
  return (
    <View style={s.key}>
      <Press
        style={s.pad}
        android_ripple={{ color: C.press }}
        onPress={() => setSetting('voltKeyFolded', !folded)}
        accessibilityRole="button"
        accessibilityLabel={`Voltage colours: ${volts.marks[0]} to ${volts.marks[volts.marks.length - 1]}`}
        accessibilityState={{ expanded: !folded }}
      >
        <View style={s.scale}>
          {volts.colors.map((c) => (
            <View key={c} style={[s.step, { backgroundColor: c }]} />
          ))}
        </View>
        <View style={s.marks}>
          {volts.marks.map((m, i) => (
            <Text key={i} style={s.mark}>
              {m}
            </Text>
          ))}
        </View>
        {!!wire && (
          <View style={s.wire}>
            <Text style={s.wireText}>{wire}</Text>
          </View>
        )}
        {!folded && (
          <View style={s.nothing}>
            <View style={[s.grey, { backgroundColor: volts.nothing }]} />
            <Text style={s.text}>Floating</Text>
          </View>
        )}
      </Press>
      {!folded && (
        <View style={s.paces} accessibilityLabel="Speed of the current">
          {PACES.map(([id, label]) => (
            <Chip key={id} label={label} on={marks === id} onPress={() => setSetting('marks', id)} />
          ))}
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  // Beside the view's buttons, where a note from the desk also comes up for a moment, over it.
  key: {
    position: 'absolute',
    left: 70,
    top: 12,
    width: 224,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    overflow: 'hidden',
  },
  pad: { paddingHorizontal: 12, paddingVertical: 10 },
  scale: { flexDirection: 'row', gap: 2 },
  step: { flex: 1, height: 8, borderRadius: 2 },
  marks: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  mark: { fontFamily: F.mono, fontSize: 12, lineHeight: 16, color: C.ink },
  wire: { marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: C.line },
  wireText: { fontFamily: F.medium, fontSize: 14, lineHeight: 18, color: C.ink },
  nothing: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  grey: { width: 20, height: 8, borderRadius: 2 },
  text: { flexShrink: 1, fontFamily: F.regular, fontSize: 13, lineHeight: 17, color: C.ink2 },
  paces: { flexDirection: 'row', gap: 6, paddingHorizontal: 12, paddingBottom: 12 },
});
