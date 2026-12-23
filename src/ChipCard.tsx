// The parts of the card for chips that hold or run something: a memory chip's bytes (a page at a time,
// with Erase and ready-made contents for an EEPROM), a 6502's registers and flags, and the way into Code.
// What they show comes from the desk (src/embed-chips.ts in the main project).
import { LegacyScrollView } from 'react-native-gesture-handler';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Press } from './Press';
import { Icon } from './Px';
import { C, F, R } from './theme';
import { Chip } from './ui';

export interface DeskMemory {
  size: number;
  from: number;
  rows: { at: string; bytes: string[] }[];
  rom: boolean;
  presets: string[];
  note: string;
}

export interface DeskCpu {
  regs: { name: string; value: string }[];
  flags: { name: string; on: boolean }[];
  note: string;
}

const PAGE = 64;
export const MEMORY_ROW = 22;

/** How tall the Memory section is, for the card's stops. */
export function memoryHeight(m: DeskMemory): number {
  return 44 + (m.rows.length ? m.rows.length * MEMORY_ROW + 8 : 30) + (m.rom ? 48 : 0);
}
export const CPU_HEIGHT = 44 + 52 + 34;

export function MemorySection({
  memory,
  onFrom,
  onFill,
}: {
  memory: DeskMemory;
  onFrom: (from: number) => void;
  onFill: (preset: number | null) => void;
}) {
  const paged = memory.size > PAGE;
  return (
    <View>
      <View style={s.head}>
        <Text style={s.label}>Memory</Text>
        {paged && (
          <View style={s.pager}>
            <Pressable
              style={s.pageBtn}
              onPress={() => onFrom(Math.max(0, memory.from - PAGE))}
              accessibilityLabel="Back"
            >
              <Icon name="chevl" color={memory.from > 0 ? C.ink : C.ink3} />
            </Pressable>
            <Text style={s.at}>{memory.from.toString(16).toUpperCase().padStart(4, '0')}</Text>
            <Pressable
              style={s.pageBtn}
              onPress={() => onFrom(Math.min(memory.size - PAGE, memory.from + PAGE))}
              accessibilityLabel="On"
            >
              <Icon name="chevr" color={memory.from + PAGE < memory.size ? C.ink : C.ink3} />
            </Pressable>
          </View>
        )}
      </View>
      {memory.rows.length ? (
        <View style={s.hex}>
          {memory.rows.map((r) => (
            <Text key={r.at} style={s.hexRow}>
              <Text style={s.hexAt}>{r.at} </Text>
              {r.bytes.join(' ')}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={s.note}>{memory.note}</Text>
      )}
      {memory.rom && (
        <LegacyScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.fills}>
          <Chip label="Erase" onPress={() => onFill(null)} />
          {memory.presets.map((p, i) => (
            <Chip key={p} label={p} onPress={() => onFill(i)} />
          ))}
        </LegacyScrollView>
      )}
    </View>
  );
}

export function CpuSection({ cpu }: { cpu: DeskCpu }) {
  return (
    <View>
      <View style={s.head}>
        <Text style={s.label}>CPU</Text>
        {!!cpu.note && <Text style={s.cpuNote}>{cpu.note}</Text>}
      </View>
      <View style={s.regs}>
        {cpu.regs.map((r) => (
          <View key={r.name} style={s.reg}>
            <Text style={s.regName}>{r.name}</Text>
            <Text style={s.regValue}>{r.value || '–'}</Text>
          </View>
        ))}
      </View>
      <View style={s.flags}>
        {cpu.flags.map((f, i) => (
          <Text key={i} style={[s.flag, f.on && s.flagOn]}>
            {f.name === '-' ? '–' : f.name}
          </Text>
        ))}
      </View>
    </View>
  );
}

export const CODE_HEIGHT = 56;

/** The way into the Code editor, first on the card of everything that runs a program, with what it runs now. */
export function CodeButton({
  runs,
  terminal,
  onOpen,
}: {
  runs: string;
  /** It has a terminal to type into, not code. */
  terminal?: boolean;
  onOpen: () => void;
}) {
  return (
    <View style={s.codeRow}>
      <Press style={s.codeBtn} onPress={onOpen} android_ripple={{ color: '#3a3733' }}>
        <Icon name={terminal ? 'terminal' : 'code'} color="#fff" />
        <Text style={s.codeText}>{terminal ? 'Terminal' : 'Code'}</Text>
        <Text style={s.codeRuns} numberOfLines={1}>
          {runs}
        </Text>
      </Press>
    </View>
  );
}

const s = StyleSheet.create({
  head: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  label: { fontFamily: F.regular, fontSize: 13, color: C.ink2, flex: 1 },
  pager: { flexDirection: 'row', alignItems: 'center' },
  pageBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  at: { fontFamily: F.mono, fontSize: 13, color: C.ink, minWidth: 40, textAlign: 'center' },
  hex: { paddingHorizontal: 16, paddingBottom: 8 },
  hexRow: { fontFamily: F.mono, fontSize: 13, lineHeight: MEMORY_ROW, color: C.ink, fontVariant: ['tabular-nums'] },
  hexAt: { color: C.ink3 },
  note: { fontFamily: F.regular, fontSize: 13, color: C.ink3, paddingHorizontal: 16, height: 30 },
  fills: { gap: 6, paddingHorizontal: 16, paddingVertical: 6, alignItems: 'center' },
  cpuNote: { fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  regs: { flexDirection: 'row', paddingHorizontal: 16, height: 52 },
  reg: { flex: 1 },
  regName: { fontFamily: F.regular, fontSize: 11, color: C.ink3 },
  regValue: { fontFamily: F.mono, fontSize: 16, color: C.ink, fontVariant: ['tabular-nums'] },
  flags: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, height: 34, alignItems: 'center' },
  flag: { fontFamily: F.mono, fontSize: 13, color: C.ink3 },
  flagOn: { color: C.ink },
  codeRow: { height: CODE_HEIGHT, paddingHorizontal: 16, paddingTop: 4 },
  codeBtn: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: R.control,
    backgroundColor: C.ink,
    overflow: 'hidden',
  },
  codeText: { fontFamily: F.medium, fontSize: 15, color: '#fff' },
  codeRuns: { flex: 1, textAlign: 'right', fontFamily: F.regular, fontSize: 13, color: 'rgba(255,255,255,0.7)' },
});
