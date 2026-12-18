// A setting picked from two tiles, each with a small picture of what it looks like: Graphics (High or
// Low) and Wires (Tidy or Classic) in Settings, drawn as the website's Settings draws them.
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { Press } from './Press';
import { C, F, R } from './theme';

export interface Choice<T extends string> {
  value: T;
  label: string;
  picture: ReactNode;
  /** A small tag beside the label, like a key on a keyboard ("New"). */
  tag?: string;
}

/** A labelled pair of tiles, one row of a Settings group. */
export function Choices<T extends string>({
  label,
  first,
  value,
  choices,
  aspect,
  onChange,
}: {
  label: string;
  first?: boolean;
  value: T;
  choices: readonly Choice<T>[];
  /** How wide the pictures are for their height. */
  aspect: number;
  onChange: (value: T) => void;
}) {
  return (
    <View style={[s.row, !first && s.rowLine]} accessibilityRole="radiogroup" accessibilityLabel={label}>
      <Text style={s.label}>{label}</Text>
      <View style={s.tiles}>
        {choices.map((c) => {
          const on = c.value === value;
          return (
            <Press
              key={c.value}
              style={[s.tile, on && s.tileOn]}
              onPress={() => onChange(c.value)}
              android_ripple={{ color: C.press }}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              accessibilityLabel={c.label}
            >
              <View style={[s.picture, { aspectRatio: aspect }]}>{c.picture}</View>
              <View style={s.name}>
                <Text style={s.nameText}>{c.label}</Text>
                {!!c.tag && (
                  <View style={s.keycap}>
                    <Text style={s.keycapText}>{c.tag}</Text>
                  </View>
                )}
              </View>
            </Press>
          );
        })}
      </View>
    </View>
  );
}

const BOARD = '#f9f8f4';
const BOARD_EDGE = '#d6d1c6';
const HOLE = 'rgba(69,66,61,0.55)';

/** A strip of breadboard with a red wire arched over it: smooth for High. */
export function HighPicture() {
  const d = 'M23 35Q60 -6 97 35';
  return (
    <Svg viewBox="0 0 120 48" width="100%" height="100%">
      <Rect x={6} y={26} width={108} height={18} rx={3} fill={BOARD} stroke={BOARD_EDGE} />
      {Array.from({ length: 11 }, (_, i) => (
        <Rect key={i} x={12 + i * 9.2} y={33} width={4} height={4} rx={1} fill={HOLE} />
      ))}
      <Path d="M24 38Q61 0 98 38" stroke="rgba(31,29,26,.18)" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d={d} stroke="#a52820" strokeWidth={5.2} fill="none" strokeLinecap="round" />
      <Path d={d} stroke={C.railRed} strokeWidth={3.6} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** The same wire on a coarse grid of square cells, no outline, no shadow: Low. */
export function LowPicture() {
  const cells: string[] = [];
  const seen = new Set<string>();
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const x = (1 - t) * (1 - t) * 23 + 2 * (1 - t) * t * 60 + t * t * 97;
    const y = (1 - t) * (1 - t) * 35 + 2 * (1 - t) * t * -6 + t * t * 35;
    const k = `${Math.round(x / 4) * 4},${Math.round(y / 4) * 4}`;
    if (!seen.has(k)) {
      seen.add(k);
      cells.push(k);
    }
  }
  return (
    <Svg viewBox="0 0 120 48" width="100%" height="100%">
      <Rect x={6} y={26} width={108} height={18} fill={BOARD} stroke={BOARD_EDGE} />
      {Array.from({ length: 11 }, (_, i) => (
        <Rect key={i} x={12 + i * 9.2} y={33} width={4} height={4} fill={HOLE} />
      ))}
      {cells.map((k) => {
        const [x, y] = k.split(',').map(Number);
        return <Rect key={k} x={x - 2} y={y - 2} width={4} height={4} fill={C.railRed} />;
      })}
    </Svg>
  );
}

/** Three blue wires from one row of holes to another, past a chip. */
function WiresPicture({ paths, width }: { paths: string[]; width: number }) {
  return (
    <Svg viewBox="0 0 120 64" width="100%" height="100%">
      <Rect x={6} y={30} width={108} height={28} rx={3} fill={BOARD} stroke={BOARD_EDGE} />
      {[12, 20, 28].map((x) => (
        <Rect key={`a${x}`} x={x} y={50} width={4} height={4} rx={1} fill={HOLE} />
      ))}
      {[88, 96, 104].map((x) => (
        <Rect key={`b${x}`} x={x} y={36} width={4} height={4} rx={1} fill={HOLE} />
      ))}
      <Rect x={50} y={34} width={20} height={10} rx={1.5} fill="#2b2a28" />
      {paths.map((d) => (
        <Path key={`o${d}`} d={d} stroke="#1f56b0" strokeWidth={width + 1.2} fill="none" strokeLinecap="round" />
      ))}
      {paths.map((d) => (
        <Path
          key={`i${d}`}
          d={d}
          stroke="#3b7ff0"
          strokeWidth={width}
          fill="none"
          strokeLinecap="round"
          transform="translate(-0.6 -0.8)"
        />
      ))}
    </Svg>
  );
}

/** Tidy: flat and side by side. */
export const TidyPicture = () => (
  <WiresPicture
    width={2.4}
    paths={[
      'M14 51C16 46 22 47 34 47H86C94 47 90 40 90 38',
      'M22 51C24 48 28 50 36 50H88C96 50 98 41 98 38',
      'M30 51C32 52 34 53 40 53H90C100 53 106 44 106 38',
    ]}
  />
);

/** Classic: each on its own, piled up and arched over the chip. */
export const ClassicPicture = () => (
  <WiresPicture
    width={3.2}
    paths={[
      'M14 51C14 36 18 30 30 30H82C92 30 90 40 90 38',
      'M22 51C20 28 24 21 36 21H86C98 21 98 34 98 38',
      'M30 51C26 20 30 12 42 12H90C104 12 106 30 106 38',
    ]}
  />
);

const s = StyleSheet.create({
  row: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 14, gap: 10 },
  rowLine: { borderTopWidth: 1, borderTopColor: C.line },
  label: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  tiles: { flexDirection: 'row', gap: 10 },
  tile: {
    flex: 1,
    padding: 6,
    paddingBottom: 10,
    gap: 8,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    overflow: 'hidden',
  },
  tileOn: { borderWidth: 2, borderColor: C.ink, padding: 5, paddingBottom: 9 },
  picture: { borderRadius: R.control - 2, backgroundColor: C.desk, overflow: 'hidden' },
  name: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 4 },
  nameText: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  keycap: {
    height: 18,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderBottomWidth: 2,
    borderColor: C.line2,
    borderRadius: 4,
    backgroundColor: C.card,
    justifyContent: 'center',
  },
  keycapText: { fontFamily: F.mono, fontSize: 11, color: C.ink2 },
});
