// The Probes panel over the desk: one lane per probe, the last stretch of circuit time drawn as the
// desk sends it (a letter a column, see `traces` in the main project's src/embed.ts), with the probe's
// name in its colour, what it reads now and a button to listen to it. How long a stretch is picked along
// the top.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Press } from './Press';
import Svg, { Path } from 'react-native-svg';
import { Icon } from './Px';
import { C, F, R } from './theme';

export interface Lane {
  /** The probe's, to listen to it by. */
  id: string;
  ref: string;
  color: string;
  reading: string;
  cols: string;
  /** Whether it's being listened to, and what's in the way if it can't be heard. */
  heard: 'no' | 'yes' | 'slow' | 'muted';
}

export const SPANS = [
  { span: 0.001, label: '1 ms' },
  { span: 0.01, label: '10 ms' },
  { span: 0.1, label: '100 ms' },
  { span: 1, label: '1 s' },
  { span: 10, label: '10 s' },
] as const;

const LANE_HEIGHT = 40;
const HI = 7;
const LO = 31;
const MID = (HI + LO) / 2;

/** One lane's line: high and low as a line, switching inside a column as a filled block, floating dashed in the middle. */
function lanePaths(cols: string, width: number): { line: string; fill: string; loose: string } {
  const w = width / Math.max(1, cols.length);
  let line = '';
  let fill = '';
  let loose = '';
  let lastY: number | null = null;
  for (let c = 0; c < cols.length; c++) {
    const x = c * w;
    const ch = cols[c];
    if (ch === 'x') {
      fill += `M${x} ${HI}h${w}V${LO}h${-w}Z`;
      lastY = null;
      continue;
    }
    if (ch === 'z') {
      loose += `M${x} ${MID}h${w}`;
      lastY = null;
      continue;
    }
    if (ch === '.') {
      lastY = null;
      continue;
    }
    const y = ch === 'h' ? HI : ch === 'l' ? LO : MID;
    line += lastY === null ? `M${x} ${y}` : lastY !== y ? `V${y}` : '';
    line += `H${x + w}`;
    if (ch === 'h') fill += `M${x} ${HI}h${w}V${LO}h${-w}Z`;
    lastY = y;
  }
  return { line, fill, loose };
}

export function ProbesPanel({
  lanes,
  span,
  onSpan,
  onListen,
  onClose,
}: {
  lanes: Lane[];
  span: number;
  onSpan: (span: number) => void;
  /** Headphones on this probe, or off. */
  onListen: (id: string | null) => void;
  onClose: () => void;
}) {
  const [width, setWidth] = useState(0);
  return (
    <View style={s.panel}>
      <View style={s.head}>
        <Text style={s.title}>Probes</Text>
        <View style={s.spans}>
          {SPANS.map((x) => (
            <Pressable key={x.span} onPress={() => onSpan(x.span)} style={[s.span, x.span === span && s.spanOn]}>
              <Text style={[s.spanText, x.span === span && s.spanTextOn]}>{x.label}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={onClose} style={s.close} accessibilityLabel="Close the probes">
          <Icon name="close" color={C.ink2} />
        </Pressable>
      </View>
      {lanes.length === 0 && <Text style={s.empty}>Power on to see the probes</Text>}
      {lanes.map((l) => {
        const p = width ? lanePaths(l.cols, width) : null;
        const on = l.heard !== 'no';
        return (
          <View key={l.ref} style={s.lane}>
            <View style={s.label}>
              <Text style={[s.ref, { color: l.color }]}>{l.ref}</Text>
              <Text style={s.reading} numberOfLines={1}>
                {l.heard === 'slow' ? 'Too slow' : l.heard === 'muted' ? 'Muted' : l.reading}
              </Text>
            </View>
            <View style={s.trace} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
              {p && (
                <Svg width={width} height={LANE_HEIGHT}>
                  <Path d={p.fill} fill={l.color} fillOpacity={0.16} />
                  <Path d={p.loose} stroke={C.ink3} strokeWidth={1.2} strokeDasharray="3 3" fill="none" />
                  <Path d={p.line} stroke={C.ink} strokeWidth={1.4} fill="none" />
                </Svg>
              )}
            </View>
            <Pressable
              onPress={() => onListen(on ? null : l.id)}
              style={s.listen}
              accessibilityRole="switch"
              accessibilityLabel={`Listen to ${l.ref}`}
              accessibilityState={{ checked: on }}
            >
              <View style={[s.listenIcon, on && s.listenOn]}>
                <Icon name="listen" color={on ? '#fff' : C.ink2} />
              </View>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

/** The button that opens the panel, shown once there's a probe on the desk. */
export function ProbesPill({ onPress }: { onPress: () => void }) {
  return (
    <Press style={s.pill} onPress={onPress} android_ripple={{ color: C.press }}>
      <Icon name="trace" color={C.ink} />
      <Text style={s.pillText}>Probes</Text>
    </Press>
  );
}

const s = StyleSheet.create({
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
    paddingBottom: 6,
  },
  head: { flexDirection: 'row', alignItems: 'center', paddingLeft: 14, height: 46, gap: 8 },
  title: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  spans: { flexDirection: 'row', flex: 1, justifyContent: 'flex-end', gap: 2 },
  span: { height: 30, paddingHorizontal: 7, borderRadius: 6, justifyContent: 'center' },
  spanOn: { backgroundColor: C.raised },
  spanText: { fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  spanTextOn: { color: C.ink },
  close: { width: 44, height: 46, alignItems: 'center', justifyContent: 'center' },
  empty: { fontFamily: F.regular, fontSize: 14, color: C.ink3, paddingHorizontal: 14, paddingVertical: 10 },
  lane: {
    flexDirection: 'row',
    alignItems: 'center',
    height: LANE_HEIGHT + 4,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  label: { width: 86, paddingLeft: 14 },
  ref: { fontFamily: F.mono, fontSize: 13 },
  reading: { fontFamily: F.mono, fontSize: 12, color: C.ink2, fontVariant: ['tabular-nums'] },
  trace: { flex: 1, height: LANE_HEIGHT },
  listen: { width: 48, height: LANE_HEIGHT + 4, alignItems: 'center', justifyContent: 'center' },
  listenIcon: { width: 32, height: 32, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  listenOn: { backgroundColor: C.ink },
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
});
