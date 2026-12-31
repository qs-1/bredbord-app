// The workbench: the desk (the 3D view and simulator, in a web view) filling the screen, with the
// app's own bar, tools and sheets round it. The desk and the app talk in messages (src/embed.ts in
// the main project).
import { Children, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ask, note } from '../dialog';
import {
  Animated,
  FlatList,
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { BackHandler } from '../back';
import { Press } from '../Press';
import Reanimated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { LegacyScrollView } from 'react-native-gesture-handler';
import { TILE_IMAGES } from '../generated/images';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DeskPage, type DeskPageHandle } from '../DeskPage';
import {
  CODE_HEIGHT,
  CodeButton,
  CPU_HEIGHT,
  CpuSection,
  MemorySection,
  memoryHeight,
  type DeskCpu,
  type DeskMemory,
} from '../ChipCard';
import { CodeScreen, type CodeScreenHandle } from '../CodeScreen';
import { ProbesPanel, ProbesPill, type Lane } from '../Probes';
import { ProblemsPanel, ProblemsPill, type Problem } from '../Problems';
import { handCopied, keepCopied } from '../copied';
import {
  cardGoes,
  cardStops as stopsFor,
  isSideways,
  RAIL_BUTTON,
  roomUnderRail,
  CARD_ASIDE,
  isAside,
} from '../desk-layout';
import { DeskListSheet, type DeskLine } from '../DeskList';
import { Stepper, type StepperSpec } from '../Stepper';
import { Slider } from '../Slider';
import { GameScreen, type PadKey } from '../GamePad';
import * as Haptics from 'expo-haptics';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Screens } from '../../App';
import {
  createCircuit,
  duplicateCircuit,
  freeName,
  getCircuit,
  PICTURE_WIDTH,
  savePicture,
  updateCircuit,
  type CircuitInfo,
} from '../circuits';
import { DeskKeep, type Workspace } from '../desk-keep';
import { useFieldLift } from '../keyboard';
import { DeskMenu, GesturesSheet, type DeskAction } from '../DeskMenu';
import { openFile, saveToFile } from '../files';
import { SchematicModal } from '../SchematicModal';
import { remixAndOpen, remixExample, type OpenDesk } from '../menus';
import { PlayAbout } from '../PlayAbout';
import { putToPlay, UNTOLD, type Played } from '../play';
import type { RemoteCircuit } from '../supabase';
import { syncOnline } from '../sync';
import { EXAMPLES } from '../examples';
import { CATALOGUE, SECTIONS, type Tile } from '../generated/catalogue';
import { Icon, type IconName } from '../Px';
import { getSettings, setSetting, useSettings } from '../settings';
import { Sheet, type SheetHandle } from '../Sheet';
import { C, F, R, WIRE, type WireColor } from '../theme';
import { ShareSheet } from '../ShareSheet';
import { TypedValue, type TypedSpec } from '../TypedValue';
import { VoltKey, type Volts } from '../VoltKey';
import { BottomSheet, Chip, EASE, SheetHead, Tick } from '../ui';

/** A setting of the selected part, to choose from (the desk's `options`, src/embed-options.ts in the main project). */
interface DeskOption {
  id: string;
  label: string;
  /**
   * 'choice' (one of), 'swatch' (one of, as colours), 'toggles' (each on or off: `current` is a bit mask),
   * 'number' (stepped or typed, in `number`), 'buttons' (each choice does something when tapped), 'said' (what it is,
   * not to be set: its one choice).
   */
  look?: 'choice' | 'swatch' | 'toggles' | 'number' | 'buttons' | 'said';
  number?: StepperSpec;
  choices: { value: string; label: string; color?: string }[];
  current: string;
  /** Any other value can be typed; it's sent as typed, under the id 'typed'. */
  other?: TypedSpec;
}

/** The selected part's pins, pin 1 first: 'dip' drawn as a chip from above, 'list' one under another. */
interface DeskPins {
  names: string[];
  layout: 'dip' | 'list';
}

interface DeskState {
  /** `rotate`: Rotate would do something to it (absent from desks built before it was sent). */
  selection: { title: string; count: number; ref?: string; sub?: string; rotate?: boolean } | null;
  task: string;
  wire: boolean;
  color: WireColor;
  on: boolean;
  canUndo: boolean;
  canRedo: boolean;
  top: boolean;
  /** Paused while on; how fast circuit time is asked to run (1 is real time); and whether it can't keep up. */
  paused?: boolean;
  scale?: number;
  behind?: boolean;
  /** A live line about the one selected part, and a selected pot's knob (0–1000, else null). */
  reading?: string;
  knob?: number | null;
  /** Set when the selected part is a Pico drawing on a screen, or that screen: its program's name and keys. */
  play?: { name: string; keys: PadKey[] } | null;
  /** Set when the selected part is a board with WiFi: how it's doing on it. And whether its web page is open. */
  wifi?: { text: string } | null;
  page?: boolean;
  /** How many probes are on the desk. */
  probes?: number;
  /** How many notes are on the board, whether they're showing, and whether Note waits for a hole to be tapped. */
  notes?: number;
  notesShown?: boolean;
  note?: boolean;
  /** The one selected memory chip's bytes, a 6502's registers, and what a part that can be programmed runs. */
  memory?: DeskMemory | null;
  cpu?: DeskCpu | null;
  code?: string | null;
  /** What `code` opens is a terminal, with no code to it. */
  terminal?: boolean;
  /** Settings of the one selected part; absent from desks built before they were sent. */
  options?: DeskOption[];
  /** The one selected part's pins, for its diagram. */
  pins?: DeskPins | null;
  /** What the one selected part is for and its datasheet; absent from desks built before it was sent. */
  about?: { text: string; datasheet?: string } | null;
  /** What's wrong with the one selected thing while the power's on; everything wrong; Select several on. */
  warning?: string;
  problems?: Problem[];
  /** The key to the wires' colours, while the electricity shows. */
  volts?: Volts | null;
  selecting?: boolean;
  /** There's something to paste; absent from older desks. */
  canPaste?: boolean;
}

/** The clock's text as it comes from the desk, for `ClockText` to show. */
class ClockFeed {
  text = '0.000 s';
  private readonly listeners = new Set<(text: string) => void>();
  set(text: string): void {
    this.text = text;
    this.listeners.forEach((fn) => fn(text));
  }
  listen(fn: (text: string) => void): () => void {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }
}

function ClockText({ feed, style }: { feed: ClockFeed; style: StyleProp<TextStyle> }) {
  const [text, setText] = useState(feed.text);
  useEffect(() => feed.listen(setText), [feed]);
  return (
    <Text style={style} numberOfLines={1}>
      {text}
    </Text>
  );
}

const IDLE: DeskState = {
  selection: null,
  task: '',
  wire: false,
  color: 'red',
  on: false,
  canUndo: false,
  canRedo: false,
  top: false,
};

/** The parts sheet's rows: a section's name, then its tiles a row at a time. */
type PartRow = { head: string } | { tiles: Tile[] };
function partRows(columns: number): PartRow[] {
  const rows: PartRow[] = [];
  for (const section of SECTIONS) {
    const tiles = CATALOGUE.filter((t) => t.section === section);
    if (!tiles.length) continue;
    rows.push({ head: section });
    for (let i = 0; i < tiles.length; i += columns) rows.push({ tiles: tiles.slice(i, i + columns) });
  }
  return rows;
}

const TOOLS_HEIGHT = 60;
/** How much of the parts sheet shows part open. */
const PART_OPEN = 320;

/** The selection sheet: its grip and title row, and each option's row (a label over its choices). */
const CARD_HEAD = 58;
const CARD_SUB = 20;
const OPTION_ROW = 48;
const PINS_ROW = 44;
const PIN_ROW = 28;
const WARN_ROW = 38;

/**
 * How what floats over the desk comes and goes: it rises into place, and goes by fading where it is,
 * so when one hands over to another (the card to the colours, say) only the new one moves.
 */
const RISE = FadeInDown.duration(140);
const SINK = FadeOut.duration(90);

/**
 * `value` as soon as it's something, but nothing only once it has stayed nothing a moment: the desk's state
 * can blink empty as one thing hands over to the next (one selection to another, one wire to the next),
 * and what's shown for it shouldn't drop and rise again.
 */
