// A number in the part card (a bench supply's voltage, a scope's trigger level): − and + step it, and
// the number itself can be typed. It's sent when a step is tapped or typing ends.
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Press } from './Press';
import { Icon } from './Px';
import { C, F, R } from './theme';

export interface StepperSpec {
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  /** A button that puts it back to automatic ("Middle"), sent as 'reset'. */
  reset?: string;
}

const decimals = (step: number): number => Math.max(0, Math.ceil(-Math.log10(step) - 1e-9));

export function Stepper({ spec, onChange }: { spec: StepperSpec; onChange: (value: string) => void }) {
  const digits = decimals(spec.step);
  const shown = spec.value.toFixed(digits);
  const [text, setText] = useState(shown);
  const [typing, setTyping] = useState(false);
  // The desk's value wins unless it's being typed over.
  useEffect(() => {
    if (!typing) setText(shown);
  }, [shown, typing]);
  const clamp = (v: number): number => Math.min(spec.max, Math.max(spec.min, v));
  const by = (k: number): void => {
    const v = clamp(Math.round((spec.value + k * spec.step) / spec.step) * spec.step);
    onChange(v.toFixed(digits));
  };
  const done = (): void => {
    setTyping(false);
    const v = Number(text.replace(',', '.'));
    if (Number.isFinite(v)) onChange(clamp(v).toFixed(digits));
    else setText(shown);
  };
  return (
    <View style={s.row}>
      <Press
        style={s.step}
        onPress={() => by(-1)}
        disabled={spec.value <= spec.min}
        accessibilityLabel="Less"
        android_ripple={{ color: C.press }}
      >
        <Icon name="minus" color={spec.value <= spec.min ? C.line2 : C.ink} />
      </Press>
      <View style={[s.field, typing && { borderColor: C.ink }]}>
        <TextInput
          style={s.input}
          value={text}
          onChangeText={setText}
          onFocus={() => setTyping(true)}
          onBlur={done}
          onSubmitEditing={done}
          keyboardType="decimal-pad"
          returnKeyType="done"
          selectTextOnFocus
        />
        <Text style={s.unit}>{spec.unit}</Text>
      </View>
      <Press
        style={s.step}
        onPress={() => by(1)}
        disabled={spec.value >= spec.max}
        accessibilityLabel="More"
        android_ripple={{ color: C.press }}
      >
        <Icon name="plus" color={spec.value >= spec.max ? C.line2 : C.ink} />
      </Press>
      {!!spec.reset && (
        <Press style={s.reset} onPress={() => onChange('reset')} android_ripple={{ color: C.press }}>
          <Text style={s.resetText}>{spec.reset}</Text>
        </Press>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 16 },
  step: {
    width: 36,
    height: 34,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  field: {
    width: 92,
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    paddingHorizontal: 8,
  },
  input: {
    flex: 1,
    minWidth: 0,
    outlineWidth: 0,
    padding: 0,
    fontFamily: F.mono,
    fontSize: 14,
    color: C.ink,
    textAlign: 'right',
  },
  unit: { fontFamily: F.regular, fontSize: 13, color: C.ink3, marginLeft: 4 },
  reset: {
    height: 34,
    paddingHorizontal: 10,
    justifyContent: 'center',
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    overflow: 'hidden',
  },
  resetText: { fontFamily: F.regular, fontSize: 14, color: C.ink2 },
});
