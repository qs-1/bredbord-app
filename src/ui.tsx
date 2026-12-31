// The pieces the screens share: the circuit card, the filter row, sheets, the long-press menu, rows
// and buttons. Looks follow mobile/mockups/screens.html.
import { memo, useEffect, useRef, useState, type ComponentRef, type ReactNode, type Ref } from 'react';
import {
  Animated,
  Easing,
  Image,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type ImageStyle,
  type ScrollView,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Press } from './Press';
import { floorKey, setFloor } from './floor';
import { setGlance } from './glance';
import { LegacyScrollView } from 'react-native-gesture-handler';
import { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Overlay } from './overlay';
import { PartPicture } from './PartPicture';
import { Icon, type IconName } from './Px';
import { C, F, FIXED, R } from './theme';

export const EASE = Easing.bezier(0.22, 1, 0.36, 1);

/** How something that arrives after the page is up comes in: a short fade, as the share sheet's copy does. */
export const ARRIVE = FadeIn.duration(150);

/**
 * A picture that shows at once when it's ready at once (in memory or cached), and fades in when it
 * arrives later, so it doesn't pop in.
 */
export function FadeImage({ uri, style }: { uri: string; style: StyleProp<ImageStyle> }) {
  const asked = useRef(Date.now());
  const opacity = useRef(new Animated.Value(0)).current;
  return (
    <Animated.Image
      source={{ uri }}
      style={[style, { opacity }]}
      fadeDuration={0}
      // Read at the size it's shown: a list of whole ones takes a lot of the phone's memory.
      resizeMethod="resize"
      onLoad={() => {
        if (Date.now() - asked.current < 80) opacity.setValue(1);
        else Animated.timing(opacity, { toValue: 1, duration: 150, easing: EASE, useNativeDriver: true }).start();
      }}
    />
  );
}

// ---------- The card ----------

export interface CardProps {
  picture: string | null;
  chips: string[];
  title: string;
  remix?: boolean;
  /** In Community: marked with a blue globe, so it stands out among the user's own. */
  shared?: boolean;
  description?: string;
  /** The line under it: who made it, or when it changed. */
  foot?: ReactNode;
  width?: number;
  onPress: () => void;
  /** With where the card sits on screen, so the menu can lift it. */
  onLongPress?: (at: { x: number; y: number; width: number; height: number }) => void;
}

export const Card = memo(function Card(p: CardProps) {
  // Measured from a box that never shrinks: the card is pressed in when the long press fires, and a
  // lifted copy sized from that would settle back smaller than the card, its edge showing round it.
  const box = useRef<ComponentRef<typeof View>>(null);
  return (
    <View ref={box} style={p.width ? { width: p.width } : { flex: 1 }}>
      <Pressable
        onPress={() => {
          setGlance({ title: p.title, picture: p.picture });
          p.onPress();
        }}
        onLongPress={
          p.onLongPress &&
          (() => box.current?.measureInWindow((x, y, width, height) => p.onLongPress?.({ x, y, width, height })))
        }
        delayLongPress={350}
        style={({ pressed }) => [s.card, { flexGrow: 1 }, pressed && { transform: [{ scale: 0.98 }] }]}
      >
        <CardBody {...p} />
      </Pressable>
    </View>
  );
});

/** What's in a card, also drawn lifted over the long-press menu. */
export function CardBody(p: CardProps) {
  return (
    <>
      {/* Fades in only when it arrives late: the long-press menu draws a copy of the card over it, whose
          picture is ready at once, and a copy that faded in would flicker. */}
      <View style={s.pic}>{p.picture ? <FadeImage uri={p.picture} style={s.picImage} /> : null}
      </View>
      <View style={s.meta}>
        <Text style={s.chips} numberOfLines={1}>
          {p.chips.length ? p.chips.join('  ') : ' '}
        </Text>
        <View style={s.titleRow}>
          {p.shared && (
            <View style={s.mark} accessibilityLabel="Public">
              <Icon name="globe" color={C.railBlue} size={1.5} />
            </View>
          )}
          {p.remix && (
            <View style={s.mark} accessibilityLabel="Remix">
              <Icon name="remix" color={C.ink3} size={1.5} />
            </View>
          )}
          <Text style={s.title} numberOfLines={1}>
            {p.title}
          </Text>
        </View>
        {!!p.description && (
          <Text style={s.desc} numberOfLines={2}>
            {p.description}
          </Text>
        )}
        {typeof p.foot === 'string' ? (
          <Text style={s.desc} numberOfLines={2}>
            {p.foot}
          </Text>
        ) : (
          p.foot
        )}
      </View>
    </>
  );
}