function useHeld<T>(value: T, ms = 180): T {
  const [held, setHeld] = useState(value);
  useEffect(() => {
    if (value) return setHeld(value);
    const t = setTimeout(() => setHeld(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return value || held;
}

/** A tool on the bar; one that's on is drawn dark, so it reads at a glance. */
function Tool({
  icon,
  label,
  on,
  disabled,
  onPress,
}: {
  icon: IconName;
  label: string;
  on?: boolean;
  disabled?: boolean;
  onPress: () => void;
}) {
  const color = on ? C.ink : disabled ? C.line2 : C.ink2;
  return (
    <Pressable style={s.tool} onPress={onPress} disabled={disabled}>
      <View style={s.toolInner}>
        <View style={[s.toolTint, on && s.toolOn]} />
        <Icon name={icon} color={color} />
        <Text style={[s.toolText, { color }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

/**
 * A pin's name, with its bar (written Q\u03040 with a combining macron) drawn as a line over the whole
 * name it covers, as datasheets do, rather than left to the font, which puts it over the wrong letter.
 */
function PinName({ name }: { name: string }) {
  const m = /([A-Za-z])\u0304([A-Za-z0-9]*)/.exec(name);
  if (!m) {
    return (
      <Text style={s.pinName} numberOfLines={1}>
        {name}
      </Text>
    );
  }
  const before = name.slice(0, m.index);
  const after = name.slice(m.index + m[0].length);
  return (
    <View style={s.pinNameRow}>
      {!!before && <Text style={s.pinName}>{before}</Text>}
      <View style={s.pinBar}>
        <Text style={s.pinName}>{m[1] + m[2]}</Text>
      </View>
      {!!after && <Text style={s.pinName}>{after}</Text>}
    </View>
  );
}

/** A part's pins: a chip drawn from above (pin 1 top left, the notch at the top), or a list. A tap lights that pin's hole. */
function PinDiagram({ pins, lit, onPin }: { pins: DeskPins; lit: number | null; onPin: (i: number) => void }) {
  const pin = (i: number, side: 'l' | 'r' | 'list') => {
    const num = <Text style={[s.pinNum, lit === i && { color: C.ink }]}>{i + 1}</Text>;
    return (
      <Pressable
        key={i}
        onPress={() => onPin(i)}
        style={[s.pin, side === 'l' && { justifyContent: 'flex-end' }, lit === i && s.pinLit]}
      >
        {side !== 'l' && num}
        <PinName name={pins.names[i]} />
        {side === 'l' && num}
      </Pressable>
    );
  };
  if (pins.layout === 'list') return <View style={s.pinList}>{pins.names.map((_, i) => pin(i, 'list'))}</View>;
  const half = pins.names.length / 2;
  const left = Array.from({ length: half }, (_, k) => k);
  const right = Array.from({ length: half }, (_, k) => pins.names.length - 1 - k);
  return (
    <View style={s.dip}>
      <View style={s.dipSide}>{left.map((i) => pin(i, 'l'))}</View>
      <View style={s.dipBody}>
        <View style={s.dipNotch} />
      </View>
      <View style={s.dipSide}>{right.map((i) => pin(i, 'r'))}</View>
    </View>
  );
}

/** The speeds circuit time can run at, as the website's speed menu has them; short, beside the clock, which needs room. */
const SPEEDS = [
  { scale: 1, label: 'Real time', short: 'Real time' },
  { scale: 0.25, label: 'Quarter speed', short: '1/4 speed' },
  { scale: 0.1, label: 'Tenth speed', short: '1/10 speed' },
  { scale: 0.01, label: 'Hundredth speed', short: '1/100' },
  { scale: 0.001, label: 'Thousandth speed', short: '1/1000' },
] as const;
const STRIP_HEIGHT = 46;

export function Workbench({ navigation, route }: NativeStackScreenProps<Screens, 'Workbench'>) {
  const { id, name, example, keep, fresh, run } = route.params;
  /** It's somebody else's, or an example, to be tried: nothing done to it changes or keeps anything (play.ts). */
  const visiting = !!route.params.play;
  const ran = useRef(false);
  // Its name, which can be changed from here: tapping the title.
  const [title, setTitle] = useState(name);
  const titleNow = useRef(name);
  const [renaming, setRenaming] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const { width, height: screenHeight } = useWindowDimensions();
  const columns = Math.max(3, Math.floor((width - 16) / 116));
  const rows = useMemo(() => partRows(columns), [columns]);
  // What's played: the shared circuit, once it's here (an example has none), what the desk says there is to it, and
  // whether it's on the desk.
  const [shared, setShared] = useState<RemoteCircuit | null>(null);
  const [played, setPlayed] = useState(UNTOLD);
  const [there, setThere] = useState(false);
  const settings = useSettings();
  const lastBump = useRef(0);
  const insets = useSafeAreaInsets();
  const web = useRef<DeskPageHandle>(null);
  const parts = useRef<SheetHandle>(null);
  const card = useRef<SheetHandle>(null);
  const cardMoving = useRef(false);
  const heldState = useRef<DeskState | null>(null);
  // Either sheet moving keeps the desk from drawing (see the desk's hush), till both are at rest.
  const movingSheets = useRef({ card: false, parts: false });
  const hushFor = useCallback((sheet: 'card' | 'parts', moving: boolean) => {
    const was = movingSheets.current.card || movingSheets.current.parts;
    movingSheets.current[sheet] = moving;
    const now = movingSheets.current.card || movingSheets.current.parts;
    if (now !== was) web.current?.send({ type: 'hush', on: now });
  }, []);
  const partsMoved = useCallback((moving: boolean) => hushFor('parts', moving), [hushFor]);
  const cardMoved = useCallback(
    (moving: boolean) => {
      cardMoving.current = moving;
      hushFor('card', moving);
      if (!moving && heldState.current) {
        setState(heldState.current);
        heldState.current = null;
      }
    },
    [hushFor],
  );
  const [state, setState] = useState<DeskState>(IDLE);
  const [partsOpen, setPartsOpen] = useState(false);
  // The part picked from the parts sheet that's waiting to be put down, shown in the hint bar (a phone has no hover).
  const [placing, setPlacing] = useState<Tile | null>(null);
  const [colours, setColours] = useState(false);
  // Circuit time while it's on, and the speed list over the strip's speed button.
  // The circuit's clock, twenty times a second: kept out of this screen's state so only its own text redraws.
  const clock = useRef(new ClockFeed()).current;
  const [speeds, setSpeeds] = useState(false);
  // The Probes panel: open or not, the lanes the desk last sent, and how much time they cover.
  const [probesOpen, setProbesOpen] = useState(false);
  const [problemsOpen, setProblemsOpen] = useState(false);
  // The list of what's on the desk: open or not, and the lines the desk last sent.
  const [listOpen, setListOpen] = useState(false);
  const [deskLines, setDeskLines] = useState<DeskLine[] | null>(null);
  /**
   * The panels that float over the desk (colours, speeds, probes, problems) share the same spot, so one
   * opening shuts the others, and the parts list, the ⋯ menu and framing shut them all.
   */
  const shutPanels = (): void => {
    setColours(false);
    setSpeeds(false);
    setProbesOpen(false);
    setProblemsOpen(false);
  };
  const [lanes, setLanes] = useState<Lane[]>([]);
  const [span, setSpan] = useState(1);
  const [codeOpen, setCodeOpen] = useState(false);
  const codeScreen = useRef<CodeScreenHandle>(null);
  // Framing the circuit's picture: the person moves the desk's view, and the picture keeps the 4:3 frame drawn over it.
  const [framing, setFraming] = useState(false);
  const [framed, setFramed] = useState(false);
  const [schematicOpen, setSchematicOpen] = useState(false);
  const [deskSize, setDeskSize] = useState({ w: 0, h: 0 });
  /** Playing what the selected Pico draws, full screen (GameScreen). */
  const [playing, setPlaying] = useState(false);
  /** What's said for a moment at the top of the desk, and whether something won't go: only that has a warning sign. */
  const [deskNote, setDeskNote] = useState({ text: '', wrong: false });
  const deskNoteA = useRef(new Animated.Value(0)).current;
  const deskNoteTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const say = (text: string, ms = Math.min(4000, 1800 + text.length * 30), wrong = false): void => {
    setDeskNote({ text, wrong });
    clearTimeout(deskNoteTimer.current);
    Animated.timing(deskNoteA, { toValue: 1, duration: 140, easing: EASE, useNativeDriver: true }).start();
    deskNoteTimer.current = setTimeout(
      () => Animated.timing(deskNoteA, { toValue: 0, duration: 140, easing: EASE, useNativeDriver: true }).start(),
      ms,
    );
  };
  useEffect(() => () => clearTimeout(deskNoteTimer.current), []);
  const leaving = useRef(false);
  useEffect(() => {
    leaving.current = false;
    return () => void (leaving.current = true);
  }, []);
  // Keeps the desk's circuit as it changes (desk-keep.ts). An example that's only being looked at isn't
  // one of the user's circuits: it gets its place in the list (and an id) when it's first changed.
  const workspace = useRef<Workspace>(null as unknown as Workspace);
  const keeping = useRef<DeskKeep>(null);
  keeping.current ??= new DeskKeep(
    id ?? null,
    {
      send: (message) => workspace.current.send(message),
      make: (doc, from) => workspace.current.make(doc, from),
      say: (text) => workspace.current.say(text),
      tell: (title, message) => workspace.current.tell(title, message),
      cantOpen: (why) => workspace.current.cantOpen(why),
      cantSave: () => workspace.current.cantSave(),
    },
    visiting,
  );
  const saved = keeping.current;
  useEffect(() => () => saved.close(), [saved]);

  const send = useCallback((message: object): void => {
    web.current?.send(message);
  }, []);

  // Changed by hand since the picture was last taken.
  const edited = useRef(false);

  // The circuit's picture is taken from above, and only when there's something new to show: it
  // changed since the last one, it has none, or that one is from when they were small. A picture the person framed is
  // left alone. Resolves to whether the desk was asked.
  const refreshPicture = useCallback(async (): Promise<boolean> => {
    const to = await saved.id;
    // One the desk can't show all of keeps the picture it has.
    if (!to || saved.partial) return false;
    const info = await getCircuit(to);
    if (!info || info.pictureCustom) return false;
    if (!edited.current && info.picture && info.pictureWidth === PICTURE_WIDTH) return false;
    edited.current = false;
    send({ type: 'picture', view: 'top' });
    return true;
  }, [send, saved]);

  const pictureTaken = useRef<() => void>(() => undefined);
  const pictureLater = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(pictureLater.current), []);

  // The desk's word that it has sent every change, or a moment without one (a desk from before it was asked).
  const finished = useRef<() => void>(() => undefined);
  const finish = useCallback(
    (): Promise<void> =>
      new Promise((done) => {
        finished.current = done;
        setTimeout(done, 600);
        send({ type: 'finish' });
      }),
    [send],
  );

  /** Goes on once the desk's last changes are kept. With no room for them here, it asks first. */
  const onceKept = useCallback(
    async (go: () => void): Promise<void> => {
      // A change made just now may still be on its way here.
      if (edited.current) await finish();
      await saved.settled();
      if (!saved.unsaved) return go();
      leaving.current = false;
      ask('Leave without saving?', 'There’s no room for your last changes here. A file keeps them.', [
        { label: 'Stay', kind: 'cancel' },
        { label: 'Save to file', kind: 'main', onPress: () => void toFile.current() },
        { label: 'Leave', kind: 'bad', onPress: go },
      ]);
    },
    [finish, saved],
  );

  const leave = useCallback((): void => {
    if (leaving.current) return;
    leaving.current = true;
    if (visiting) return navigation.goBack();
    send({ type: 'deselect' });
    const go = async (): Promise<void> => {
      leaving.current = true;
      // The picture for the home screen is the last thing on the way out; leave anyway if the desk
      // doesn't answer. With nothing changed there's nothing to wait for.
      const taken = new Promise<void>((done) => (pictureTaken.current = done));
      const asked = await refreshPicture().catch(() => false);
      if (asked) await Promise.race([taken, new Promise((done) => setTimeout(done, 1500))]);
      navigation.goBack();
    };
    void onceKept(() => void go());
  }, [navigation, send, refreshPicture, onceKept, visiting]);

  // A new circuit is kept once something is put on it; an example becomes the user's own as a remix of it.
  // Kept as a remix, it's "Copy of …" unless it was renamed first, so it's plainly
  // the user's own and not the original.
  // One of their own that can't be saved over (`from`) gets a copy beside it, as Duplicate makes.
  const make = async (doc: unknown, from: CircuitInfo | null): Promise<CircuitInfo> => {
    const isRemix = example !== undefined;
    const info = from
      ? await createCircuit(await freeName(`${from.name} copy`), doc, {
          description: from.description,
          tags: from.tags,
          remixOf: from.remixOf,
        })
      : await createCircuit(
          await freeName(isRemix && titleNow.current === name ? `Copy of ${name}` : titleNow.current),
          doc,
          isRemix ? { remixOf: { name, by: 'Bredbord' } } : {},
        );
    titleNow.current = info.name;
    setTitle(info.name);
    return info;
  };

  const [shareId, setShareId] = useState<string | null>(null);
  // Sharing needs it kept first: something on the desk (or a name, for a new one).
  const share = async (): Promise<void> => {
    if (!saved.id) return say('Put something on the desk first, then share it');
    const to = await saved.id;
    // A current picture for its card in Community.
    void refreshPicture();
    setShareId(to);
  };

  // The ⋯ menu, and what it does with files. The circuit as the desk last sent it, for Save to file.
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const docNow = useRef<unknown>(null);
  const failed = (e: unknown): void =>
    say(e instanceof Error ? e.message : 'That didn’t work. Try again', undefined, true);
  const fileSave = async (): Promise<void> => {
    if (!docNow.current) return say(visiting ? 'Still loading' : 'Put something on the desk first');
    try {
      const file = await saveToFile(titleNow.current, docNow.current);
      if (file) say(`Saved ${file}`);
    } catch (e) {
      failed(e);
    }
  };
  const toFile = useRef(fileSave);
  toFile.current = fileSave;
  workspace.current = {
    send,
    make,
    say,
    tell: (title, message) => ask(title, message, [{ label: 'OK', kind: 'main' }]),
    cantOpen: (why) => {
      note(why);
      leaving.current = true;
      navigation.goBack();
    },
    cantSave: () =>
      ask('Couldn’t save your last changes', 'There’s no room for them here. A file keeps them.', [
        { label: 'Not now', kind: 'cancel' },
        { label: 'Save to file', kind: 'main', onPress: () => void toFile.current() },
      ]),
  };
  const isCircuit = (doc: unknown): boolean =>
    !!doc &&
    typeof doc === 'object' &&
    typeof (doc as { version?: unknown }).version === 'number' &&
    Array.isArray((doc as { boards?: unknown }).boards);
  /** Opens a file as a new circuit in My circuits; the one on the desk stays where it is, as on the website. */
  const fileOpen = async (): Promise<void> => {
    try {
      const got = await openFile();
      if (!got) return;
      if (!isCircuit(got.doc)) return say('That file isn’t a breadboard circuit');
      const base = (got.doc as { name?: unknown }).name;
      const open = async (): Promise<void> => {
        const info = await createCircuit(
          await freeName(typeof base === 'string' && base ? base : got.name.replace(/(\.breadboard)?\.json$/i, '')),
          got.doc,
        );
        leaving.current = true;
        navigation.replace('Workbench', { id: info.id, name: info.name });
      };
      // What's on the desk first: the file mustn't take the last of the room from it.
      await onceKept(() => void open().catch(failed));
    } catch (e) {
      failed(e);
    }
  };
  /** Puts a file's circuit on the desk beside this one. */
  const fileAdd = async (): Promise<void> => {
    try {
      const got = await openFile();
      if (!got) return;
      send({ type: 'add', doc: got.doc, name: got.name });
    } catch (e) {
      failed(e);
    }
  };
  const editDetails = async (): Promise<void> => {
    if (!saved.id) return say('Put something on the desk first');
    const to = await saved.id;
    void refreshPicture();
    navigation.navigate('Edit', { id: to });
  };
  const duplicate = async (): Promise<void> => {
    if (!saved.id) return say('Put something on the desk first');
    const copy = await duplicateCircuit(await saved.id).catch(failed);
    if (copy) say(`Copied as ${copy.name}, in My circuits`);
  };

  const rename = (): void => {
    const next = newTitle.trim().slice(0, 60);
    setRenaming(false);
    if (!next || next === titleNow.current) return;
    titleNow.current = next;
    setTitle(next);
    // A new one that's been named is kept, empty or not. An example being looked at takes the name
    // when it's kept.
    if (!saved.id && fresh) saved.named(createCircuit(next).then((info) => info.id));
    else void saved.id?.then((to) => updateCircuit(to, { name: next })).catch(failed);
  };

  const remixing = useRef(false);
  /** A copy of what's played, as its page makes one, opened to be edited in this one's place. */
  const remix = async (): Promise<void> => {
    if (remixing.current) return;
    remixing.current = true;
    const open: OpenDesk = (to) => {
      if (!leaving.current) navigation.replace('Workbench', to);
      // They went back while it was being made. (One the desk was to make, with no id yet, isn't.)
      else if (to.id) note(`Copied as ${to.name}, in My circuits`);
    };
    if (shared) await remixAndOpen(shared, open);
    else if (example !== undefined) await remixExample(example, open);
    remixing.current = false;
  };

  const startFraming = async (): Promise<void> => {
    if (!saved.id) return say('Put something on the desk first');
    send({ type: 'cancel' });
    send({ type: 'deselect' });
    parts.current?.go(0);
    shutPanels();
    const info = await getCircuit(await saved.id);
    setFramed(!!info?.pictureCustom);
    setFraming(true);
  };
  // While framing, the desk only moves its view: a tap can't pick up or move anything.
  useEffect(() => send({ type: 'look', on: framing }), [framing, send]);
  // The picture is the 4:3 middle of the desk, as the desk draws it (see `picture` in the website's view.ts).
  const frame = useMemo(() => {
    const { w, h } = deskSize;
    const cw = w / h < 4 / 3 ? w : (h * 4) / 3;
    const ch = (cw * 3) / 4;
    return { w: cw, h: ch, x: (w - cw) / 2, y: (h - ch) / 2 };
  }, [deskSize]);
  // Framing is reached from Edit only: once the picture is taken (or framing is called off), back to Edit.
  const backAfterPicture = useRef(false);
  const takeFramed = (): void => {
    backAfterPicture.current = true;
    send({ type: 'picture', view: 'current' });
    setFraming(false);
  };
  const resetFramed = (): void => {
    backAfterPicture.current = true;
    send({ type: 'picture', view: 'top' });
    setFraming(false);
  };
  const cancelFraming = (): void => {
    setFraming(false);
    navigation.goBack();
  };

  const deskSettings = useCallback(() => {
    const now = getSettings();
    send({
      type: 'settings',
      graphics: now.graphics,
      wires: now.wires,
      magnifier: now.magnifier,
      pinNames: !now.hidePinNames,
      hideWires: now.hideWires,
      snapping: now.snapping,
      muted: now.muted,
      electricity: now.electricity,
      marks: now.marks,
    });
  }, [send]);
  useEffect(deskSettings, [settings, deskSettings]);
  const queryDesk = useCallback((query: string | null) => send({ type: 'list', query }), [send]);

  // The page of who made what's played opens over it: it's paused till that's gone, or it would be heard from under it,
  // and from under the next one that's played.
  const running = useRef(false);
  running.current = state.on && !state.paused;
  useEffect(() => {
    if (!visiting) return;
    let waits = false;
    const over = navigation.addListener('blur', () => {
      waits = running.current;
      if (waits) send({ type: 'pause' });
    });
    const back = navigation.addListener('focus', () => {
      if (waits) send({ type: 'pause' });
      waits = false;
    });
    return () => {
      over();
      back();
    };
  }, [visiting, navigation, send]);

  // The screen stays on while the circuit runs, if that's wanted.
  useEffect(() => {
    if (!(state.on && settings.keepAwake)) return;
    // A browser may say no (a page in the background, or one it doesn't trust): the screen just sleeps.
    activateKeepAwakeAsync('power').catch(() => undefined);
    return () => void deactivateKeepAwake('power').catch(() => undefined);
  }, [state.on, settings.keepAwake]);

  const onMessage = (data: string): void => {
    let m: { type: string; [key: string]: unknown };
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    switch (m.type) {
      case 'ready':
        deskSettings();
        // Before the circuit, so that it's fitted into what's left of the desk.
        send({ type: 'covered', ...coveredNow.current, show: false });
        if (visiting) {
          void putToPlay(send, route.params, shared)
            .then((r) => {
              if (!r) return;
              setShared(r);
              titleNow.current = r.title;
              setTitle(r.title);
            })
            .catch((e: Error) => {
              if (!leaving.current) workspace.current.cantOpen(e.message);
            });
          return;
        }
        void handCopied(send).then(() => {
          // One of the user's own by now, though it may have been opened as an example.
          if (saved.id) void saved.open();
          else if (example !== undefined) send({ type: 'example', index: example });
        });
        return;
      case 'copied':
        void keepCopied(m.text as string);
        return;
      case 'visit':
        setPlayed(m as unknown as Played);
        return;
      case 'loaded':
        docNow.current = m.doc;
        setThere(true);
        if (keep && !saved.id) void saved.changed(m.doc);
        else void saved.loaded(m.doc, m.key as number | undefined, m.whole as boolean | undefined);
        if (route.params.frame) void startFraming();
        if (run && !ran.current) {
          ran.current = true;
          send({ type: 'power' });
        }
        return;
      case 'unopened':
        if (visiting) return workspace.current.cantOpen(m.error as string);
        void saved.unopened(m.key as number, m.error as string);
        return;
      case 'finished':
        finished.current();
        return;
      case 'bump': {
        edited.current = true;
        const now = Date.now();
        if (getSettings().vibrate && now - lastBump.current > 80) void Haptics.selectionAsync();
        lastBump.current = now;
        return;
      }
      case 'doc': {
        const doc = m.doc;
        docNow.current = doc;
        void saved.changed(doc, m.n as number | undefined);
        // In a browser, Back leaves at once, with no time to ask for a picture on the way out: it's
        // taken a moment after the circuit stops changing instead.
        if (Platform.OS === 'web') {
          clearTimeout(pictureLater.current);
          pictureLater.current = setTimeout(() => void refreshPicture(), 1200);
        }
        return;
      }
      case 'code':
        codeScreen.current?.show(m.state);
        return;
      case 'traces':
        setLanes(m.lanes as Lane[]);
        return;
      case 'list':
        setDeskLines(m.lines as DeskLine[]);
        return;
      case 'clock':
        clock.set(m.text as string);
        return;
      case 'state':
        // Held while the card is dragged or settling: drawing it all again under the finger, several
        // times a second while a circuit runs, made the drag stutter.
        if (cardMoving.current) heldState.current = m as unknown as DeskState;
        else setState(m as unknown as DeskState);
        return;
      case 'picture':
        // The picture is the last thing on the way out; a shared circuit's online copy follows.
        pictureTaken.current();
        void saved.id?.then((to) =>
          savePicture(to, m.jpeg as string, m.view === 'current', PICTURE_WIDTH)
            // One the person framed is said when it's lost; the automatic one is taken again another time.
            .catch(() => {
              if (m.view === 'current') note('Couldn’t save the picture: there’s no room for it here');
            })
            .then(() => {
              if (backAfterPicture.current) {
                backAfterPicture.current = false;
                leaving.current = true;
                navigation.goBack();
              }
              return syncOnline(to);
            }),
        );
        return;
      case 'toast':
        // The desk's own messages ("No hole for the other leg there") show on the desk, at the top. One it wants up for
        // a while is a tip.
        return say(m.text as string, m.ms as number | undefined, m.ms === undefined);
      case 'slow': {
        const { graphics, graphicsPicked } = getSettings();
        if (graphicsPicked || graphics === 'low') return;
        setSetting('graphics', 'low');
        return say('Graphics are on Low now, to keep up. Settings has High.');
      }
    }
  };

  // The card comes up as a strip when something is selected and steps aside while something is put down.
  const task = useHeld(state.task);
  const selection = useHeld(state.selection);
  useEffect(() => {
    if (task) return;
    setPlacing(null);
  }, [task]);
  const showCard = !!selection && !task && !partsOpen;
  // Pause, Step and the speed, only while the circuit runs, nothing's being put down and no board's web page is over it.
  const stripOn = state.on && !state.task && !framing && !state.page;
  const speed = SPEEDS.find((x) => x.scale === (state.scale ?? 1)) ?? SPEEDS[0];

  // Back shuts what's open, one thing at a time, and then leaves.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      // The screen on top of this one goes first: the page of who made what's played.
      if (!navigation.isFocused()) return false;
      if (framing) cancelFraming();
      else if (playing) setPlaying(false);
      else if (state.page) send({ type: 'page', on: false });
      else if (speeds) setSpeeds(false);
      else if (probesOpen) setProbesOpen(false);
      else if (problemsOpen) setProblemsOpen(false);
      else if (colours) setColours(false);
      else if (partsOpen) parts.current?.go(0);
      else if (state.task) send({ type: 'cancel' });
      else if (state.selection) send({ type: 'deselect' });
      // A browser's Back goes on by itself: held back and then sent on, its history loses its place.
      // The picture has been taken already, a moment after the last change.
      else if (Platform.OS === 'web') return false;
      else leave();
      return true;
    });
    return () => sub.remove();
  }, [
    framing,
    playing,
    state.page,
    speeds,
    probesOpen,
    problemsOpen,
    colours,
    partsOpen,
    state.task,
    state.selection,
    send,
    leave,
    navigation,
  ]);

  // The desk sends traces only while the panel is open.
  const hasProbes = (state.probes ?? 0) > 0;
  const problems = state.problems ?? [];
  useEffect(() => {
    if (!problems.length) setProblemsOpen(false);
  }, [problems.length]);
  useEffect(() => {
    const on = probesOpen && hasProbes;
    send({ type: 'traces', on, span });
    if (!hasProbes) setProbesOpen(false);
  }, [probesOpen, hasProbes, span, send]);

  const sideways = isSideways(width, screenHeight);
  // On its side, the card stands at the right with the desk beside it, and nothing rides on it.
  const aside = isAside(width - insets.left - insets.right, screenHeight);
  /** The desk between the top bar and the tools. */
  const deskRoom = screenHeight - insets.top - 52 - (TOOLS_HEIGHT + insets.bottom);
  const partsTop = Math.min(560, deskRoom - 12);
  // What's played has About in the parts sheet's place, no taller than what's in it.
  const [aboutHeight, setAboutHeight] = useState(PART_OPEN);
  const partStops = useMemo(() => {
    const usual = Math.min(PART_OPEN, partsTop);
    if (!visiting) return partsTop > PART_OPEN + 24 ? [0, usual, partsTop] : [0, usual];
    return stopsFor({
      usual: Math.min(usual, aboutHeight),
      whole: aboutHeight,
      least: 0,
      most: partsTop,
      room: partsTop,
    });
  }, [partsTop, visiting, aboutHeight]);
  // Turned while it's up, it goes to where it stops now.
  useEffect(() => {
    if (partsOpen) parts.current?.go(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partStops]);
  // A number typed on the card would be under the keyboard; the sheets over them keep clear by themselves.
  const lift = useFieldLift(!renaming && !listOpen && !shareId && !codeOpen);
  const foot = TOOLS_HEIGHT + insets.bottom + lift;
  // What floats over the desk sits above the tool bar.
  const above = foot + 12;
  // Through a blink of no selection, the card keeps what it showed rather than folding up and back.
  const lastSelected = useRef(state);
  if (state.selection) lastSelected.current = state;
  const cs = state.selection || !selection ? state : lastSelected.current;
  const one = !!cs.selection && cs.selection.count === 1;
  const options = one ? (cs.options ?? []) : [];
  const pins = one ? (cs.pins ?? null) : null;
  // The card holds only settings and pins: with neither, there's no card, just the buttons on the right.
  const knob = one ? (cs.knob ?? null) : null;
  const play = one ? (cs.play ?? null) : null;
  // The game goes with the Pico: powered off or let go of, it's back to the desk.
  useEffect(() => {
    if (!play) setPlaying(false);
  }, [!play]);
  const wifi = one ? (cs.wifi ?? null) : null;
  const memory = one ? (cs.memory ?? null) : null;
  const cpu = one ? (cs.cpu ?? null) : null;
  const code = one ? (cs.code ?? null) : null;
  const about = one ? (cs.about ?? null) : null;
  // About opens under its row; its height, once drawn, joins the card's.
  const [aboutOpen, setAboutOpen] = useState(false);
  // How tall the card is with everything in it, as drawn: its fully open stop.
  const [cardHeight, setCardHeight] = useState(0);
  // Somebody who has only come to look gets one for everything: it says what that is.
  const hasCard =
    visiting ||
    options.length > 0 ||
    !!pins ||
    knob !== null ||
    !!play ||
    !!memory ||
    !!cpu ||
    code !== null ||
    !!about;
  const pinRows = pins ? (pins.layout === 'dip' ? pins.names.length / 2 : pins.names.length) : 0;
  // What it reads stands beside its name, or under it when the name is too long for both.
  const longName = (cs.selection?.title.length ?? 0) > 18;
  const sub = cs.selection?.sub || (one && longName ? state.reading : '') || '';
  const reading = one && sub !== state.reading ? state.reading : '';
  const warning = one ? (cs.warning ?? '') : '';
  // A desk from before there was Cut says nothing about pasting.
  const canCut = state.canPaste !== undefined;
  // Rotate, Duplicate, Cut and Delete stand on the card, or on the running strip that stands on it.
  const strip = stripOn ? STRIP_HEIGHT + 8 : 0;
  /** Room for it. Played, the power comes on by itself: kept from the start, so that the circuit's fitted above it. */
  const stripRoom = visiting ? STRIP_HEIGHT + 8 : strip;
  const rails = visiting ? 0 : canCut ? 4 : 3;
  const railRoom = roomUnderRail(deskRoom, rails, sideways);
  const cardStops = useMemo(() => {
    const head = CARD_HEAD + (sub ? CARD_SUB : 0) + (warning ? WARN_ROW : 0);
    const base =
      head +
      (options.length + (knob !== null ? 1 : 0) + (wifi ? 1 : 0)) * OPTION_ROW +
      (play ? OPTION_ROW : 0) +
      (pins ? PINS_ROW : 0) +
      (memory ? memoryHeight(memory) : 0) +
      (cpu ? CPU_HEIGHT : 0) +
      (code !== null ? CODE_HEIGHT : 0) +
      // Without pins, About's row shows at the first stop too; with them, it's under the pins, further up.
      (about && !pins ? PINS_ROW : 0) +
      8;
    // Fully open: everything in it, as drawn, but never over the bar at the top.
    // (and the running strip, which rides on it, kept in view under the bar).
    const cap = aside
      ? deskRoom - 8
      : screenHeight - insets.top - 64 - (stripOn ? STRIP_HEIGHT + 16 : 8) - (TOOLS_HEIGHT + insets.bottom);
    return stopsFor({
      usual: base,
      whole: cardHeight || base + (pins ? pinRows * PIN_ROW + 12 : 0),
      least: head + OPTION_ROW,
      most: cap,
      room: aside ? cap : railRoom - strip,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cardHeight,
    screenHeight,
    aside,
    railRoom,
    stripOn,
    options.length,
    !!pins,
    pinRows,
    sub,
    !!warning,
    knob !== null,
    !!wifi,
    !!play,
    memory && memoryHeight(memory),
    !!cpu,
    code !== null,
    !!about,
  ]);
  // Kept as the same list while its heights are: a running circuit sends the selection again many times
  // a second (a register's value), each a fresh copy, and a new list sent the card back to its stop each
  // time, fighting a drag.
  const stopsKey = cardStops.join(',');
  const cardTop = cardStops.length - 1;
  const [cardAt, setCardAt] = useState(0);
  // Fully open stays fully open as what's in it changes (About opened, a register's value); a new selection
  // starts part open. Opening About asks for fully open.
  const keepTop = useRef(false);
  keepTop.current = cardAt === 2;
  const wantTop = useRef(false);
  // How much of the card shows, frame by frame: what sits on top of it rides with it as it moves.
  const cardShown = useSharedValue(0);
  const onCard = useAnimatedStyle(() => ({ transform: [{ translateY: aside ? 0 : -cardShown.value }] }));
  // While the circuit runs, the running strip sits on the card too, and the rest stands on the strip.
  const stripLift = useSharedValue(0);
  const onStrip = useAnimatedStyle(() => ({
    transform: [{ translateY: (aside ? 0 : -cardShown.value) - stripLift.value }],
  }));
  // The buttons would ride up off the screen with a tall card: they fade out on the way.
  const railFade = useAnimatedStyle(() => {
    const over = aside ? 0 : cardShown.value + stripLift.value - railRoom;
    return { opacity: over <= 0 ? 1 : Math.max(0, 1 - over / 60) };
  });
  useEffect(() => {
    stripLift.value = withTiming(strip, { duration: 140 });
    if (!strip) setSpeeds(false);
  }, [strip, stripLift]);
  // The desk keeps what's selected in sight above the card: told where the card came to rest, not on its way there.
  const cardUp = showCard && hasCard && cardAt > 0;
  /** What stands at the foot of the desk keeps clear of a card at the right. */
  const beside = aside && (cardUp || (visiting && partsOpen)) ? { right: CARD_ASIDE + insets.right } : null;
  // The desk runs on under the tool bar, and under what rides on that: the card, or beside it the row of buttons.
  const covers =
    TOOLS_HEIGHT +
    insets.bottom +
    (aside ? (cardUp && rails ? RAIL_BUTTON + 12 : 0) : showCard && hasCard ? (cardStops[cardAt] ?? 0) : 0) +
    stripRoom;
  const covered = { height: covers, right: beside ? beside.right : 0 };
  const coveredNow = useRef(covered);
  coveredNow.current = covered;
  const shownFor = useRef('');
  const [pinAt, setPinAt] = useState<number | null>(null);
  // A new selection starts with its pins folded and none of them lit.
  const selectionKey = `${cs.selection?.title}|${cs.selection?.ref}|${cs.selection?.count}`;
  useEffect(() => {
    setPinAt(null);
    setAboutOpen(false);
    keepTop.current = false;
    send({ type: 'pin', index: null });
  }, [selectionKey, send]);
  useEffect(
    () => {
      const to = cardGoes(showCard && hasCard, cardAt, keepTop.current || wantTop.current ? cardTop : 1);
      if (to === null) return;
      card.current?.go(to);
      wantTop.current = false;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [showCard, hasCard, stopsKey, selectionKey],
  );
  useEffect(() => {
    // Once for each thing selected and each stop: a warning that comes up doesn't move a desk that's been moved since.
    const at = cardUp ? `${selectionKey} ${aside ? 'aside' : cardAt}` : '';
    send({ type: 'covered', ...coveredNow.current, show: !!at && at !== shownFor.current });
    shownFor.current = at;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [covered.height, covered.right, cardUp, aside, selectionKey, cardAt, send]);
  useEffect(() => {
    if (partsOpen) shutPanels();
  }, [partsOpen]);
  /** The tool bar's other tools work on the desk, so the parts list goes down out of the way. */
  const lowerParts = (): void => {
    if (partsOpen) parts.current?.go(0);
  };
  // Something on the desk picked while the parts list is up: the list goes down so its card can come up.
  useEffect(() => {
    if (state.selection && partsOpen && !state.task) parts.current?.go(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionKey]);
  const openSchematic = (): void => (docNow.current ? setSchematicOpen(true) : say('Still loading'));
  const toFileAction: DeskAction = { label: 'Save to file', icon: 'save', onPress: () => void fileSave() };
  const listAction: DeskAction[] = canCut
    ? [
        {
          label: 'On this desk',
          icon: 'list',
          onPress: () => {
            shutPanels();
            lowerParts();
            setListOpen(true);
          },
        },
      ]
    : [];
  const railLine = sideways ? s.railLineRow : s.railLine;
  const tapPin = (i: number): void => {
    const next = pinAt === i ? null : i;
    setPinAt(next);
    send({ type: 'pin', index: next });
  };

  return (
    <View style={[s.screen, { paddingTop: insets.top }]}>
      <View style={s.bar}>
        <Pressable
          style={s.icon}
          onPress={framing ? cancelFraming : leave}
          android_ripple={{ color: C.press, borderless: true }}
          accessibilityRole="button"
          accessibilityLabel={framing ? 'Cancel' : 'Back'}
        >
          <Icon name="chevl" color={C.ink} />
        </Pressable>
        {framing ? (
          <View style={s.titleBox}>
            <Text style={s.title} numberOfLines={1}>
              Preview picture
            </Text>
          </View>
        ) : (
          <>
            <Pressable
              style={s.titleBox}
              disabled={visiting}
              onPress={() => {
                setNewTitle(titleNow.current);
                setRenaming(true);
              }}
              accessibilityLabel={visiting ? undefined : 'Rename'}
            >
              <Text style={s.title} numberOfLines={1}>
                {title}
              </Text>
            </Pressable>
            <Pressable
              style={s.icon}
              onPress={() => {
                send({ type: 'cancel' });
                shutPanels();
                setMenuOpen(true);
              }}
              accessibilityLabel="More"
              android_ripple={{ color: C.press, borderless: true }}
            >
              <Icon name="more" color={C.ink} />
            </Pressable>
            <Press
              style={[s.power, state.on && { backgroundColor: C.ink, borderColor: C.ink }]}
              onPress={() => send({ type: 'power' })}
              android_ripple={{ color: C.press }}
            >
              <Icon name="power" color={state.on ? '#fff' : C.ink} />
              <Text style={[s.powerText, state.on && { color: '#fff' }]}>{state.on ? 'Power off' : 'Power on'}</Text>
            </Press>
          </>
        )}
      </View>

      <View
        style={s.desk}
        onLayout={(e) => setDeskSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
      >
        <DeskPage ref={web} page="desk" style={{ backgroundColor: C.desk }} onMessage={onMessage} />
        {settings.electricity && !playing && !framing && (
          <VoltKey volts={state.volts} wire={state.selection?.count === 1 && !hasCard ? (state.reading ?? '') : ''} />
        )}
        {visiting && !there && (
          <Reanimated.View entering={FadeIn.delay(600)} exiting={SINK} pointerEvents="none" style={s.waiting}>
            <Text style={s.waitingText}>Getting the circuit</Text>
          </Reanimated.View>
        )}
        {!!deskNote.text && (
          <Animated.View
            pointerEvents="none"
            style={[
              s.deskNote,
              {
                opacity: deskNoteA,
                transform: [{ translateY: deskNoteA.interpolate({ inputRange: [0, 1], outputRange: [-8, 0] }) }],
              },
            ]}
          >
            {deskNote.wrong && <Icon name="warn" color="#fff" />}
            <Text style={s.deskNoteText}>{deskNote.text}</Text>
          </Animated.View>
        )}
        <View style={[s.view, playing && { display: 'none' }]}>
          <Pressable
            style={s.viewBtn}
            onPress={() => send({ type: 'top', on: !state.top })}
            accessibilityRole="button"
            accessibilityLabel={state.top ? 'See it in 3D' : 'See it from above'}
          >
            <Icon name={state.top ? 'cube' : 'topview'} color={C.ink} />
          </Pressable>
          <View style={s.viewLine} />
          <Pressable
            style={s.viewBtn}
            onPress={() => send({ type: 'fit' })}
            accessibilityRole="button"
            accessibilityLabel="Fit the circuit to the screen"
          >
            <Icon name="fit" color={C.ink} />
          </Pressable>
        </View>
        {framing && (
          <>
            <View pointerEvents="none" style={[s.dim, { left: 0, right: 0, top: 0, height: frame.y }]} />
            <View pointerEvents="none" style={[s.dim, { left: 0, right: 0, bottom: 0, top: frame.y + frame.h }]} />
            <View pointerEvents="none" style={[s.dim, { left: 0, width: frame.x, top: frame.y, height: frame.h }]} />
            <View pointerEvents="none" style={[s.dim, { right: 0, width: frame.x, top: frame.y, height: frame.h }]} />
            <View
              pointerEvents="none"
              style={[s.frameLine, { left: frame.x, top: frame.y, width: frame.w, height: frame.h }]}
            />
          </>
        )}
        {!!task && !colours && (
          <Reanimated.View entering={RISE} exiting={SINK} style={[s.hint, { bottom: above }]}>
            {placing && (
              <View style={s.hintThumb}>
                <Image source={TILE_IMAGES[placing.id]} style={{ width: 40, height: 30 }} fadeDuration={0} />
              </View>
            )}
            <View style={s.hintBody}>
              {placing && (
                <Text style={s.hintName} numberOfLines={1}>
                  {placing.name}
                </Text>
              )}
              <Text style={[s.hintText, placing && s.hintTextSub]}>{task}</Text>
            </View>
            <Pressable style={s.hintCancel} onPress={() => send({ type: 'cancel' })}>
              <Text style={s.hintCancelText}>Cancel</Text>
            </Pressable>
          </Reanimated.View>
        )}
        {(hasProbes || problems.length > 0) &&
          !probesOpen &&
          !problemsOpen &&
          !colours &&
          !speeds &&
          !state.task &&
          !partsOpen &&
          !framing && (
            <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onStrip]}>
              <View pointerEvents="box-none" style={s.pills}>
                {hasProbes && (
                  <Reanimated.View entering={RISE} exiting={SINK}>
                    <ProbesPill
                      onPress={() => {
                        shutPanels();
                        setProbesOpen(true);
                      }}
                    />
                  </Reanimated.View>
                )}
                {problems.length > 0 && (
                  <Reanimated.View entering={RISE} exiting={SINK}>
                    <ProblemsPill
                      count={problems.length}
                      onPress={() => {
                        shutPanels();
                        setProblemsOpen(true);
                      }}
                    />
                  </Reanimated.View>
                )}
              </View>
            </Reanimated.View>
          )}
        {problemsOpen && problems.length > 0 && !state.task && !framing && (
          <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onStrip]}>
            <Reanimated.View pointerEvents="box-none" entering={RISE} exiting={SINK} style={StyleSheet.absoluteFill}>
              <ProblemsPanel
                problems={problems}
                onPick={(index) => {
                  setProblemsOpen(false);
                  send({ type: 'problem', index });
                }}
                onClose={() => setProblemsOpen(false)}
              />
            </Reanimated.View>
          </Reanimated.View>
        )}
        {probesOpen && hasProbes && !state.task && !framing && (
          <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onStrip]}>
            <Reanimated.View pointerEvents="box-none" entering={RISE} exiting={SINK} style={StyleSheet.absoluteFill}>
              <ProbesPanel
                lanes={lanes}
                span={span}
                onSpan={setSpan}
                onListen={(id) => send({ type: 'listen', id })}
                onClose={() => setProbesOpen(false)}
              />
            </Reanimated.View>
          </Reanimated.View>
        )}
        {showCard &&
          rails > 0 &&
          !playing &&
          !probesOpen &&
          !problemsOpen &&
          !colours &&
          !speeds &&
          // Half a unit over is only rounding.
          (aside || (cardStops[cardAt] ?? 0) + strip < railRoom + 1) && (
            <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onStrip, railFade]}>
              <Reanimated.View entering={RISE} exiting={SINK} style={[s.rail, sideways && s.railRow]}>
                {cs.selection?.rotate !== false && (
                  <Press
                    style={s.railBtn}
                    onPress={() => send({ type: 'rotate' })}
                    accessibilityLabel="Rotate"
                    android_ripple={{ color: C.press }}
                  >
                    <Icon name="rotate" color={C.ink} />
                  </Press>
                )}
                <Press
                  style={[s.railBtn, cs.selection?.rotate !== false && railLine]}
                  onPress={() => send({ type: 'duplicate' })}
                  accessibilityLabel="Duplicate"
                  android_ripple={{ color: C.press }}
                >
                  <Icon name="duplicate" color={C.ink} />
                </Press>
                {canCut && (
                  <Press
                    style={[s.railBtn, railLine]}
                    onPress={() => send({ type: 'cut' })}
                    accessibilityLabel="Cut"
                    android_ripple={{ color: C.press }}
                  >
                    <Icon name="cut" color={C.ink} />
                  </Press>
                )}
                <Press
                  style={[s.railBtn, railLine]}
                  onPress={() => send({ type: 'delete' })}
                  accessibilityLabel="Delete"
                  android_ripple={{ color: C.press }}
                >
                  <Icon name="trash" color={C.bad} />
                </Press>
              </Reanimated.View>
            </Reanimated.View>
          )}
        {colours && (
          <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onStrip]}>
            <Reanimated.View entering={RISE} exiting={SINK} style={s.colours}>
              <View style={s.swatches}>
                {(Object.keys(WIRE) as WireColor[]).map((c) => (
                  <Pressable
                    key={c}
                    style={[s.swatchBox, state.color === c && { borderColor: C.ink }]}
                    accessibilityRole="radio"
                    accessibilityLabel={`${c[0].toUpperCase()}${c.slice(1)} wire`}
                    accessibilityState={{ checked: state.color === c }}
                    onPress={() => {
                      send({ type: 'color', color: c });
                      setColours(false);
                    }}
                  >
                    <View style={[s.swatch, { backgroundColor: WIRE[c] }]} />
                  </Pressable>
                ))}
              </View>
              <Press
                style={s.hideWires}
                onPress={() => setSetting('hideWires', !settings.hideWires)}
                android_ripple={{ color: C.press }}
              >
                <Text style={s.hideWiresText}>Hide wires</Text>
                <Tick on={settings.hideWires} />
              </Press>
            </Reanimated.View>
          </Reanimated.View>
        )}
        {stripOn && !playing && (
          <Reanimated.View pointerEvents="box-none" style={[s.ride, { bottom: above }, beside, onCard]}>
            {speeds && (
              <Reanimated.View entering={RISE} exiting={SINK} style={s.speeds}>
                {SPEEDS.map((x, i) => (
                  <Press
                    key={x.scale}
                    style={[s.speedRow, i > 0 && s.speedLine]}
                    android_ripple={{ color: C.press }}
                    onPress={() => {
                      send({ type: 'speed', scale: x.scale });
                      setSpeeds(false);
                    }}
                  >
                    <Text style={s.stripText}>{x.label}</Text>
                    {(state.scale ?? 1) === x.scale && <Icon name="check" color={C.ink} />}
                  </Press>
                ))}
              </Reanimated.View>
            )}
            <Reanimated.View entering={RISE} exiting={SINK} style={s.strip}>
              <Press style={s.stripBtn} onPress={() => send({ type: 'pause' })} android_ripple={{ color: C.press }}>
                <Icon name={state.paused ? 'play' : 'pause'} color={C.ink} />
                <Text style={s.stripText}>{state.paused ? 'Carry on' : 'Pause'}</Text>
              </Press>
              <Press
                style={[s.stripBtn, s.stripLine]}
                disabled={!state.paused}
                onPress={() => send({ type: 'step' })}
                android_ripple={{ color: C.press }}
              >
                <Icon name="step" color={state.paused ? C.ink : C.ink3} />
                <Text style={[s.stripText, !state.paused && { color: C.ink3 }]}>Step</Text>
              </Press>
              <ClockText feed={clock} style={[s.clock, state.behind && s.clockBehind]} />
              <Press
                style={[s.stripBtn, s.stripLine]}
                onPress={() => {
                  shutPanels();
                  setSpeeds(!speeds);
                }}
                android_ripple={{ color: C.press }}
                accessibilityLabel={`Speed: ${speed.label}`}
              >
                <Text style={s.stripText} numberOfLines={1}>
                  {speed.short}
                </Text>
                <Icon name="chev" color={C.ink2} />
              </Press>
            </Reanimated.View>
          </Reanimated.View>
        )}
      </View>

      <Sheet
        ref={card}
        position={cardShown}
        stops={cardStops}
        dragAll
        side={aside ? { width: CARD_ASIDE, right: insets.right } : null}
        onMoving={cardMoved}
        onHeight={(h) => setCardHeight(Math.ceil(h) + 8)}
        bottom={foot}
        onSettle={(i) => {
          setCardAt(i);
          if (i === 0 && state.selection && hasCard) send({ type: 'deselect' });
        }}
        header={
          <View style={s.cardHead}>
            <View style={s.cardTitleRow}>
              <Text style={s.cardTitle} numberOfLines={1}>
                {cs.selection?.title ?? ''}
              </Text>
              {!!cs.selection?.ref && <Text style={s.cardRef}>{cs.selection.ref}</Text>}
              {!!reading && (
                <Text style={s.cardReading} numberOfLines={1}>
                  {reading}
                </Text>
              )}
            </View>
            {!!sub && <Text style={s.cardSub}>{sub}</Text>}
            {!!warning && (
              <View style={s.cardWarn}>
                <Icon name="warn" color={C.bad} />
                <Text style={s.cardWarnText} numberOfLines={2}>
                  {warning}
                </Text>
              </View>
            )}
          </View>
        }
      >
        <View>
          {code !== null && <CodeButton runs={code} terminal={cs.terminal} onOpen={() => setCodeOpen(true)} />}
          {play && (
            <View style={s.option}>
              <Text style={s.optionLabel}>Screen</Text>
              <Chip label="Full screen" onPress={() => setPlaying(true)} />
            </View>
          )}
          {wifi && (
            <View style={s.option}>
              <Text style={s.optionLabel}>WiFi</Text>
              <Text style={s.said} numberOfLines={2}>
                {wifi.text}
              </Text>
              <View style={{ paddingRight: 16 }}>
                <Chip
                  label="Web page"
                  onPress={() => {
                    // It takes the card's place at the bottom, with the board in view above it.
                    send({ type: 'page', on: true });
                    send({ type: 'deselect' });
                  }}
                />
              </View>
            </View>
          )}
          {knob !== null && (
            <View style={s.option}>
              <Text style={s.optionLabel}>Knob</Text>
              <View style={{ flex: 1, paddingRight: 16 }}>
                <Slider value={knob} onChange={(v) => send({ type: 'knob', value: v })} />
              </View>
            </View>
          )}
          {options.map((o) => (
            <View key={`${cs.selection?.ref} ${o.id}`} style={s.option}>
              {o.look !== 'buttons' && <Text style={s.optionLabel}>{o.label}</Text>}
              {o.look === 'said' ? (
                <Text style={s.said}>{o.choices[0]?.label}</Text>
              ) : o.look === 'number' && o.number ? (
                <Stepper spec={o.number} onChange={(value) => send({ type: 'option', id: o.id, value })} />
              ) : (
                <ChoiceRow
                  at={o.look === 'toggles' ? -1 : o.choices.findIndex((c) => c.value === o.current)}
                  alone={o.look === 'buttons'}
                >
                  {o.choices.map((c) =>
                    o.look === 'buttons' ? (
                      <Chip
                        key={c.value}
                        label={c.label}
                        onPress={() => send({ type: 'option', id: o.id, value: c.value })}
                      />
                    ) : o.look === 'swatch' ? (
                      <Pressable
                        key={c.value}
                        accessibilityLabel={c.label}
                        style={[s.swatchBox, c.value === o.current && { borderColor: C.ink }]}
                        onPress={() => send({ type: 'option', id: o.id, value: c.value })}
                      >
                        <View style={[s.swatch, { backgroundColor: c.color }]} />
                      </Pressable>
                    ) : (
                      <Chip
                        key={c.value}
                        label={c.label}
                        on={
                          o.look === 'toggles'
                            ? ((Number(o.current) >> Number(c.value)) & 1) === 1
                            : c.value === o.current
                        }
                        onPress={() => send({ type: 'option', id: o.id, value: c.value })}
                      />
                    ),
                  )}
                  {o.other && (
                    <TypedValue
                      spec={o.other}
                      label={o.label}
                      onTyped={(value) => send({ type: 'option', id: 'typed', value })}
                    />
                  )}
                </ChoiceRow>
              )}
            </View>
          ))}
          {cpu && <CpuSection cpu={cpu} />}
          {memory && (
            <MemorySection
              memory={memory}
              onFrom={(from) => send({ type: 'memoryFrom', from })}
              onFill={(preset) => send({ type: 'fill', preset })}
            />
          )}
          {pins && (
            <>
              <Pressable style={s.pinsFold} onPress={() => card.current?.go(cardAt === 2 ? 1 : cardTop)}>
                <Text style={s.pinsFoldText}>Pins</Text>
                <View style={{ transform: [{ rotate: cardAt === 2 ? '180deg' : '0deg' }] }}>
                  <Icon name="chev" color={C.ink2} />
                </View>
              </Pressable>
              <PinDiagram pins={pins} lit={pinAt} onPin={tapPin} />
            </>
          )}
          {about && (
            <>
              <Pressable
                style={s.pinsFold}
                onPress={() => {
                  wantTop.current = !aboutOpen;
                  setAboutOpen(!aboutOpen);
                }}
              >
                <Text style={s.pinsFoldText}>About</Text>
                <View style={{ transform: [{ rotate: aboutOpen ? '180deg' : '0deg' }] }}>
                  <Icon name="chev" color={C.ink2} />
                </View>
              </Pressable>
              {aboutOpen && (
                <View style={s.about}>
                  <Text style={s.aboutText}>{about.text}</Text>
                  {about.datasheet && (
                    <Pressable
                      style={s.datasheet}
                      accessibilityRole="link"
                      onPress={() => void Linking.openURL(about.datasheet!)}
                    >
                      <Icon name="book" color={C.ink} />
                      <Text style={s.datasheetText}>Datasheet</Text>
                      <Icon name="launch" color={C.ink2} />
                    </Pressable>
                  )}
                </View>
              )}
            </>
          )}
        </View>
      </Sheet>

      <Sheet
        ref={parts}
        stops={partStops}
        bottom={TOOLS_HEIGHT + insets.bottom}
        onMoving={partsMoved}
        onSettle={(i) => setPartsOpen(i > 0)}
        dragAll={visiting}
        onHeight={visiting ? (h) => setAboutHeight(Math.ceil(h)) : undefined}
        side={visiting && aside ? { width: CARD_ASIDE, right: insets.right } : null}
        header={<Text style={s.sheetTitle}>{visiting ? title : 'Parts'}</Text>}
      >
        {visiting ? (
          <PlayAbout
            shared={shared}
            played={played}
            onMaker={(username) => navigation.push('Profile', { username })}
            onNote={(index) => {
              send({ type: 'toNote', index });
              lowerParts();
            }}
          />
        ) : (
          <FlatList
            data={rows}
            keyExtractor={(r) => ('head' in r ? r.head : r.tiles[0].id)}
            contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 16 }}
            renderItem={({ item }) =>
              'head' in item ? (
                <Text style={s.partHead}>{item.head}</Text>
              ) : (
                <View style={s.tileRow}>
                  {Array.from({ length: columns }, (_, i) => item.tiles[i]).map((t, i) =>
                    t ? (
                      <Press
                        key={t.id}
                        style={s.tile}
                        onPress={() => {
                          parts.current?.go(0);
                          setPlacing(t);
                          send(t.send);
                        }}
                        android_ripple={{ color: C.press }}
                      >
                        <Image source={TILE_IMAGES[t.id]} style={{ width: 56, height: 42 }} fadeDuration={0} />
                        <Text style={s.tileName} numberOfLines={2}>
                          {t.name}
                        </Text>
                        <Text style={s.tileSub} numberOfLines={1}>
                          {t.sub}
                        </Text>
                      </Press>
                    ) : (
                      <View key={i} style={[s.tile, { borderColor: 'transparent' }]} />
                    ),
                  )}
                </View>
              )
            }
          />
        )}
      </Sheet>

      {codeOpen && (
        <CodeScreen
          ref={codeScreen}
          terminal={cs.terminal}
          // Opened from the tools, it may have nothing to do with what's selected.
          title={code === null ? '' : `${state.selection?.title ?? ''} ${state.selection?.ref ?? ''}`.trim()}
          send={send}
          onClose={() => {
            send({ type: 'codeOpen', on: false });
            setCodeOpen(false);
          }}
        />
      )}
      {playing && play && (
        <GameScreen
          title={play.name || `${state.selection?.title ?? ''} ${state.selection?.ref ?? ''}`.trim()}
          keys={play.keys}
          deskBottom={insets.top + 52 + deskSize.h}
          send={send}
          onClose={() => setPlaying(false)}
        />
      )}
      <ShareSheet id={shareId} open={!!shareId} onClose={() => setShareId(null)} />
      <SchematicModal
        open={schematicOpen}
        doc={docNow.current}
        title={titleNow.current}
        onClose={() => setSchematicOpen(false)}
      />
      <DeskMenu
        open={menuOpen}
        top={insets.top + 52}
        onClose={() => setMenuOpen(false)}
        onHelp={() => setHelpOpen(true)}
        played={visiting}
        toggles={[
          {
            label: 'Show voltage and current',
            on: settings.electricity,
            flip: () => setSetting('electricity', !settings.electricity),
          },
          ...(state.notes && !visiting
            ? [
                {
                  label: 'Hide notes',
                  on: state.notesShown === false,
                  flip: () => send({ type: 'notes', on: state.notesShown === false }),
                },
              ]
            : []),
        ]}
        groups={
          visiting
            ? [[toFileAction, ...listAction]]
            : [
                [
                  { label: 'Open file', icon: 'open', onPress: () => void fileOpen() },
                  { label: 'Add from file', icon: 'addfile', onPress: () => void fileAdd() },
                  toFileAction,
                ],
                [
                  { label: 'Details', icon: 'pencil', onPress: () => void editDetails() },
                  { label: 'Share', icon: 'share', onPress: () => void share() },
                  { label: 'Duplicate', icon: 'duplicate', onPress: () => void duplicate() },
                ],
                [
                  ...(state.canPaste
                    ? [
                        {
                          label: 'Paste',
                          icon: 'paste' as const,
                          onPress: () => (lowerParts(), send({ type: 'paste' })),
                        },
                      ]
                    : []),
                  ...listAction,
                  { label: 'Schematic', icon: 'schematic', onPress: openSchematic },
                ],
              ]
        }
      />
      <GesturesSheet open={helpOpen} played={visiting} onClose={() => setHelpOpen(false)} />
      <DeskListSheet
        open={listOpen}
        lines={deskLines}
        onQuery={queryDesk}
        onPick={(index) => {
          send({ type: 'pick', index });
          setListOpen(false);
        }}
        onClose={() => setListOpen(false)}
      />
      <BottomSheet open={renaming} onClose={() => setRenaming(false)}>
        <SheetHead left="Cancel" onLeft={() => setRenaming(false)} title="Name" right="Save" onRight={rename} />
        <TextInput
          style={s.input}
          value={newTitle}
          onChangeText={setNewTitle}
          maxLength={60}
          autoFocus
          selectTextOnFocus
          returnKeyType="done"
          onSubmitEditing={rename}
        />
      </BottomSheet>

      {framing ? (
        <View style={[s.tools, s.frameBar, { paddingBottom: insets.bottom, height: TOOLS_HEIGHT + insets.bottom }]}>
          <Text style={s.frameText} numberOfLines={2}>
            Move the view until the picture shows what you want
          </Text>
          {framed && (
            <Press style={s.frameBtn} onPress={resetFramed} android_ripple={{ color: C.press }}>
              <Text style={s.frameBtnText}>Reset</Text>
            </Press>
          )}
          <Press style={[s.frameBtn, s.frameUse]} onPress={takeFramed} android_ripple={{ color: C.press }}>
            <Text style={[s.frameBtnText, { color: '#fff' }]}>Use this view</Text>
          </Press>
        </View>
      ) : visiting ? (
        <View style={[s.tools, { paddingBottom: insets.bottom, height: TOOLS_HEIGHT + insets.bottom }]}>
          {/* All at once, when the desk has said what there is: none may come between two others under a finger. */}
          {there && (
            <>
              <Tool icon="list" label="About" on={partsOpen} onPress={() => parts.current?.go(partsOpen ? 0 : 1)} />
              {played.code && (
                <Tool
                  icon="code"
                  label="Code"
                  onPress={() => {
                    lowerParts();
                    setCodeOpen(true);
                  }}
                />
              )}
              {played.notes.length > 0 && (
                <Tool
                  icon="note"
                  label="Notes"
                  on={!!state.notesShown}
                  onPress={() => {
                    // Under the sheet nobody would see them come or go: that makes way, and they show.
                    send({ type: 'notes', on: partsOpen || !state.notesShown });
                    lowerParts();
                  }}
                />
              )}
              <Tool icon="schematic" label="Schematic" onPress={openSchematic} />
              <Tool icon="remix" label="Remix" onPress={() => void remix()} />
            </>
          )}
        </View>
      ) : (
        <View style={[s.tools, { paddingBottom: insets.bottom, height: TOOLS_HEIGHT + insets.bottom }]}>
          <Tool icon="chip" label="Parts" on={partsOpen} onPress={() => parts.current?.go(partsOpen ? 0 : 1)} />
          <Tool
            icon="wire"
            label="Wire"
            on={state.wire}
            onPress={() => {
              lowerParts();
              send({ type: 'wire' });
            }}
          />
          <Pressable
            style={s.tool}
            onPress={() => {
              shutPanels();
              lowerParts();
              setColours(!colours);
            }}
          >
            <View style={s.toolInner}>
              <View style={[s.toolTint, colours && s.toolOn]} />
              <View style={[s.swatch, { backgroundColor: WIRE[state.color] }]} />
              <Text style={[s.toolText, colours && { color: C.ink }]}>Colour</Text>
            </View>
          </Pressable>
          <Tool
            icon="note"
            label="Note"
            on={!!state.note}
            onPress={() => {
              lowerParts();
              send({ type: state.note ? 'cancel' : 'note' });
            }}
          />
          <Tool
            icon="marquee"
            label="Select"
            on={!!state.selecting}
            onPress={() => {
              lowerParts();
              send({ type: 'select', on: !state.selecting });
            }}
          />
          <Tool icon="undo" label="Undo" disabled={!state.canUndo} onPress={() => send({ type: 'undo' })} />
          <Tool icon="redo" label="Redo" disabled={!state.canRedo} onPress={() => send({ type: 'redo' })} />
        </View>
      )}
    </View>
  );
}

