// What a card's long-press menu offers, wherever the card is: one of the user's own (Edit, Edit details,
// Share, Duplicate, Delete), a deleted one (Restore, Delete forever) or one someone shared (Remix, Copy
// link, Report).

import * as Clipboard from 'expo-clipboard';
import { alert, note } from './dialog';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { Screens } from '../App';
import { getAccount } from './account';
import {
  BIN_DAYS,
  deleteForever,
  duplicateCircuit,
  localOf,
  restoreCircuit,
  type CircuitInfo,
} from './circuits';
import { syncNow } from './sync';
import { keepMine, remixShared, removeCircuit, report } from './community';
import { linkFor, type RemoteCircuit } from './supabase';
import type { MenuItem } from './ui';

/** Any screen's navigation: only going to another screen is needed. */
type Nav = Pick<NativeStackNavigationProp<Screens>, 'navigate'>;
/** Asks the person to sign in, then runs `then`. */
export type AskSignIn = (title: string, then: () => void) => void;

const toast = (text: string): void => note(text);

export function confirmDelete(info: CircuitInfo, done?: () => void): void {
  alert(
    `Delete ${info.name}?`,
    `It stays in Deleted, in My circuits, for ${BIN_DAYS} days${
      info.remote && info.visibility !== 'me' ? '. Its link stops working now, and likes don’t come back with it.' : '.'
    }`,
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          void removeCircuit(info.id)
            .then(() => {
              toast('Moved to Deleted');
              done?.();
            })
            .catch(() => toast('It couldn’t be taken offline. Try again when you’re online')),
      },
    ],
  );
}

/** A deleted circuit: back to My circuits, or gone for good. */
export function binMenu(info: CircuitInfo): MenuItem[] {
  return [
    { label: 'Restore', icon: 'undo', onPress: () => void restore(info) },
    { label: 'Delete forever', icon: 'trash', bad: true, onPress: () => askForever(info) },
  ];
}

async function restore(info: CircuitInfo): Promise<void> {
  await restoreCircuit(info.id);
  toast(`“${info.name}” is back in My circuits`);
  void syncNow();
}

export function askForever(info: CircuitInfo): void {
  alert(`Delete ${info.name} forever?`, 'It can’t be brought back.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete forever', style: 'destructive', onPress: () => void deleteForever(info.id) },
  ]);
}

/** A tap on a deleted circuit's card. */
export function askRestore(info: CircuitInfo): void {
  alert(info.name, 'Back to My circuits, as a private circuit?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete forever', style: 'destructive', onPress: () => askForever(info) },
    { text: 'Restore', onPress: () => void restore(info) },
  ]);
}

/** Opens the Share sheet for one of the user's circuits. */
export type OpenShare = (info: CircuitInfo) => void;

export function mineMenu(info: CircuitInfo, nav: Nav, share: OpenShare): MenuItem[] {
  return [
    { label: 'Edit', icon: 'edit', onPress: () => nav.navigate('Workbench', { id: info.id, name: info.name }) },
    { label: 'Edit details', icon: 'pencil', onPress: () => nav.navigate('Edit', { id: info.id }) },
    { label: 'Share', icon: 'share', onPress: () => share(info) },
    { label: 'Duplicate', icon: 'duplicate', onPress: () => void duplicateCircuit(info.id) },
    { label: 'Delete', icon: 'trash', bad: true, onPress: () => confirmDelete(info) },
  ];
}

/** Signs in first if need be, then asks why. */
export function askReport(circuitId: string, signIn: AskSignIn): void {
  const ask = (): void => {
    const send = (reason: string) => () =>
      void report({ circuit: circuitId }, reason)
        .then(() => toast('Reported. Thank you'))
        .catch(() => toast('That didn’t work. Try again'));
    alert('Report this circuit?', undefined, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'It’s spam', onPress: send('spam') },
      { text: 'It’s offensive', onPress: send('offensive') },
    ]);
  };
  if (getAccount().profile) ask();
  else signIn('Sign in to report this', ask);
}

async function openAndNavigate(load: () => Promise<CircuitInfo>, nav: Nav): Promise<void> {
  try {
    const info = await load();
    nav.navigate('Workbench', { id: info.id, name: info.name });
  } catch (e) {
    toast(e instanceof Error ? e.message : 'It couldn’t be opened');
  }
}

export const remixAndOpen = (r: RemoteCircuit, nav: Nav): Promise<void> =>
  openAndNavigate(() => remixShared(r), nav);

/** A shared circuit's card: the user's own gets their own menu (when it's on this phone). */
export async function sharedMenu(r: RemoteCircuit, nav: Nav, signIn: AskSignIn, share: OpenShare): Promise<MenuItem[]> {
  const mine = r.owner === getAccount().session?.user.id;
  const here = mine ? await localOf(r.id) : null;
  if (here) return mineMenu(here, nav, share);
  const copy: MenuItem = {
    label: 'Copy link',
    icon: 'link',
    onPress: () =>
      void Clipboard.setStringAsync(linkFor(r.link_code)).then(() =>
        toast(r.visibility === 'public' ? 'Public link copied' : 'Private link copied'),
      ),
  };
  if (mine)
    return [
      { label: 'Edit', icon: 'edit', onPress: () => void openAndNavigate(() => keepMine(r), nav) },
      copy,
    ];
  return [
    { label: 'Remix', icon: 'remix', onPress: () => void remixAndOpen(r, nav) },
    copy,
    { label: 'Report', icon: 'warn', bad: true, onPress: () => askReport(r.id, signIn) },
  ];
}
