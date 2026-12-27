// A circuit's page: its picture, name, maker, description, tags and parts. Three kinds: the user's own
// (Edit, Share, Duplicate, Delete), a built-in example (Play, Remix), and one someone shared (Play, Remix,
// Like, Copy link, Report). A remix shows what it was remixed from. Opened from a list, ‹ and › at the end
// of the maker's line and a sideways swipe step through it (trail.ts).
import { useCallback, useEffect, useRef, useState } from 'react';
import { note } from '../dialog';
import { CommonActions } from '@react-navigation/native';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Reanimated, { useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { Press } from '../Press';
import { Overlay } from '../overlay';
import { takeGlance } from '../glance';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Screens } from '../../App';
import { getAccount, useAccount, idOf } from '../account';
import {
  circuitNow,
  duplicateCircuit,
  getCircuit,
  localOf,
  onCircuitsChange,
  pictureNow,
  readCircuit,
  readPicture,
  type CircuitInfo,
} from '../circuits';
import { getOriginal, getShared, getSharedInfo, keepMine, liked, setHidden, setLiked, sharedNow } from '../community';
import { fetchMore, nearEnd, stepTo, stepsFrom, type Stop } from '../trail';
import { askReport, confirmDelete, remixAndOpen, remixExample, type OpenDesk } from '../menus';
import { EXAMPLES, exampleParts, exampleBoardsNow, examplePartsNow, examplePicture, readExampleDoc } from '../examples';
import { saveCsvToFile } from '../files';
import { partsCsv } from '../csv';
import { PartPicture } from '../PartPicture';
import { autoTags, boardsOf, isChip, partTitle, type BoardCount, type PartCounts } from '../parts';
import { Icon, type IconName } from '../Px';
import { ShareSheet, VISIBILITY } from '../ShareSheet';
import { SchematicModal } from '../SchematicModal';
import { SignInSheet } from '../SignIn';
import { linkFor, pictureUrl, type RemoteCircuit } from '../supabase';
import { C, F } from '../theme';
import { ARRIVE, Button, Chip, FadeImage, IconButton, Person } from '../ui';
import { ago } from './Home';

interface Shown {
  name: string;
  description: string;
  tags: string[];
  parts: PartCounts;
  picture: string | null;
  /** The user's own circuit. */
  info: CircuitInfo | null;
  /** One someone shared. */
  remote: RemoteCircuit | null;
}

/** What it was remixed from: a small card, or "Original removed". */
interface From {
  name: string;
  by: string;
  picture: string | null;
  open: (() => void) | null;
}

const toast = (text: string): void => note(text);

/**
 * What can be shown without waiting: an example, one of the user's own once the list has been read, or a
 * shared circuit as Community last listed it. The page then reads the rest and anything newer.
 */
function shownNow(p: Screens['Circuit']): Shown | null {
  if (p.example !== undefined) {
    const e = EXAMPLES[p.example];
    const parts = examplePartsNow(p.example);
    if (!e || !parts) return null;
    const picture = examplePicture(p.example);
    return {
      name: e.name,
      description: '',
      tags: autoTags(parts),
      parts,
      picture,
      info: null,
      remote: null,
    };
  }
  if (p.id) {
    const info = circuitNow(p.id);
    if (!info) return null;
    return {
      name: info.name,
      description: info.description,
      tags: info.tags ?? autoTags(info.parts),
      parts: info.parts,
      picture: pictureNow(info.id) ?? null,
      info,
      remote: null,
    };
  }
  const r = p.remote ? sharedNow(p.remote) : null;
  if (!r) return null;
  return {
    name: r.title,
    description: r.description,
    tags: r.tags,
    parts: r.parts,
    picture: pictureUrl(r.picture_path, r.updated_at),
    info: null,
    remote: r,
  };
}

/** The boards, when they're known without reading the circuit (the parts are). */
function boardsNow(p: Screens['Circuit']): BoardCount[] {
  if (p.example !== undefined) return exampleBoardsNow(p.example) ?? [];
  if (p.id) return circuitNow(p.id)?.boards ?? [];
  const r = p.remote ? sharedNow(p.remote) : null;
  return r?.boards ? boardsOf({ boards: r.boards }) : [];
}

