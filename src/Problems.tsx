// What's wrong while the power is on (a short, a chip with no power...), as the website's problems
// button lists it: a pill on the desk saying how many, and a panel listing them. Tapping one selects
// what it's about.
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Press } from './Press';
import { Icon } from './Px';
import { C, F, R } from './theme';

export interface Problem {
  text: string;
  /** Whose it is: "U2, 74LS173", or "The whole circuit". */
  owner: string;
}

export function ProblemsPill({ count, onPress }: { count: number; onPress: () => void }) {
  return (
    <Press style={s.pill} onPress={onPress} android_ripple={{ color: C.press }}>
      <Icon name="warn" color={C.bad} />
      <Text style={s.pillText}>{count === 1 ? '1 problem' : `${count} problems`}</Text>
    </Press>
  );
}

export function ProblemsPanel({
  problems,
  onPick,
  onClose,
}: {
  problems: Problem[];
  onPick: (index: number) => void;
  onClose: () => void;
}) {
  return (
    <View style={s.panel}>
      <View style={s.head}>
        <Text style={s.title}>{problems.length === 1 ? '1 problem' : `${problems.length} problems`}</Text>
        <Pressable onPress={onClose} style={s.close} accessibilityLabel="Close the problems">
          <Icon name="close" color={C.ink2} />
        </Pressable>
      </View>
      {problems.slice(0, 6).map((p, i) => (
        <Press
          key={`${i}${p.text}`}
          style={[s.row, i > 0 && s.rowLine]}
          onPress={() => onPick(i)}
          disabled={p.owner === 'The whole circuit'}
          android_ripple={{ color: C.press }}
        >
          <Text style={s.text}>{p.text}</Text>
          <Text style={s.owner} numberOfLines={1}>
            {p.owner}
          </Text>
        </Press>
      ))}
      {problems.length > 6 && <Text style={s.more}>And {problems.length - 6} more</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  pill: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: 19,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  pillText: { fontFamily: F.regular, fontSize: 14, color: C.ink },
  panel: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 0,
    backgroundColor: C.card,
    borderRadius: R.card,
    borderWidth: 1,
    borderColor: C.line2,
    overflow: 'hidden',
    elevation: 6,
    paddingBottom: 4,
  },
  head: { flexDirection: 'row', alignItems: 'center', paddingLeft: 14, height: 46 },
  title: { flex: 1, fontFamily: F.medium, fontSize: 15, color: C.ink },
  close: { width: 44, height: 46, alignItems: 'center', justifyContent: 'center' },
  row: { paddingHorizontal: 14, paddingVertical: 10 },
  rowLine: { borderTopWidth: 1, borderTopColor: C.line },
  text: { fontFamily: F.medium, fontSize: 14, color: C.ink },
  owner: { fontFamily: F.regular, fontSize: 13, color: C.ink3, marginTop: 2 },
  more: { fontFamily: F.regular, fontSize: 13, color: C.ink3, paddingHorizontal: 14, paddingVertical: 8 },
});
