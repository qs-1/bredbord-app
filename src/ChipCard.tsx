// The parts of the card for chips that hold or run something: a memory chip's bytes (a page at a time,
// with Erase and ready-made contents for an EEPROM), a 6502's registers and flags, and the Code editor
// that assembles 6502 code into an AT28C256. What they show comes from the desk (src/embed-chips.ts in
// the main project).
import { useEffect, useState } from 'react';
import { LegacyScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Press } from './Press';
import { Icon } from './Px';
import { C, F, R } from './theme';
import { Chip } from './ui';
import { Overlay } from './overlay';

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

/** The row that opens the Code editor. */
export function CodeRow({ onOpen }: { onOpen: () => void }) {
  return (
    <Press style={s.codeRow} onPress={onOpen} android_ripple={{ color: C.press }}>
      <Icon name="code" color={C.ink} />
      <Text style={s.codeText}>Code</Text>
      <Text style={s.codeLang}>6502 assembly</Text>
      <Icon name="chevr" color={C.ink3} />
    </Press>
  );
}

/**
 * The Code editor over the whole app: the chip's assembly to change, and Write to chip, which
 * assembles it into the EEPROM. What happened shows under the bar.
 */
export function CodeEditor({
  title,
  source,
  result,
  onWrite,
  onClose,
}: {
  title: string;
  source: string | null;
  result: { ok: boolean; text: string; line?: number } | null;
  onWrite: (source: string) => void;
  onClose: () => void;
}) {
  const insets = useSafeAreaInsets();
  const [text, setText] = useState(source ?? '');
  useEffect(() => {
    if (source !== null) setText(source);
  }, [source]);
  return (
    <Overlay onBack={onClose}>
      <View style={[s.editor, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <View style={s.bar}>
          <Pressable style={s.barBtn} onPress={onClose} accessibilityLabel="Close the code">
            <Icon name="close" color={C.ink} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={s.barTitle}>Code</Text>
            <Text style={s.barSub} numberOfLines={1}>
              {title}, 6502 assembly
            </Text>
          </View>
          <Press style={s.write} onPress={() => onWrite(text)} android_ripple={{ color: '#3a3733' }}>
            <Text style={s.writeText}>Write to chip</Text>
          </Press>
        </View>
        {result && (
          <View style={[s.result, !result.ok && s.resultBad]}>
            <Icon name={result.ok ? 'check' : 'warn'} color={result.ok ? C.ink2 : C.bad} />
            <Text style={[s.resultText, !result.ok && { color: C.bad }]}>
              {result.line ? `Line ${result.line}: ` : ''}
              {result.text}
            </Text>
          </View>
        )}
        <TextInput
          style={s.source}
          value={text}
          onChangeText={setText}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          textAlignVertical="top"
          editable={source !== null}
        />
      </View>
    </Overlay>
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
  codeRow: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  codeText: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  codeLang: { flex: 1, textAlign: 'right', fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  editor: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: C.bar },
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  barBtn: { width: 52, height: 56, alignItems: 'center', justifyContent: 'center' },
  barTitle: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  barSub: { fontFamily: F.regular, fontSize: 12, color: C.ink3 },
  write: {
    height: 38,
    paddingHorizontal: 14,
    borderRadius: R.control,
    backgroundColor: C.ink,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  writeText: { fontFamily: F.medium, fontSize: 14, color: '#fff' },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  resultBad: { backgroundColor: 'rgba(200,53,43,0.06)' },
  resultText: { flex: 1, fontFamily: F.regular, fontSize: 13, color: C.ink2 },
  source: { flex: 1, padding: 16, fontFamily: F.mono, fontSize: 14, lineHeight: 21, color: C.ink },
});
