// A bottom sheet that behaves as Android's do: it follows the finger exactly, carries on with the
// speed of a flick, and settles at one of its stops (shut, part open, fully open). It slides as one
// piece on the phone's graphics side, so nothing is laid out again while it moves.
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ReactNode,
} from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { GestureDetector, ScrollView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN, scheduleOnUI } from 'react-native-worklets';
import { C, R } from './theme';

export interface SheetHandle {
  /** Slides to stop `index` (0 is shut). */
  go(index: number): void;
}

const SPRING = { damping: 34, stiffness: 340, mass: 1, overshootClamping: false } as const;

export const Sheet = forwardRef<
  SheetHandle,
  {
    /** How much of the sheet shows at each stop, in screen units, smallest first. 0 for shut. */
    stops: readonly number[];
    /** Space kept clear under the sheet (the tool bar), so it rises from above that. */
    bottom: number;
    /** Called with the stop the sheet has settled at. */
    onSettle?: (index: number) => void;
    /** The part that's dragged: a handle bar is drawn above it. */
    header?: ReactNode;
    children?: ReactNode;
    /** How much of it shows, frame by frame: for things that ride on top of it to follow it smoothly. */
    position?: SharedValue<number>;
    /**
     * The whole sheet is dragged, not only its header, and what's in it scrolls once it's taller than the
     * top stop. With it, `onHeight` is told how tall the header and everything under it are.
     */
    dragAll?: boolean;
    onHeight?: (height: number) => void;
    /**
     * Told when a finger comes down on it or it starts to slide (true), and when it's let go and has come
     * to rest (false).
     */
    onMoving?: (moving: boolean) => void;
    /** Stands at the right this wide, `right` in from the edge, rather than all across. */
    side?: { width: number; right: number } | null;
  }
