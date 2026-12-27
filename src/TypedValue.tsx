// "Other" at the end of a part's usual values (a resistance, a capacitance): it turns into a box to type
// any value in, as it's printed on the part: 4k7, 22n. The desk reads what was typed and says so if it can't.
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { C, F, R } from './theme';
import { Chip } from './ui';

export interface TypedSpec {
  /** The value it has now, in `unit`: a bare number is taken to be in that too. */
  now: string;
  unit: string;
  /** One written as it's printed ("22n"). */
  example: string;
}

export function TypedValue({
  spec,
  label,
  onTyped,
}: {
  spec: TypedSpec;
  label: string;
  onTyped: (text: string) => void;
}) {
  const [text, setText] = useState<string | null>(null);
  if (text === null) return <Chip label="Other" onPress={() => setText(spec.now)} />;
  const done = (): void => {
    const typed = text.trim();
    setText(null);
    if (typed && typed !== spec.now) onTyped(typed);
  };
  return (
    <View style={s.field}>
      <TextInput
        style={s.input}
        value={text}
        onChangeText={setText}
        // Done blurs it, so this is once either way.
        onBlur={done}
        placeholder={spec.example}
        placeholderTextColor={C.ink3}
        accessibilityLabel={label}
        autoFocus
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={12}
        returnKeyType="done"
        selectTextOnFocus
        submitBehavior="blurAndSubmit"
      />
      <Text style={s.unit}>{spec.unit}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  field: {
    width: 104,
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.ink,
    backgroundColor: C.card,
    paddingHorizontal: 8,
  },
  input: { flex: 1, minWidth: 0, outlineWidth: 0, padding: 0, fontFamily: F.mono, fontSize: 14, color: C.ink, textAlign: 'right' },
  unit: { fontFamily: F.regular, fontSize: 13, color: C.ink3, marginLeft: 4 },
});