/** How many cards fit across: at least about 160 wide each, so landscape gets more, not bigger. */
export function useColumns(padding = 16, gap = 12): { columns: number; cardWidth: number } {
  const { width } = useWindowDimensions();
  const inner = width - padding * 2;
  const columns = Math.max(2, Math.floor((inner + gap) / (160 + gap)));
  return { columns, cardWidth: (inner - gap * (columns - 1)) / columns };
}

// ---------- People ----------

/** A person's picture: a part, given at random when they join (an LED, a chip and so on). */
export function Person({ part, size }: { part: string; size: number }) {
  return (
    <View style={[s.person, { width: size, height: size, borderRadius: size / 2 }]}>
      <PartPicture id={part} width={size * 0.9} />
    </View>
  );
}

// ---------- The filter row ----------

/**
 * Filter stays put at the left; the quick choices scroll beside it. `scrollRef` lets the home pages'
 * swiping wait for it, so a swipe on the choices scrolls them instead of changing page.
 */
export function FilterRow({
  choices,
  on,
  onPick,
  count,
  onFilter,
  scrollRef,
}: {
  choices: string[];
  on: number;
  onPick: (i: number) => void;
  count: number;
  onFilter: () => void;
  scrollRef?: Ref<ComponentRef<typeof ScrollView>>;
}) {
  return (
    <View style={s.filters}>
      <Press style={[s.chip, s.filterBtn]} onPress={onFilter} android_ripple={{ color: C.press }}>
        <Icon name="sliders" color={C.ink} />
        <Text style={[s.chipText, { color: C.ink, fontFamily: F.medium }]}>Filter</Text>
        {count > 0 && (
          <View style={s.badge}>
            <Text style={s.badgeText}>{count}</Text>
          </View>
        )}
      </Press>
      <LegacyScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        // Android's stretch at the ends got stuck when the pages behind took the swipe.
        overScrollMode="never"
        contentContainerStyle={s.chipsScroll}
      >
        {choices.map((c, i) => (
          <Chip key={c} label={c} on={i === on} onPress={() => onPick(i)} />
        ))}
      </LegacyScrollView>
    </View>
  );
}

export function Chip({
  label,
  on,
  onPress,
  right,
}: {
  label: string;
  on?: boolean;
  onPress?: () => void;
  right?: ReactNode;
}) {
  return (
    <Pressable style={[s.chip, on && s.chipOn]} onPress={onPress} disabled={!onPress}>
      <Text style={[s.chipText, on && { color: '#fff' }]}>{label}</Text>
      {right}
    </Pressable>
  );
}

// ---------- Sheets ----------

/** How the sheets move: in gently, out a little quicker. */
const IN = { duration: 190, easing: EASE, useNativeDriver: true };
const OUT = { duration: 130, easing: Easing.bezier(0.3, 0, 0.8, 0.15), useNativeDriver: true };

/** A sheet that slides up over a dimmed screen, and above the keyboard when there is one. */
export function BottomSheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const [shown, setShown] = useState(open);
  useEffect(() => {
    if (open) setShown(true);
  }, [open]);
  if (!shown && !open) return null;
  return (
    <Overlay onBack={onClose}>
      <Sheet open={open} onClose={onClose} onGone={() => setShown(false)}>
        {children}
      </Sheet>
    </Overlay>
  );
}

