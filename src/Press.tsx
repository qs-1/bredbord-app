// Pressable, with its press ripple kept inside rounded corners. Android draws a view's ripple over its
// whole rectangle, and overflow: hidden only clips what's inside a view, not the view itself; so a
// rounded one is put in a box that clips it, the box taking the place it sits in.
import { Pressable, StyleSheet, View, type PressableProps, type ViewStyle } from 'react-native';

/** What places a view among others, or draws round it: kept on the clipping box. */
const OUTSIDE = new Set<string>([
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginHorizontal',
  'marginVertical',
  'marginStart',
  'marginEnd',
  'flex',
  'flexGrow',
  'flexShrink',
  'flexBasis',
  'alignSelf',
  'position',
  'top',
  'bottom',
  'left',
  'right',
  'start',
  'end',
  'zIndex',
  'width',
  'minWidth',
  'maxWidth',
  'height',
  'minHeight',
  'maxHeight',
  'aspectRatio',
  'transform',
  'opacity',
  'elevation',
  'boxShadow',
]);

const CORNERS = [
  'borderRadius',
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomLeftRadius',
  'borderBottomRightRadius',
] as const;

type Style = Record<string, unknown>;

function split(style: PressableProps['style'], pressed: boolean): { outside: Style; inside: Style } {
  const flat = (StyleSheet.flatten(typeof style === 'function' ? style({ pressed }) : style) ?? {}) as Style;
  const outside: Style = {};
  const inside: Style = { flexGrow: 1 };
  for (const [k, v] of Object.entries(flat)) (OUTSIDE.has(k) ? outside : inside)[k] = v;
  for (const k of CORNERS) if (flat[k] !== undefined) outside[k] = flat[k];
  return { outside, inside };
}

export function Press({ style, ...rest }: PressableProps) {
  const ripple = rest.android_ripple;
  const flat = (StyleSheet.flatten(typeof style === 'function' ? style({ pressed: false }) : style) ?? {}) as Style;
  if (!ripple || ripple.borderless || !CORNERS.some((k) => flat[k])) return <Pressable style={style} {...rest} />;
  const { outside } = split(style, false);
  return (
    <View style={[outside as ViewStyle, s.clip]}>
      <Pressable {...rest} style={({ pressed }) => split(style, pressed).inside as ViewStyle} />
    </View>
  );
}

const s = StyleSheet.create({ clip: { overflow: 'hidden' } });
