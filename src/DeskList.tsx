// "On this desk": every part, instrument and breadboard by its reference name, and the wires, as the website's parts
// panel lists them. The desk does the searching and says what's wrong; a tap selects what a line stands for.
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { Press } from './Press';
import { Icon } from './Px';
import { C, F, R } from './theme';
import { BottomSheet, SheetHead } from './ui';

export interface DeskLine {
  section: string;
  ref: string;
  name: string;
  value: string;
  problems: string[];
}

export function DeskListSheet({
  open,
  lines,
  onQuery,
  onPick,
  onClose,
}: {
  open: boolean;
  /** Null till the desk has sent any. */
  lines: DeskLine[] | null;
  /** What to list: what's typed, '' for everything, null when it's shut. */
  onQuery: (query: string | null) => void;
  onPick: (index: number) => void;
  onClose: () => void;
}) {
  const { height } = useWindowDimensions();
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);
  useEffect(() => {
    onQuery(open ? query : null);
  }, [open, query, onQuery]);
  const searching = !!query.trim();
  return (
    <BottomSheet open={open} onClose={onClose}>
      <SheetHead left="" onLeft={onClose} title="On this desk" right="Done" onRight={onClose} />
      <TextInput
        style={s.search}
        value={query}
        onChangeText={setQuery}
        placeholder="Search"
        placeholderTextColor={C.ink3}
        accessibilityLabel="Search what’s on this desk"
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
      />
      <FlatList
        style={{ height: height * 0.5 }}
        contentContainerStyle={s.list}
        data={lines ?? undefined}
        keyExtractor={(l, i) => `${l.section}${l.ref || i}`}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          lines ? (
            <Text style={s.none}>
              {searching ? `Nothing called “${query.trim()}” on this desk` : 'Nothing on this desk yet'}
            </Text>
          ) : undefined
        }
        renderItem={({ item, index }) => (
          <>
            {!searching && item.section !== lines?.[index - 1]?.section && <Text style={s.head}>{item.section}</Text>}
            <Press style={s.line} onPress={() => onPick(index)} android_ripple={{ color: C.press }}>
              <Text style={s.ref}>{item.ref}</Text>
              <View style={s.body}>
                <Text style={s.name}>{item.name}</Text>
                {item.problems.map((p, i) => (
                  <View key={i} style={s.problem}>
                    <Icon name="warn" color={C.bad} />
                    <Text style={s.problemText}>{p}</Text>
                  </View>
                ))}
              </View>
              <Text style={s.value}>{item.value}</Text>
            </Press>
          </>
        )}
      />
    </BottomSheet>
  );
}

const s = StyleSheet.create({
  search: {
    marginHorizontal: 16,
    height: 44,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line2,
    borderRadius: R.control,
    paddingHorizontal: 14,
    fontFamily: F.regular,
    fontSize: 16,
    color: C.ink,
  },
  list: { paddingBottom: 16 },
  head: { fontFamily: F.medium, fontSize: 13, color: C.ink3, marginTop: 16, marginBottom: 4, marginHorizontal: 16 },
  line: { minHeight: 44, paddingVertical: 10, paddingHorizontal: 16, flexDirection: 'row', gap: 12 },
  ref: { width: 48, fontFamily: F.mono, fontSize: 14, lineHeight: 20, color: C.ink2 },
  body: { flex: 1 },
  name: { fontFamily: F.regular, fontSize: 15, lineHeight: 20, color: C.ink },
  // A sound's file name can be long, and mustn't squeeze the name out.
  value: { maxWidth: '40%', textAlign: 'right', fontFamily: F.regular, fontSize: 15, lineHeight: 20, color: C.ink2 },
  problem: { flexDirection: 'row', gap: 6, marginTop: 4 },
  problemText: { flex: 1, fontFamily: F.regular, fontSize: 13, lineHeight: 17, color: C.bad },
  none: { padding: 32, textAlign: 'center', fontFamily: F.regular, fontSize: 15, color: C.ink2 },
});