function Sheet({
  open,
  onClose,
  onGone,
  children,
}: {
  open: boolean;
  onClose: () => void;
  onGone: () => void;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const { height: screen } = useWindowDimensions();
  const a = useRef(new Animated.Value(0)).current;
  const [keyboard, setKeyboard] = useState(() => (Keyboard.isVisible() ? (Keyboard.metrics()?.height ?? 0) : 0));
  const lift = useRef(new Animated.Value(keyboard)).current;
  const [height, setHeight] = useState(0);
  const measured = height > 0;
  // Notes shown while it's open sit above it.
  const [key] = useState(floorKey);
  useEffect(() => {
    setFloor(key, open && measured ? height + keyboard : null);
  }, [key, open, measured, height, keyboard]);
  useEffect(() => () => setFloor(key, null), [key]);

  useEffect(() => {
    if (open) {
      if (measured) Animated.timing(a, { toValue: 1, ...IN }).start();
    } else if (!measured) onGone();
    else Animated.timing(a, { toValue: 0, ...OUT }).start(({ finished }) => finished && onGone());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, measured]);

  // Android tells the app the keyboard's height once it's up; the sheet rises to sit on it.
  useEffect(() => {
    const to = (h: number): void => {
      setKeyboard(h);
      Animated.timing(lift, { toValue: h, duration: 140, easing: EASE, useNativeDriver: true }).start();
    };
    const up = Keyboard.addListener('keyboardDidShow', (e) => to(e.endCoordinates.height));
    const down = Keyboard.addListener('keyboardDidHide', () => to(0));
    return () => {
      up.remove();
      down.remove();
    };
  }, [lift]);

  const away = (height || screen) + 24;
  return (
    <View style={s.fill} pointerEvents={open ? 'auto' : 'none'}>
      <Animated.View style={[s.fill, s.dim, { opacity: a }]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>
      <Animated.View
        onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
        style={[
          s.sheet,
          { paddingBottom: insets.bottom + 16, maxHeight: screen - keyboard - insets.top - 24 },
          {
            transform: [
              { translateY: Animated.subtract(a.interpolate({ inputRange: [0, 1], outputRange: [away, 0] }), lift) },
            ],
          },
        ]}
      >
        <View style={s.grab} />
        {children}
      </Animated.View>
    </View>
  );
}

/** Left action, title, right action, as on Apple's own sheets. */
export function SheetHead({
  left,
  onLeft,
  title,
  right,
  onRight,
}: {
  left: string;
  onLeft: () => void;
  title: string;
  right: string;
  onRight: () => void;
}) {
  return (
    <View style={s.sheetHead}>
      {/* The title sits in the middle of the sheet, whatever the words either side of it. */}
      <Text style={s.sheetTitle} numberOfLines={1}>
        {title}
      </Text>
      {left ? (
        <Pressable onPress={onLeft} hitSlop={12}>
          <Text style={s.sheetLeft}>{left}</Text>
        </Pressable>
      ) : (
        <View />
      )}
      <Pressable onPress={onRight} hitSlop={12}>
        <Text style={s.sheetRight}>{right}</Text>
      </Pressable>
    </View>
  );
}

// ---------- The long-press menu ----------

export interface MenuItem {
  label: string;
  icon: IconName;
  bad?: boolean;
  onPress: () => void;
}

type At = { x: number; y: number; width: number; height: number };

/** The screen dims, the card lifts a little where it sat, and a short menu shows beside it. */
export function LiftMenu({
  at,
  card,
  items,
  onClose,
}: {
  at: At | null;
  card: CardProps | null;
  items: MenuItem[];
  onClose: () => void;
}) {
  // What it showed, kept while it fades away after closing.
  const [last, setLast] = useState<{ at: At; card: CardProps; items: MenuItem[] } | null>(null);
  const open = !!at && !!card;
  useEffect(() => {
    if (at && card) setLast({ at, card, items });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, card]);
  const shown = at && card ? { at, card, items } : last;
  if (!shown) return null;
  return (
    <Overlay onBack={onClose}>
      <Lift {...shown} open={open} onClose={onClose} onGone={() => setLast(null)} />
    </Overlay>
  );
}

function Lift({
  at,
  card,
  items,
  open,
  onClose,
  onGone,
}: {
  at: At;
  card: CardProps;
  items: MenuItem[];
  open: boolean;
  onClose: () => void;
  onGone: () => void;
}) {
  const { height, width } = useWindowDimensions();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (open) Animated.timing(a, { toValue: 1, duration: 160, easing: EASE, useNativeDriver: true }).start();
    else
      Animated.timing(a, { toValue: 0, duration: 110, easing: EASE, useNativeDriver: true }).start(
        ({ finished }) => finished && onGone(),
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const scale = a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] });
  const menuHeight = items.length * 48;
  const below = at.y + at.height + 12 + menuHeight < height - 24;
  const menuTop = below ? at.y + at.height + 12 : Math.max(24, at.y - menuHeight - 12);
  const menuLeft = Math.min(Math.max(16, at.x + at.width - 220), width - 236);
  return (
    <View style={s.fill} pointerEvents={open ? 'auto' : 'none'}>
      <Animated.View style={[s.fill, s.dim, { opacity: a }]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>
      {/* The shadow is its own layer, fading with the dim, so none lingers round the card as it settles back. */}
      <Animated.View
        pointerEvents="none"
        style={[
          s.lifted,
          { position: 'absolute', left: at.x, top: at.y, width: at.width, height: at.height },
          { opacity: a, transform: [{ scale }] },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          s.card,
          { position: 'absolute', left: at.x, top: at.y, width: at.width, minHeight: at.height },
          // From the card's own size, so the copy lies exactly over it at the start and the end.
          { transform: [{ scale }] },
        ]}
      >
        <CardBody {...card} />
      </Animated.View>
      <Animated.View
        style={[
          s.menu,
          {
            top: menuTop,
            left: menuLeft,
            opacity: a,
            transform: [
              { translateY: a.interpolate({ inputRange: [0, 1], outputRange: [below ? -10 : 10, 0] }) },
              { scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) },
            ],
          },
        ]}
      >
        {items.map((it, i) => (
          <Press
            key={it.label}
            style={[s.menuRow, i > 0 && s.rowLine]}
            android_ripple={{ color: C.press }}
            onPress={() => {
              onClose();
              it.onPress();
            }}
          >
            <Text style={[s.menuText, it.bad && { color: C.bad }]}>{it.label}</Text>
            <Icon name={it.icon} color={it.bad ? C.bad : C.ink2} />
          </Press>
        ))}
      </Animated.View>
    </View>
  );
}