/** A neighbour's picture (and an example's parts), read ahead so a step to it shows at once. */
function warm(n: Stop): void {
  if (n.remote) {
    const r = sharedNow(n.remote);
    const url = r && pictureUrl(r.picture_path, r.updated_at);
    if (url) void Image.prefetch(url);
  } else if (n.id) void readPicture(n.id);
  else if (n.example !== undefined) {
    void exampleParts(n.example);
  }
}

/** ‹ and ›; the one with nowhere to go stays, greyed, so the other doesn't move. */
function Steps({ prev, next, go }: { prev: boolean; next: boolean; go: (dir: -1 | 1) => void }) {
  return (
    <View style={s.steps}>
      {([-1, 1] as const).map((d) => {
        const can = d < 0 ? prev : next;
        return (
          <Press
            key={d}
            style={[s.step, !can && s.stepOff]}
            disabled={!can}
            onPress={() => go(d)}
            accessibilityRole="button"
            accessibilityLabel={d < 0 ? 'Previous' : 'Next'}
            accessibilityState={{ disabled: !can }}
            android_ripple={{ color: C.press }}
          >
            <Icon name={d < 0 ? 'chevl' : 'chevr'} color={C.ink2} />
          </Press>
        );
      })}
    </View>
  );
}

export function Circuit({ navigation, route }: NativeStackScreenProps<Screens, 'Circuit'>) {
  const { id, example, remote: remoteId, code } = route.params;
  const insets = useSafeAreaInsets();
  const account = useAccount();
  const [c, setC] = useState<Shown | null>(() => shownNow(route.params));
  /** Its boards, first in Parts, once its document is at hand (a shared one's is fetched when needed). */
  const [boards, setBoards] = useState<BoardCount[]>(() => boardsNow(route.params));
  const [missing, setMissing] = useState(false);
  const [from, setFrom] = useState<From | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(() => c?.remote?.like_count ?? 0);
  const [more, setMore] = useState(false);
  const [glance] = useState(takeGlance);
  const [sharing, setSharing] = useState(false);
  const [doc, setDoc] = useState<unknown>(null);
  const [schematicOpen, setSchematicOpen] = useState(false);
  const [signIn, setSignIn] = useState<{ title: string; then: () => void } | null>(null);

  // Previous and next. Worked out again when the page is back in front: another list may have been
  // opened from it since (the maker's page, say).
  const [, setStepsSeen] = useState(0);
  useEffect(() => navigation.addListener('focus', () => setStepsSeen((n) => n + 1)), [navigation]);
  const here: Stop = { id, example, remote: remoteId };
  const steps = stepsFrom(here);
  // A step puts the next page on top and takes this one away once that has slid in. Replaced at once
  // instead, this page's insides went before its slide out ended, and it slid out as an empty square.
  // (A browser has no slide: there it's replaced.) A step taken while this page is still sliding in
  // waits for the slide to end.
  const settled = useRef(false);
  const waiting = useRef<-1 | 1 | null>(null);
  const step = (dir: -1 | 1): void =>
    void stepTo(here, dir).then((to) => {
      if (!to) return;
      if (Platform.OS === 'web') navigation.replace('Circuit', { ...to, dir });
      else navigation.push('Circuit', { ...to, dir, after: route.key });
    });
  const stepRef = useRef(step);
  stepRef.current = step;
  useEffect(() => {
    const settle = (): void => {
      if (settled.current) return;
      settled.current = true;
      const after = route.params.after;
      if (after)
        navigation.dispatch((state) => {
          const routes = state.routes.filter((r) => r.key !== after);
          return CommonActions.reset({ ...state, routes, index: routes.length - 1 });
        });
      const dir = waiting.current;
      waiting.current = null;
      if (dir) stepRef.current(dir);
    };
    // Not every slide reports its end (none is run without one, nor in a browser).
    const later = setTimeout(settle, route.params.dir === 0 ? 0 : 700);
    const off = navigation.addListener('transitionEnd', settle);
    return () => {
      clearTimeout(later);
      off();
    };
  }, [navigation, route.params.dir, route.params.after]);
  const go = (dir: -1 | 1): void => {
    if (settled.current) step(dir);
    else waiting.current = dir;
  };
  useEffect(() => {
    const now: Stop = { id, example, remote: remoteId };
    const st = stepsFrom(now);
    if (st.next) warm(st.next);
    if (st.prev) warm(st.prev);
    if (nearEnd(now)) void fetchMore().then(() => setStepsSeen((n) => n + 1));
  }, [id, example, remoteId]);

  // A sideways swipe steps between circuits using the same clean transition as ‹ and ›.
  // Not from the screen's edges: those are the phone's own back gesture.
  const { width } = useWindowDimensions();
  const fromEdge = useSharedValue(false);
  // Read when the swipe ends, which can be renders after the gesture was set up.
  const latest = useRef({ steps, go });
  latest.current = { steps, go };
  const swipe = useCallback((dir: -1 | 1): void => {
    const { steps: st, go: step } = latest.current;
    if (dir < 0 ? st.prev : st.next || st.more) step(dir);
  }, []);
  const pan = usePanGesture({
    enabled: steps.on,
    activeOffsetX: [-24, 24],
    failOffsetY: [-14, 14],
    onBegin: (e) => {
      'worklet';
      fromEdge.value = e.absoluteX < 24 || e.absoluteX > width - 24;
    },
    onDeactivate: (e) => {
      'worklet';
      if (!fromEdge.value && (Math.abs(e.translationX) > 60 || Math.abs(e.velocityX) > 600))
        scheduleOnRN(swipe, e.translationX < 0 ? 1 : -1);
    },
  });

  const originalOf = useCallback(
    async (
      remix: { name: string; by: string; remote?: string } | null,
      wasRemix: boolean,
      remoteOf?: string | null,
    ) => {
      if (remix?.by === 'Bredbord') {
        const index = EXAMPLES.findIndex((e) => e.name === remix.name);
        if (index >= 0)
          return setFrom({
            name: remix.name,
            by: 'Bredbord',
            picture: examplePicture(index),
            open: () => navigation.push('Circuit', { example: index }),
          });
      }
      const original = remix?.remote ?? remoteOf;
      const o = original ? await getOriginal(original).catch(() => null) : null;
      if (o)
        return setFrom({
          name: o.title,
          by: o.maker?.username ?? '',
          picture: pictureUrl(o.picture_path, o.updated_at),
          open: () => navigation.push('Circuit', { remote: o.id }),
        });
      setFrom(
        remix || wasRemix
          ? { name: remix?.name ?? 'Original removed', by: remix ? 'Original removed' : '', picture: null, open: null }
          : null,
      );
    },
    [navigation],
  );

  const load = useCallback(async () => {
    setDoc(null);
    if (example !== undefined) {
      const e = EXAMPLES[example];
      const parts = examplePartsNow(example) ?? (await exampleParts(example));
      setBoards(exampleBoardsNow(example) ?? []);
      setC({
        name: e.name,
        description: '',
        tags: autoTags(parts),
        parts,
        picture: examplePicture(example),
        info: null,
        remote: null,
      });
      const d = await readExampleDoc(example);
      setDoc(d);
      setBoards(boardsOf(d));
      return;
    }
    // One of the user's own, opened from Community, a profile or a link: the one on this phone, if it's here.
    const me = idOf(getAccount());
    // Somebody's shared circuit can be looked at even where the phone can't read its own.
    const here = !id && remoteId ? await localOf(remoteId).catch(() => null) : null;
    const localId = id ?? (here && here.remote?.owner === me ? here.id : undefined);
    if (!localId && (remoteId || code)) {
      // By id, the details only: the circuit itself is fetched when opened, remixed, or viewed as a schematic.
      const r = await (remoteId ? getSharedInfo(remoteId) : getShared({ code })).catch(() => null);
      if (!r) return setMissing(true);
      const mineHere = r.owner === me ? await localOf(r.id).catch(() => null) : null;
      if (mineHere) return navigation.replace('Circuit', { id: mineHere.id, remote: r.id, dir: 0 });
      setC({
        name: r.title,
        description: r.description,
        tags: r.tags,
        parts: r.parts,
        picture: pictureUrl(r.picture_path, r.updated_at),
        info: null,
        remote: r,
      });
      setDoc(r.doc ?? null);
      setBoards(boardsOf(r.doc ?? { boards: r.boards }));
      setLikes(r.like_count);
      setIsLiked(await liked(r.id));
      await originalOf(null, r.is_remix, r.remix_of);
      return;
    }
    const info = localId ? await getCircuit(localId) : null;
    if (!info) return navigation.goBack();
    setC({
      name: info.name,
      description: info.description,
      tags: info.tags ?? autoTags(info.parts),
      parts: info.parts,
      picture: pictureNow(info.id) ?? (await readPicture(info.id)),
      info,
      remote: null,
    });
    if (info.boards) setBoards(info.boards);
    const d = await readCircuit(info.id);
    setDoc(d);
    setBoards(boardsOf(d));
    await originalOf(info.remixOf, !!info.remixOf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, example, remoteId, code, navigation, originalOf, idOf(account)]);

  useEffect(() => {
    // The phone couldn't read its list of circuits.
    load().catch(() => navigation.goBack());
    return onCircuitsChange(() => void load());
  }, [load]);

  // Signed in or out: likes are per person.
  useEffect(() => {
    if (c?.remote) void liked(c.remote.id).then(setIsLiked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account.session]);

  if (missing)
    return (
      <View style={[s.screen, { paddingTop: insets.top }]}>
        <View style={s.top}>
          <IconButton icon="chevl" label="Back" onPress={() => navigation.goBack()} />
          <View style={{ flex: 1 }} />
          {steps.on && <Steps prev={!!steps.prev} next={!!steps.next || steps.more} go={go} />}
        </View>
        <Text style={s.note}>This circuit isn’t there any more, or isn’t shared</Text>
      </View>
    );
  // Till the rest is read, the picture and name from the card that was tapped.
  if (!c)
    return (
      <View style={[s.screen, { paddingTop: insets.top }]}>
        <View style={s.top}>
          <IconButton icon="chevl" label="Back" onPress={() => navigation.goBack()} />
        </View>
        {glance && (
          <View style={{ paddingHorizontal: 16 }}>
            <View style={s.pic}>
              {glance.picture && <Image source={{ uri: glance.picture }} style={s.picImage} fadeDuration={0} />}
            </View>
            <Text style={s.h2}>{glance.title}</Text>
          </View>
        )}
      </View>
    );
  const own = c.info;
  const shared = c.remote;
  const mine = !!shared && shared.owner === idOf(account);

  /** Runs `then` once signed in with a name, asking first if need be. */
  const withAccount = (title: string, then: () => void): void => {
    if (account.profile) then();
    else setSignIn({ title, then });
  };

  /** One of the user's own that isn't on this phone: kept here, then opened in `next`. */
  const keepThen = async (next: (info: CircuitInfo) => void): Promise<void> => {
    if (!shared) return;
    try {
      const info = await keepMine(shared);
      navigation.replace('Circuit', { id: info.id });
      next(info);
    } catch (e) {
      toast(e instanceof Error ? e.message : 'It couldn’t be opened');
    }
  };

  const editDetails = (): void =>
    void (own
      ? navigation.navigate('Edit', { id: own.id })
      : keepThen((info) => navigation.navigate('Edit', { id: info.id })));

  const edit = (): void =>
    void (own
      ? navigation.navigate('Workbench', { id: own.id, name: own.name })
      : keepThen((info) => navigation.navigate('Workbench', { id: info.id, name: info.name })));

  const openDesk: OpenDesk = (to) => navigation.navigate('Workbench', to);
  const remix = async (): Promise<void> => {
    if (shared) await remixAndOpen(shared, openDesk);
    else if (example !== undefined) await remixExample(example, openDesk);
  };
  /** Not for the user's own: those are edited. */
  const canPlay = !own && !mine;
  const play = (): void =>
    openDesk({ name: c.name, play: true, ...(shared ? { code: shared.link_code } : { example }) });

  const like = (): void =>
    withAccount('Sign in to like this', async () => {
      if (!shared) return;
      const on = !isLiked;
      setIsLiked(on);
      setLikes((n) => n + (on ? 1 : -1));
      try {
        await setLiked(shared.id, on);
      } catch {
        setIsLiked(!on);
        setLikes((n) => n + (on ? -1 : 1));
        toast('That didn’t work. Try again');
      }
    });

  const copyShared = async (): Promise<void> => {
    if (!shared) return;
    await Clipboard.setStringAsync(linkFor(shared.link_code));
    toast(shared.visibility === 'public' ? 'Public link copied' : 'Private link copied');
  };

  const ensureDoc = async (): Promise<unknown | null> => {
    if (doc) return doc;
    let loaded: unknown = null;
    if (own) loaded = await readCircuit(own.id);
    else if (shared) loaded = (await getShared({ id: shared.id }))?.doc ?? null;
    else if (example !== undefined) loaded = await readExampleDoc(example);
    if (loaded) {
      setDoc(loaded);
      setBoards(boardsOf(loaded));
    }
    return loaded;
  };

  const openSchematic = async (): Promise<void> => {
    try {
      const loaded = await ensureDoc();
      if (!loaded)
        return toast(example !== undefined ? 'Open it on the desk once first' : 'Couldn’t get the schematic');
      setSchematicOpen(true);
    } catch {
      toast('Couldn’t get the schematic. Try again');
    }
  };

  const downloadCsv = async (): Promise<void> => {
    try {
      const loaded = await ensureDoc();
      if (!loaded)
        return toast(example !== undefined ? 'Open it on the desk once first' : 'Couldn’t get the parts list');
      const saved = await saveCsvToFile(c.name, partsCsv(loaded));
      if (saved) toast(`Saved ${saved}`);
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Couldn’t save CSV');
    }
  };

  const reportIt = (): void => {
    if (shared) askReport(shared.id, (title, then) => setSignIn({ title, then }));
  };

  const parts = Object.entries(c.parts).sort(([a], [b]) => {
    const order = (x: string): number => (isChip(x) ? 0 : 1);
    return order(a) - order(b) || c.parts[b] - c.parts[a];
  });
  const allParts = [
    ...boards.map((b) => ({ key: `board ${b.name}`, picture: b.picture, name: b.name, count: b.count })),
    ...parts.map(([part, count]) => ({ key: part, picture: part, name: partTitle(part), count })),
  ];
  // On a narrow phone, somebody else's has more buttons than fit in a row at their usual size.
  const tight = canPlay && !!shared && width < 400;
  const small = tight && { width: 44 };
  // Two to a row even in a phone's browser, which is narrower than the app (360 against 411).
  const partCols = Math.max(1, Math.floor((width - 32 + 8) / (150 + 8)));
  const colGap = 8;
  // A pixel spare: a phone's browser works in fractions of a pixel, and two that filled the row exactly
  // came out a hair too wide, so the second wrapped.
  const partWidth = partCols > 1 ? Math.floor((width - 33 - colGap * (partCols - 1)) / partCols) : undefined;

  const menu: { label: string; icon: IconName; bad?: boolean; run: () => void }[] = own
    ? [
        {
          label: 'Duplicate',
          icon: 'duplicate',
          run: () =>
            void duplicateCircuit(own.id).then((copy) => copy && navigation.replace('Circuit', { id: copy.id })),
        },
        {
          label: 'Delete',
          icon: 'trash',
          bad: true,
          run: () => confirmDelete(own, () => navigation.goBack()),
        },
      ]
    : shared && !mine
      ? [
          { label: 'Report', icon: 'warn', bad: true, run: reportIt },
          ...(account.profile?.is_admin
            ? [
                {
                  label: 'Hide (admin)',
                  icon: 'close' as IconName,
                  run: () =>
                    void setHidden(shared.id, true)
                      .then(() => toast('Hidden'))
                      .catch(() => toast('That didn’t work')),
                },
              ]
            : []),
        ]
      : [];

  return (
    <View style={[s.screen, { paddingTop: insets.top }]}>
      <View style={s.top}>
        <IconButton icon="chevl" label="Back" onPress={() => navigation.goBack()} />
        <View style={{ flex: 1 }} />
        {(own || mine) && <IconButton icon="pencil" label="Details" onPress={editDetails} />}
        {menu.length > 0 && <IconButton icon="more" label="More" onPress={() => setMore(true)} />}
      </View>
      <GestureDetector gesture={pan}>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: insets.bottom + 32 }}>
            <Pressable
              style={s.pic}
              disabled={!canPlay}
              onPress={play}
              accessible={canPlay}
              accessibilityRole={canPlay ? 'button' : undefined}
              accessibilityLabel={canPlay ? 'Play' : undefined}
            >
              {c.picture && <FadeImage uri={c.picture} style={s.picImage} />}
            </Pressable>
            <Text style={s.h2}>{c.name}</Text>

            <View style={s.byline}>
              {own ? (
                <View style={s.maker}>
                  <Icon name={VISIBILITY[own.visibility].icon} color={C.ink2} />
                  <View>
                    <Text style={s.makerName}>{VISIBILITY[own.visibility].label}</Text>
                    <Text style={s.makerSub}>Changed {ago(own.changed)}</Text>
                  </View>
                </View>
              ) : shared ? (
                <Pressable
                  style={s.maker}
                  disabled={!shared.maker}
                  onPress={() => shared.maker && navigation.push('Profile', { username: shared.maker.username })}
                >
                  <Person part={shared.maker?.picture ?? 'NE555'} size={36} />
                  <View>
                    <Text style={s.makerName}>{shared.maker?.username ?? ''}</Text>
                    <Text style={s.makerSub}>Shared {ago(new Date(shared.created_at).getTime())}</Text>
                  </View>
                </Pressable>
              ) : (
                <View style={s.maker}>
                  <Person part="NE555" size={36} />
                  <Text style={s.makerName}>From Bredbord</Text>
                </View>
              )}
              {steps.on && <Steps prev={!!steps.prev} next={!!steps.next || steps.more} go={go} />}
            </View>

            <View style={[s.actions, tight && { gap: 6 }]}>
              {!canPlay ? (
                <>
                  <Button label="Edit" icon="edit" main onPress={edit} />
                  {own && (
                    <Button label="Share" icon="share" style={{ minWidth: 96 }} onPress={() => setSharing(true)} />
                  )}
                </>
              ) : (
                <>
                  <Button label="Play" icon="play" main style={tight && { paddingHorizontal: 16 }} onPress={play} />
                  <Button
                    label="Remix"
                    icon={tight ? undefined : 'remix'}
                    style={{ minWidth: tight ? 72 : 88 }}
                    onPress={() => void remix()}
                  />
                </>
              )}
              <Button icon="schematic" a11y="Schematic" style={small} onPress={() => void openSchematic()} />
              {shared && (
                <>
                  <Button icon="link" a11y="Copy link" style={small} onPress={() => void copyShared()} />
                  <Button
                    icon={isLiked ? 'heartf' : 'heart'}
                    a11y={isLiked ? 'Liked' : 'Like'}
                    style={small}
                    onPress={like}
                  />
                </>
              )}
            </View>

            {!!c.description && <Text style={s.about}>{c.description}</Text>}
            {c.tags.length > 0 && (
              <View style={s.tags}>
                {c.tags.map((t) => (
                  <Chip key={t} label={t} />
                ))}
              </View>
            )}

            {parts.length + boards.length > 0 && (
              <>
                <View style={s.secRow}>
                  <Text style={s.secTitle}>Parts</Text>
                  <Pressable
                    style={s.csvBtn}
                    onPress={() => void downloadCsv()}
                    accessibilityRole="button"
                    accessibilityLabel="Download parts CSV"
                    android_ripple={{ color: C.press, borderless: true, radius: 20 }}
                  >
                    <Icon name="save" color={C.ink3} size={1.5} />
                  </Pressable>
                </View>
                <View style={s.parts}>
                  {allParts.map((item) => (
                    <View key={item.key} style={[s.part, partWidth ? { width: partWidth } : { width: '100%' }]}>
                      <PartPicture id={item.picture} width={44} />
                      <Text style={s.partName} numberOfLines={2}>
                        {item.name}
                      </Text>
                      <Text style={s.partCount}>
                        ×{'\u00a0'}
                        {item.count}
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            {shared && (
              <Text style={s.sec}>
                {likes === 1 ? 'Liked by 1 person' : `Liked by ${likes} people`}
                {shared.remix_count > 0
                  ? `, remixed ${shared.remix_count === 1 ? 'once' : `${shared.remix_count} times`}`
                  : ''}
              </Text>
            )}

            {from && (
              <Reanimated.View entering={ARRIVE}>
                <Text style={s.sec}>Remixed from</Text>
                <Press
                  style={s.mini}
                  disabled={!from.open}
                  onPress={() => from.open?.()}
                  android_ripple={{ color: C.press }}
                >
                  <View style={s.miniPic}>{from.picture && <FadeImage uri={from.picture} style={s.picImage} />}</View>
                  <View style={{ flex: 1 }}>
                    <Text style={s.miniName} numberOfLines={1}>
                      {from.name}
                    </Text>
                    {!!from.by && <Text style={s.makerSub}>{from.by}</Text>}
                  </View>
                </Press>
              </Reanimated.View>
            )}
          </ScrollView>
        </View>
      </GestureDetector>

      {/* Drawn in the app's own layer: a Modal is a window of its own, which turned the status bar's icons white. */}
      {more && (
        <Overlay onBack={() => setMore(false)}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setMore(false)} />
          <View style={[s.menu, { top: insets.top + 48 }]}>
            {menu.map((m, i) => (
              <Press
                key={m.label}
                style={[s.menuRow, i > 0 && s.menuLine]}
                android_ripple={{ color: C.press }}
                onPress={() => {
                  setMore(false);
                  m.run();
                }}
              >
                <Text style={[s.menuText, m.bad && { color: C.bad }]}>{m.label}</Text>
                <Icon name={m.icon} color={m.bad ? C.bad : C.ink2} />
              </Press>
            ))}
          </View>
        </Overlay>
      )}
      <ShareSheet id={own?.id ?? null} open={sharing} onClose={() => setSharing(false)} />
      <SchematicModal open={schematicOpen} doc={doc} title={c.name} onClose={() => setSchematicOpen(false)} />
      <SignInSheet
        open={!!signIn}
        title={signIn?.title ?? ''}
        onClose={() => setSignIn(null)}
        onDone={() => signIn?.then()}
      />
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bar },
  top: { height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4 },
  note: { fontFamily: F.regular, fontSize: 15, color: C.ink3, padding: 24, textAlign: 'center' },
  pic: {
    aspectRatio: 4 / 3,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: C.desk,
    borderWidth: 1,
    borderColor: C.line,
  },
  picImage: { width: '100%', height: '100%' },
  h2: { fontFamily: F.medium, fontSize: 24, lineHeight: 29, color: C.ink, marginTop: 16 },
  byline: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
  maker: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  steps: { flexDirection: 'row', gap: 6 },
  step: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.line2,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stepOff: { opacity: 0.35 },
  makerName: { fontFamily: F.regular, fontSize: 15, color: C.ink2 },
  makerSub: { fontFamily: F.regular, fontSize: 13, color: C.ink3 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  about: { fontFamily: F.regular, fontSize: 15, lineHeight: 21, color: C.ink2, marginTop: 16 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  sec: { fontFamily: F.medium, fontSize: 13, color: C.ink3, marginTop: 24, marginBottom: 8 },
  secRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 4,
  },
  secTitle: { fontFamily: F.medium, fontSize: 13, color: C.ink3 },
  csvBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  parts: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  part: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 42,
    backgroundColor: C.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: C.line,
    paddingLeft: 4,
    paddingRight: 10,
    paddingVertical: 4,
  },
  partName: { flex: 1, fontFamily: F.regular, fontSize: 13.5, lineHeight: 17, color: C.ink },
  partCount: { fontFamily: F.regular, fontSize: 13.5, color: C.ink3 },
  mini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 6,
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
    overflow: 'hidden',
  },
  miniPic: { width: 96, aspectRatio: 4 / 3, borderRadius: 8, overflow: 'hidden', backgroundColor: C.desk },
  miniName: { fontFamily: F.medium, fontSize: 15, color: C.ink },
  menu: {
    position: 'absolute',
    right: 12,
    width: 200,
    backgroundColor: C.card,
    borderRadius: 12,
    elevation: 12,
    overflow: 'hidden',
  },
  menuRow: {
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuLine: { borderTopWidth: 1, borderTopColor: C.line },
  menuText: { fontFamily: F.regular, fontSize: 15, color: C.ink },
});
