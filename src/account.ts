// Signing in and the person's profile. Optional: everything on the phone works without it. Needed to
// put circuits online, like and report.
import { useEffect, useState } from 'react';
import { isAuthRetryableFetchError, type Session } from '@supabase/supabase-js';
import AsyncStorage from './storage';
import { supabase, type Profile } from './supabase';

/** The pictures people can have: parts, as on the website's parts panel. Kept in step with the database. */
export const PICTURES = [
  'led-red',
  'led-green',
  'led-yellow',
  'led-blue',
  'led-white',
  'NE555',
  'resistor',
  'cap-ceramic',
  'cap-electrolytic',
  'pot',
  'button',
  'slide-switch',
  '7seg-cc',
  'nano',
  'W65C02S',
] as const;

export const randomPicture = (not?: string): string => {
  const choices = PICTURES.filter((p) => p !== not);
  return choices[Math.floor(Math.random() * choices.length)];
};

export interface Account {
  /** False until the saved sign-in has been read, and while it can't be (offline, and too old to use as it is). */
  ready: boolean;
  session: Session | null;
  /** Null when signed out, or signed in but no name picked yet. Until `ready`, the person last signed in. */
  profile: Profile | null;
}

let current: Account = { ready: !supabase, session: null, profile: null };
const listeners = new Set<(a: Account) => void>();
const tell = (a: Account): void => {
  current = a;
  if (a.ready) keepProfile(a.session ? a.profile : null);
  listeners.forEach((fn) => fn(a));
};

/** Whose account it is, from the start: known from the kept profile before the sign-in has been read. */
export const idOf = (a: Account): string | undefined => a.session?.user.id ?? a.profile?.id;

// The profile as last seen, kept on the phone, so the app opens signed in, with the person's circuits,
// while the saved sign-in and the profile are read again (or can't be, offline).
const PROFILE_KEY = 'profile';
let kept: Profile | null = null;
function keepProfile(p: Profile | null): void {
  kept = p;
  void keptRead
    .then(() => (p ? AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(p)) : AsyncStorage.removeItem(PROFILE_KEY)))
    .catch(() => undefined);
}
const keptRead: Promise<void> = AsyncStorage.getItem(PROFILE_KEY)
  .then((raw) => {
    const p = JSON.parse(raw ?? 'null') as Profile | null;
    if (!supabase || current.ready || !p || typeof p.id !== 'string' || typeof p.username !== 'string') return;
    kept = p;
    tell({ ready: false, session: null, profile: p });
  })
  .catch(() => undefined);

async function loadProfile(session: Session | null): Promise<Profile | null> {
  if (!supabase || !session) return null;
  const uid = session.user.id;
  // A failed read isn't "no name yet": taking it as that would ask the person to pick a name again.
  const known = (): Profile | null => (current.profile?.id === uid ? current.profile : kept?.id === uid ? kept : null);
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, username, picture, is_admin, created_at')
      .eq('id', uid)
      .maybeSingle();
    return error ? known() : ((data as Profile | null) ?? null);
  } catch {
    return known();
  }
}

if (supabase) {
  // Each change of the sign-in reads the profile again; only the newest answer is told, so a slow read
  // that started earlier can't put back an older state.
  let asked = 0;
  const follow = async (session: Session | null): Promise<void> => {
    const n = ++asked;
    const profile = await loadProfile(session);
    if (n === asked) tell({ ready: true, session, profile });
  };
  void supabase.auth.getSession().then(async ({ data, error }) => {
    await keptRead;
    if (asked) return;
    // Offline with a sign-in that has to be renewed: that isn't signed out. The person stays as last
    // seen, and Supabase says when it has renewed it.
    if (!data.session && isAuthRetryableFetchError(error) && kept) return;
    void follow(data.session);
  });
  supabase.auth.onAuthStateChange((event, session) => {
    // The first one says the same as getSession above, but not that it couldn't tell.
    if (event === 'INITIAL_SESSION') return;
    // Run outside the auth callback: Supabase asks that no other calls are awaited inside it.
    setTimeout(() => void follow(session), 0);
  });
}

export const getAccount = (): Account => current;

/** Calls `fn` whenever the sign-in or the profile changes. */
export function onAccountChange(fn: (a: Account) => void): () => void {
  listeners.add(fn);
  return () => void listeners.delete(fn);
}

export function useAccount(): Account {
  const [a, set] = useState(current);
  useEffect(() => {
    listeners.add(set);
    set(current);
    return () => void listeners.delete(set);
  }, []);
  return a;
}

/** Read the profile again after it changed. */
export async function refreshProfile(): Promise<void> {
  tell({ ...current, profile: await loadProfile(current.session) });
}

const need = () => {
  if (!supabase) throw new Error('The community isn’t set up in this build');
  return supabase;
};