// ---------- Rows and buttons ----------

export function Group({
  label,
  children,
  style,
}: {
  label?: string;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ marginHorizontal: 16, marginBottom: 20 }, style]}>
      {!!label && <Text style={s.groupLabel}>{label}</Text>}
      <View style={s.rows}>{children}</View>
    </View>
  );
}

export function Row({
  label,
  sub,
  first,
  left,
  right,
  value,
  chevron,
  bad,
  onPress,
}: {
  label: string;
  sub?: string;
  first?: boolean;
  left?: ReactNode;
  right?: ReactNode;
  value?: string;
  chevron?: boolean;
  bad?: boolean;
  onPress?: () => void;
}) {
  return (
    <Press
      style={[s.row, !first && s.rowLine, bad && { justifyContent: 'center' }]}
      onPress={onPress}
      disabled={!onPress}
      android_ripple={{ color: C.press }}
    >
      {left}
      <View style={bad ? undefined : { flex: 1 }}>
        <Text style={[s.rowText, bad && { color: C.bad }]}>{label}</Text>
        {!!sub && <Text style={s.rowSub}>{sub}</Text>}
      </View>
      {!!value && <Text style={s.rowValue}>{value}</Text>}
      {right}
      {chevron && <Icon name="chevr" color={C.ink3} />}
    </Press>
  );
}

/** A tick box (no switches: docs/DESIGN.md section 11). */
export function Tick({ on }: { on: boolean }) {
  return <View style={[s.tick, on && s.tickOn]}>{on && <Icon name="check" color="#fff" size={1.6} />}</View>;
}

