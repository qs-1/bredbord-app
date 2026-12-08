// A slider for a value from 0 to 1000 (a potentiometer's knob): drag the thumb, or tap the track to
// jump there. The thumb moves on the phone's graphics side, so it keeps up with the finger; each new
// value is handed to `onChange` as it goes.
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { C } from './theme';

const THUMB = 24;

export function Slider({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  // How far the thumb can travel, kept where the gestures (on the graphics side) can read it.
  const track = useSharedValue(1);
  const at = useSharedValue(value / 1000);
  const dragging = useSharedValue(false);
  const from = useSharedValue(0);

  // The desk's own value, while the finger isn't on it (a change made elsewhere).
  useEffect(() => {
    if (!dragging.value) at.value = value / 1000;
  }, [value, at, dragging]);

  const send = (v: number): void => onChange(Math.round(v * 1000));

  const pan = usePanGesture({
    onBegin: () => {
      'worklet';
      dragging.value = true;
      from.value = at.value;
    },
    onUpdate: (e) => {
      'worklet';
      at.value = Math.min(1, Math.max(0, from.value + e.translationX / track.value));
      scheduleOnRN(send, at.value);
    },
    onFinalize: () => {
      'worklet';
      dragging.value = false;
    },
  });
  const tap = useTapGesture({
    onDeactivate: (e) => {
      'worklet';
      at.value = Math.min(1, Math.max(0, (e.x - THUMB / 2) / track.value));
      scheduleOnRN(send, at.value);
    },
  });

  // A drag wins over a tap, so a slide that starts with a touch doesn't jump first.
  const gesture = useExclusiveGestures(pan, tap);

  const fill = useAnimatedStyle(() => ({ width: at.value * track.value }));
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: at.value * track.value }] }));

  return (
    <GestureDetector gesture={gesture}>
      <View style={s.box} onLayout={(e) => (track.value = Math.max(1, e.nativeEvent.layout.width - THUMB))}>
        <View style={s.rail} />
        <Animated.View style={[s.fill, fill]} />
        <Animated.View style={[s.thumb, thumb]} />
      </View>
    </GestureDetector>
  );
}

const s = StyleSheet.create({
  box: { height: 40, justifyContent: 'center' },
  rail: {
    position: 'absolute',
    left: THUMB / 2,
    right: THUMB / 2,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.raised,
  },
  fill: { position: 'absolute', left: THUMB / 2, height: 4, borderRadius: 2, backgroundColor: C.ink },
  thumb: {
    position: 'absolute',
    left: 0,
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: C.card,
    borderWidth: 1.5,
    borderColor: C.ink,
  },
});