/** Choices in a row that slides, with the one that's chosen (`at`) in sight when it comes up. */
function ChoiceRow({ at, alone, children }: { at: number; alone?: boolean; children: React.ReactNode }) {
  const row = useRef<React.ComponentRef<typeof LegacyScrollView>>(null);
  const shown = useRef(false);
  return (
    <LegacyScrollView
      ref={row}
      horizontal
      showsHorizontalScrollIndicator={false}
      overScrollMode="never"
      contentContainerStyle={[s.optionChoices, alone && { paddingLeft: 16 }]}
    >
      {Children.toArray(children).map((child, i) => (
        <View
          key={i}
          onLayout={(e) => {
            if (i !== at || shown.current) return;
            shown.current = true;
            // Some of the one before it shows that there are more.
            const x = e.nativeEvent.layout.x - 40;
            if (x > 0) row.current?.scrollTo({ x, animated: false });
          }}
        >
          {child}
        </View>
      ))}
    </LegacyScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bar },
  bar: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  titleBox: { flex: 1, height: 48, justifyContent: 'center', marginRight: 8 },
  title: { fontFamily: F.medium, fontSize: 16, color: C.ink },
  input: {
    marginHorizontal: 16,
    height: 48,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.line2,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontFamily: F.regular,
    fontSize: 16,
    color: C.ink,
  },
  power: {
    height: 40,
    width: 128,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    overflow: 'hidden',
  },
  powerText: { fontFamily: F.medium, fontSize: 14, color: C.ink },
  desk: { flex: 1, backgroundColor: C.desk },
  waiting: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  waitingText: { fontFamily: F.regular, fontSize: 15, color: C.ink3 },
  view: {
    position: 'absolute',
    left: 12,
    top: 12,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
  },
  viewBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  viewLine: { height: 1, backgroundColor: C.line },
  dim: { position: 'absolute', backgroundColor: 'rgba(20,20,20,0.45)' },
  frameLine: { position: 'absolute', borderWidth: 2, borderColor: '#fff' },
  deskNote: {
    position: 'absolute',
    top: 12,
    left: 70,
    right: 12,
    minHeight: 44,
    borderRadius: R.control,
    backgroundColor: C.ink,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  deskNoteText: { flex: 1, fontFamily: F.regular, fontSize: 14, lineHeight: 19, color: '#fff' },
  hint: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    minHeight: 48,
    borderRadius: R.control,
    backgroundColor: C.ink,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 6,
  },
  hintThumb: {
    width: 48,
    height: 36,
    borderRadius: 4,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  hintBody: { flex: 1, paddingVertical: 8 },
  hintName: { fontFamily: F.medium, fontSize: 14, color: '#fff' },
  hintText: { fontFamily: F.regular, fontSize: 14, color: '#fff' },
  hintTextSub: { fontSize: 13, color: '#d8d4cc' },
  hintCancel: { height: 36, paddingHorizontal: 12, justifyContent: 'center', borderRadius: 4 },
  hintCancelText: { fontFamily: F.medium, fontSize: 14, color: '#d8d4cc' },
  // A layer with no height whose bottom edge rides on the card; what's in it stands on that edge.
  strip: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 0,
    height: STRIP_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: R.card,
    borderWidth: 1,
    borderColor: C.line2,
    overflow: 'hidden',
    elevation: 4,
  },
  stripBtn: { height: '100%', flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10 },
  stripLine: { borderLeftWidth: 1, borderLeftColor: C.line },
  stripText: { fontFamily: F.regular, fontSize: 14, color: C.ink },
  // Circuit time keeps one width (four digits), so nothing beside it shifts as it counts.
  clock: {
    flex: 1,
    textAlign: 'right',
    paddingHorizontal: 6,
    fontFamily: F.mono,
    fontSize: 13,
    color: C.ink2,
    fontVariant: ['tabular-nums'],
  },
  clockBehind: { color: '#a8520f' },
  speeds: {
    position: 'absolute',
    right: 12,
    bottom: STRIP_HEIGHT + 8,
    width: 200,
    backgroundColor: C.card,
    borderRadius: R.card,
    borderWidth: 1,
    borderColor: C.line2,
    overflow: 'hidden',
    elevation: 8,
  },
  speedRow: {
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
  speedLine: { borderTopWidth: 1, borderTopColor: C.line },
  // As tall as the desk, not a line at the bottom of it: Android also gives the desk any touch on a button that
  // hangs out of its box, and the desk then let go of the part before Delete could delete it.
  ride: { position: 'absolute', left: 0, right: 0, top: 0 },
  pills: { position: 'absolute', left: 12, bottom: 0, flexDirection: 'row', gap: 8 },
  // Over the hint, or beside it on a phone on its side, where they'd cover the whole desk.
  cardWarn: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  cardWarnText: { flex: 1, fontFamily: F.regular, fontSize: 13, lineHeight: 17, color: C.bad },
  colours: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 0,
    padding: 8,
    borderRadius: R.card,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.card,
    elevation: 6,
  },
  swatches: { flexDirection: 'row', justifyContent: 'space-between' },
  hideWires: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 10,
    paddingBottom: 2,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  hideWiresText: { fontFamily: F.regular, fontSize: 15, color: C.ink },
  swatchBox: {
    width: 36,
    height: 36,
    borderRadius: R.control,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatch: { width: 20, height: 20, borderRadius: 3, borderWidth: 1, borderColor: C.line2 },
  tools: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    backgroundColor: C.bar,
    borderTopWidth: 1,
    borderTopColor: C.line,
    elevation: 16,
  },
  tool: { flex: 1, height: TOOLS_HEIGHT, alignItems: 'center', justifyContent: 'center' },
  frameBar: { alignItems: 'center', gap: 8, paddingHorizontal: 16 },
  frameText: { flex: 1, fontFamily: F.regular, fontSize: 13, lineHeight: 18, color: C.ink2 },
  frameBtn: {
    height: 40,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    overflow: 'hidden',
  },
  frameUse: { backgroundColor: C.ink, borderColor: C.ink },
  frameBtnText: { fontFamily: F.medium, fontSize: 14, color: C.ink },
  toolInner: {
    width: '86%',
    height: TOOLS_HEIGHT - 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  // A soft tint, not a black block: the tool is on, the desk is still what's looked at.
  // The tint is always there, rounded from the start, and only shows when the tool is on: Android drops
  // the rounding of a view whose background colour is added after it was first drawn.
  toolTint: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: 12,
    backgroundColor: C.press,
    opacity: 0,
  },
  toolOn: { opacity: 1 },
  toolText: { fontFamily: F.regular, fontSize: 12, color: C.ink2 },
  sheetTitle: { fontFamily: F.medium, fontSize: 16, color: C.ink, paddingHorizontal: 16, paddingBottom: 10 },
  partHead: {
    fontFamily: F.medium,
    fontSize: 13,
    color: C.ink3,
    paddingHorizontal: 8,
    paddingTop: 14,
    paddingBottom: 6,
  },
  tileRow: { flexDirection: 'row' },
  tile: {
    flex: 1,
    margin: 4,
    minHeight: 68,
    padding: 10,
    borderRadius: R.control,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    overflow: 'hidden',
  },
  tileName: { fontFamily: F.medium, fontSize: 14, color: C.ink, textAlign: 'center' },
  tileSub: { fontFamily: F.regular, fontSize: 12, color: C.ink3, textAlign: 'center' },
  cardHead: { paddingHorizontal: 16, paddingBottom: 6, minHeight: 34, justifyContent: 'center' },
  cardTitleRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  cardTitle: { flexShrink: 1, fontFamily: F.medium, fontSize: 16, color: C.ink },
  cardRef: { fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  cardReading: {
    marginLeft: 'auto',
    paddingLeft: 12,
    fontFamily: F.mono,
    fontSize: 14,
    color: C.ink2,
    fontVariant: ['tabular-nums'],
  },
  cardSub: { fontFamily: F.regular, fontSize: 13, color: C.ink3, marginTop: 1 },
  // A setting: its name on the left, the choices beside it, scrolling sideways when they don't fit.
  option: {
    height: OPTION_ROW,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  optionLabel: { width: 92, flexShrink: 0, fontFamily: F.regular, fontSize: 13, color: C.ink2, paddingLeft: 16 },
  said: { flex: 1, fontFamily: F.regular, fontSize: 13, color: C.ink },
  optionChoices: { gap: 6, paddingRight: 16, alignItems: 'center' },
  rail: {
    position: 'absolute',
    right: 10,
    bottom: 0,
    backgroundColor: C.card,
    borderRadius: R.card,
    borderWidth: 1,
    borderColor: C.line2,
    overflow: 'hidden',
    elevation: 4,
  },
  railRow: { flexDirection: 'row' },
  railBtn: { width: RAIL_BUTTON, height: RAIL_BUTTON, alignItems: 'center', justifyContent: 'center' },
  railLine: { borderTopWidth: 1, borderTopColor: C.line },
  railLineRow: { borderLeftWidth: 1, borderLeftColor: C.line },
  pinsFold: {
    height: PINS_ROW,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: C.line,
  },
  pinsFoldText: { fontFamily: F.regular, fontSize: 14, color: C.ink },
  about: { paddingHorizontal: 16, paddingBottom: 12, gap: 10 },
  aboutText: { fontFamily: F.regular, fontSize: 14, lineHeight: 20, color: C.ink2 },
  datasheet: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', paddingVertical: 4 },
  datasheetText: { fontFamily: F.medium, fontSize: 14, color: C.ink },
  dip: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  dipSide: { flex: 1 },
  dipBody: { width: 52, borderWidth: 1.5, borderColor: C.ink, borderRadius: 3, alignItems: 'center' },
  dipNotch: {
    width: 14,
    height: 7,
    marginTop: -1.5,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderColor: C.ink,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    backgroundColor: C.card,
  },
  pinList: { paddingHorizontal: 16, paddingBottom: 12 },
  pin: { height: PIN_ROW, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 4, borderRadius: 4 },
  // The pin tapped: the same amber as its hole on the board.
  pinLit: { backgroundColor: '#fbefd2' },
  pinNum: { fontFamily: F.mono, fontSize: 11, color: C.ink3, minWidth: 16, textAlign: 'center' },
  pinName: { fontFamily: F.regular, fontSize: 13, color: C.ink, flexShrink: 1 },
  pinNameRow: { flexDirection: 'row', alignItems: 'center' },
  pinBar: { borderTopWidth: 1, borderTopColor: C.ink, marginTop: 1 },
});