export function Button({
  label,
  icon,
  main,
  a11y,
  onPress,
  style,
}: {
  label?: string;
  icon?: IconName;
  main?: boolean;
  a11y?: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Press
      style={[s.btn, main && s.btnMain, !label && { width: 48, ...FIXED }, style]}
      onPress={onPress}
      android_ripple={{ color: main ? '#3a3733' : C.press }}
      accessibilityLabel={a11y ?? label}
    >
      {icon && <Icon name={icon} color={main ? '#fff' : C.ink} />}
      {!!label && <Text style={[s.btnText, main && { color: '#fff' }]}>{label}</Text>}
    </Press>
  );
}

export function IconButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable
      style={s.iconBtn}
      onPress={onPress}
      accessibilityLabel={label}
      android_ripple={{ color: C.press, borderless: true, radius: 22 }}
    >
      <Icon name={icon} color={C.ink2} />
    </Pressable>
  );
}

export const s = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
    padding: 6,
  },
  lifted: { borderRadius: 12, boxShadow: '0 10px 28px rgba(31,29,26,0.28)' },
  pic: { aspectRatio: 4 / 3, borderRadius: 8, overflow: 'hidden', backgroundColor: C.desk },
  picImage: { width: '100%', height: '100%' },
  meta: { paddingHorizontal: 4, paddingTop: 8, paddingBottom: 4, gap: 2 },
  chips: { fontFamily: F.mono, fontSize: 12, color: C.ink3 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  mark: { marginRight: 5 },
  title: { flex: 1, fontFamily: F.medium, fontSize: 15, color: C.ink },
  desc: { fontFamily: F.regular, fontSize: 13, lineHeight: 18, color: C.ink2 },
  person: { backgroundColor: C.raised, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  filters: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    paddingTop: 14,
    paddingBottom: 12,
  },
  filterBtn: { marginLeft: 16 },
  chipsScroll: { gap: 8, paddingLeft: 8, paddingRight: 16 },
  chip: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    overflow: 'hidden',
  },
  chipOn: { backgroundColor: C.ink, borderColor: C.ink },
  chipText: { fontFamily: F.regular, fontSize: 14, color: C.ink2 },
  badge: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    backgroundColor: C.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontFamily: F.medium, fontSize: 12, color: '#fff' },
  fill: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 },
  dim: { backgroundColor: 'rgba(31,29,26,0.38)' },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '88%',
    backgroundColor: C.bar,
    borderTopLeftRadius: R.sheet,
    borderTopRightRadius: R.sheet,
    elevation: 24,
  },
  grab: { width: 36, height: 4, borderRadius: 2, backgroundColor: C.line2, alignSelf: 'center', marginTop: 8 },
  sheetHead: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  sheetTitle: {
    position: 'absolute',
    left: 88,
    right: 88,
    fontFamily: F.medium,
    fontSize: 17,
    color: C.ink,
    textAlign: 'center',
  },
  sheetLeft: { fontFamily: F.regular, fontSize: 15, color: C.ink2 },
  sheetRight: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  plain: { height: 48, alignItems: 'center', justifyContent: 'center' },
  plainText: { fontFamily: F.regular, fontSize: 15, color: C.ink2 },
  menu: {
    position: 'absolute',
    width: 220,
    backgroundColor: C.card,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 12,
  },
  menuRow: {
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuText: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  groupLabel: { fontFamily: F.medium, fontSize: 13, color: C.ink3, marginBottom: 8, marginLeft: 4 },
  rows: { backgroundColor: C.card, borderRadius: 12, borderWidth: 1, borderColor: C.line, overflow: 'hidden' },
  row: {
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowLine: { borderTopWidth: 1, borderTopColor: C.line },
  rowText: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  rowSub: { fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  rowValue: { fontFamily: F.regular, fontSize: 15, color: C.ink3 },
  tick: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: C.line2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tickOn: { backgroundColor: C.ink, borderColor: C.ink },
  btn: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    overflow: 'hidden',
  },
  btnMain: { ...FIXED, paddingHorizontal: 20, backgroundColor: C.ink, borderColor: C.ink },
  btnText: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  iconBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