>(function Sheet({ stops, bottom, onSettle, header, children, position, dragAll, onHeight, onMoving, side }, ref) {
  const { height: screen } = useWindowDimensions();
  const tallest = stops[stops.length - 1];
  /** How much shows now. */
  const own = useSharedValue(0);
  const shown = position ?? own;
  const from = useSharedValue(0);

  // The stop it's at (or going to) and the header's height: what's under the header fits what shows,
  // so a list in it scrolls to its end at every stop, not only the tallest.
  const [at, setAt] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [bodyHeight, setBodyHeight] = useState(0);
  // For the drag, on the graphics side: the stop it's at, whether the body overflows, how far it's scrolled.
  const atTop = useSharedValue(false);
  const overflows = useSharedValue(false);
  const scrolled = useSharedValue(0);
  const last = useSharedValue(0);
  const moved = useSharedValue(false);
  // Whether the finger came down on the handle or the header: there it always moves the sheet, even
  // with what's under it scrolled down.
  const onHead = useSharedValue(false);
  const headTall = useSharedValue(0);
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  // While it's dragged, what's under the header is as tall as the top stop allows, so nothing below the
  // stop it left is cut off as it comes into view.
  const [dragging, setDragging] = useState(false);
  const settle = (index: number): void => {
    setAt(index);
    setDragging(false);
    atTop.value = index === stops.length - 1;
    // Lower than fully open, what's in it starts from its top again.
    if (index < stops.length - 1 && scrolled.value > 0) scroller.current?.scrollTo({ y: 0, animated: true });
    onSettle?.(index);
  };
  const room = Math.max(0, (dragAll || dragging ? tallest : stops[at] || tallest) - headerHeight);
  useEffect(() => {
    overflows.value = !!dragAll && bodyHeight > room + 1;
    atTop.value = at === stops.length - 1;
    headTall.value = headerHeight;
  }, [dragAll, bodyHeight, room, at, stops.length, overflows, atTop, headTall, headerHeight]);

  // The drag's handlers see these through steady functions, so the drag itself is set up once (and again
  // only when the stops change): set up anew on every render, as what's in the sheet changes several times
  // a second while a circuit runs, it stuttered under the finger.
  const settleRef = useRef(settle);
  settleRef.current = settle;
  const settleNow = useCallback((index: number) => settleRef.current(index), []);
  const movingRef = useRef(onMoving);
  movingRef.current = onMoving;
  const movingNow = useCallback((moving: boolean) => movingRef.current?.(moving), []);
  const stopsKey = stops.join(',');
  // Whether it's moving is worked out here on the graphics side, where the touches and the slides are, so
  // the two never cross on the way: touched (from the moment the finger comes down, so whatever waits
  // for it is told before it moves) or sliding. Each slide has a number; one cut short by the next
  // doesn't say it has ended.
  const touched = useSharedValue(false);
  const sliding = useSharedValue(false);
  const slide = useSharedValue(0);
  const told = useSharedValue(false);
  const tell = useCallback(() => {
    'worklet';
    const now = touched.value || sliding.value;
    if (now === told.value) return;
    told.value = now;
    scheduleOnRN(movingNow, now);
  }, [touched, sliding, told, movingNow]);
  const slideTo = useCallback(
    (to: number, velocity: number) => {
      'worklet';
      const n = slide.value + 1;
      slide.value = n;
      sliding.value = true;
      tell();
      shown.value = withSpring(to, { ...SPRING, velocity }, () => {
        'worklet';
        if (slide.value !== n) return;
        sliding.value = false;
        tell();
      });
    },
    [slide, sliding, shown, tell],
  );

  useImperativeHandle(ref, () => ({
    go(index: number) {
      const to = stops[index] ?? 0;
      scheduleOnUI(() => {
        'worklet';
        if (Math.abs(shown.value - to) > 0.5) slideTo(to, 0);
      });
      settle(index);
    },
  }));

  const panConfig = useMemo(
    () => ({
      // Only an up or down drag: a sideways one is left to the row of choices it started on, and a tap to its button.
      activeOffsetY: [-8, 8] as [number, number],
      failOffsetX: [-16, 16] as [number, number],
      onBegin: (e: { y: number }) => {
        'worklet';
        from.value = shown.value;
        last.value = 0;
        moved.value = false;
        onHead.value = e.y <= headTall.value;
        touched.value = true;
        tell();
      },
      onUpdate: (e: { translationY: number }) => {
        'worklet';
        const dy = e.translationY - last.value;
        last.value = e.translationY;
        // Fully open with more below: the finger scrolls what's in it, until it's back at its start and pulled down.
        if (
          !onHead.value &&
          overflows.value &&
          atTop.value &&
          (scrolled.value > 0 || (dy < 0 && shown.value >= tallest - 0.5))
        )
          return;
        // Past the top stop it gives a little, then holds.
        const want = shown.value - dy * (shown.value > tallest ? 0.15 : 1);
        shown.value = Math.max(0, want);
        // The finger has it now: a slide still running stops here.
        if (!moved.value) {
          slide.value += 1;
          sliding.value = false;
          if (!dragAll) scheduleOnRN(setDragging, true);
        }
        moved.value = true;
      },
      onDeactivate: (e: { velocityY: number }) => {
        'worklet';
        if (!moved.value) return;
        // Where a flick at this speed would carry it; the nearest stop to that is where it settles.
        const landing = shown.value - e.velocityY * 0.18;
        let best = 0;
        for (let i = 1; i < stops.length; i++) {
          if (Math.abs(stops[i] - landing) < Math.abs(stops[best] - landing)) best = i;
        }
        slideTo(stops[best], -e.velocityY);
        scheduleOnRN(settleNow, best);
      },
      onFinalize: () => {
        'worklet';
        touched.value = false;
        tell();
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stopsKey, tallest, dragAll],
  );
  const pan = usePanGesture(panConfig);

  // The sheet is a screen tall whatever its stops, its top resting on the tool bar, and only slides:
  // sizing it from the stops let a new, taller card show fully open for a frame before the slide caught up.
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: -shown.value }] }));

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[s.sheet, { height: screen, bottom: bottom - screen }, side ?? s.across, style]}
    >
      {dragAll ? (
        <GestureDetector gesture={pan}>
          <View style={s.all}>
            <View
              onLayout={(e) => {
                setHeaderHeight(e.nativeEvent.layout.height);
                onHeight?.(e.nativeEvent.layout.height + bodyHeight);
              }}
            >
              <View style={s.grip}>
                <View style={s.bar} />
              </View>
              {header}
            </View>
            <ScrollView
              ref={scroller}
              style={{ maxHeight: room }}
              simultaneousWith={pan}
              scrollEnabled={at === stops.length - 1 && bodyHeight > room + 1}
              overScrollMode="never"
              showsVerticalScrollIndicator={false}
              scrollEventThrottle={16}
              onScroll={(e) => void (scrolled.value = e.nativeEvent.contentOffset.y)}
            >
              <View
                onLayout={(e) => {
                  setBodyHeight(e.nativeEvent.layout.height);
                  onHeight?.(headerHeight + e.nativeEvent.layout.height);
                }}
              >
                {children}
              </View>
            </ScrollView>
          </View>
        </GestureDetector>
      ) : (
        <>
          <GestureDetector gesture={pan}>
            <View onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}>
              <View style={s.grip}>
                <View style={s.bar} />
              </View>
              {header}
            </View>
          </GestureDetector>
          <View style={{ maxHeight: room }}>{children}</View>
        </>
      )}
    </Animated.View>
  );
});

const s = StyleSheet.create({
  sheet: {
    position: 'absolute',
    backgroundColor: C.card,
    borderTopLeftRadius: R.sheet,
    borderTopRightRadius: R.sheet,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: C.line,
    elevation: 12,
  },
  across: { left: 0, right: 0 },
  all: { flex: 1 },
  grip: { height: 22, alignItems: 'center', justifyContent: 'center' },
  bar: { width: 36, height: 4, borderRadius: 2, backgroundColor: C.line2 },
});