// Sign-in is Google only, with Android's own account picker (@react-native-google-signin): Google
// hands the app an ID token and Supabase trades it for a session, so nobody sees a Supabase address.
// The native module is loaded only when it's used, so a build without it (or without the client ID)
// still runs, signed out.
const WEB_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

/** Whether this build can sign anyone in. */
export const canSignIn = !!supabase && !!WEB_CLIENT_ID;

type GoogleModule = typeof import('@react-native-google-signin/google-signin');
let google: Promise<GoogleModule> | null = null;
function loadGoogle(): Promise<GoogleModule> {
  if (!WEB_CLIENT_ID) return Promise.reject(new Error('Signing in isn’t set up in this build'));
  google ??= import('@react-native-google-signin/google-signin')
    .then((mod) => {
      // The web client's ID: Google puts it in the ID token, and Supabase checks it there.
      mod.GoogleSignin.configure({ webClientId: WEB_CLIENT_ID });
      return mod;
    })
    .catch(() => {
      google = null;
      throw new Error('Signing in isn’t set up in this build');
    });
  return google;
}

/** Signs in with Google; true when it worked, false when the person backed out. */
export async function signInWithGoogle(): Promise<boolean> {
  const sb = need();
  const { GoogleSignin, isErrorWithCode, isSuccessResponse, statusCodes } = await loadGoogle();
  try {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const result = await GoogleSignin.signIn();
    if (!isSuccessResponse(result)) return false;
    const token = result.data.idToken;
    if (!token) throw new Error('Google didn’t sign you in. Try again');
    const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token });
    if (error) throw error;
    return true;
  } catch (e) {
    if (isErrorWithCode(e)) {
      if (e.code === statusCodes.IN_PROGRESS) return false;
      if (e.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE)
        throw new Error('Google Play services aren’t available on this phone');
      throw new Error('Google didn’t sign you in. Check your connection and try again');
    }
    throw e instanceof Error ? e : new Error('Google didn’t sign you in. Try again');
  }
}

/** Forgets the Google account picked, so the next sign-in asks which one again. */
async function forgetGoogle(revoke: boolean): Promise<void> {
  try {
    const { GoogleSignin } = await loadGoogle();
    if (revoke) await GoogleSignin.revokeAccess();
    await GoogleSignin.signOut();
  } catch {
    // Not signed in with Google on this phone, or not set up: nothing to forget.
  }
}

/** Names are plain lower-case letters, digits and underscores, 3 to 20 long (as the database checks). */
export const cleanName = (name: string): string => typingName(name).trim();
/** While typing: lower case and one space between words, a space at the end kept so the next word can follow. */
export const typingName = (name: string): string => name.toLowerCase().replace(/\s+/g, ' ').replace(/^ /, '');
export const nameProblem = (name: string): string | null =>
  name.length >= 3 && name.length <= 20 && /^[a-z0-9_]+( [a-z0-9_]+)*$/.test(name)
    ? null
    : 'Use 3 to 20 letters, numbers, spaces or _';

/** The first time: a name, and a part picture at random. */
export async function createProfile(name: string): Promise<void> {
  const sb = need();
  const id = current.session?.user.id;
  if (!id) throw new Error('Sign in first');
  const { error } = await sb.from('profiles').insert({ id, username: cleanName(name), picture: randomPicture() });
  if (error) throw error.code === '23505' ? new Error('That name is taken') : error;
  await refreshProfile();
}

export async function changeName(name: string): Promise<void> {
  const id = current.session?.user.id;
  if (!id) throw new Error('Sign in first');
  const { error } = await need()
    .from('profiles')
    .update({ username: cleanName(name) })
    .eq('id', id);
  if (error) throw error.code === '23505' ? new Error('That name is taken') : error;
  await refreshProfile();
}

/** One of PICTURES, picked by the person. Shows at once; saved in the background, and put back if that fails. */
export async function setPicture(picture: string): Promise<void> {
  const id = idOf(current);
  const before = current.profile;
  if (!id || !before || picture === before.picture) return;
  tell({ ...current, profile: { ...before, picture } });
  const { error } = await need().from('profiles').update({ picture }).eq('id', id);
  if (error) {
    if (current.profile?.picture === picture)
      tell({ ...current, profile: { ...current.profile, picture: before.picture } });
    throw error;
  }
}

export async function signOut(): Promise<void> {
  await need().auth.signOut();
  await forgetGoogle(false);
}

/** Removes the account and everything it shared (supabase/functions/delete-account). */
export async function deleteAccount(): Promise<void> {
  const sb = need();
  const { error } = await sb.functions.invoke('delete-account', { method: 'POST' });
  if (error) throw error;
  await sb.auth.signOut({ scope: 'local' });
  await forgetGoogle(true);
}
