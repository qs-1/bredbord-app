// Share: who can open one of the user's circuits, with Copy link. A sheet opened from the circuit's page,
// its long-press menu and the desk's top bar; the same choices are in Edit.
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import * as Clipboard from 'expo-clipboard';
import { getAccount, useAccount } from './account';
import { circuitNow, getCircuit, onCircuitsChange, readCircuit, type CircuitInfo, type Visibility } from './circuits';
import { setOnline } from './community';
import { ask, note } from './dialog';
import { aboutSecrets, secretsIn } from './generated/secrets';
import { partTitle } from './parts';
import { Icon, type IconName } from './Px';
import { SignInSheet } from './SignIn';
import { linkFor } from './supabase';
import { C, F, FIXED } from './theme';
import { BottomSheet, Button, Row, SheetHead } from './ui';

export const VISIBILITY: Record<Visibility, { label: string; icon: IconName }> = {
  me: { label: 'Only me', icon: 'lock' },
  link: { label: 'Anyone with the link', icon: 'link' },
  public: { label: 'Public', icon: 'globe' },
};

export function ShareSheet({ id, open, onClose }: { id: string | null; open: boolean; onClose: () => void }) {
  return (
    <BottomSheet open={open} onClose={onClose}>
      <SheetHead left="" onLeft={onClose} title="Share" right="Done" onRight={onClose} />
      <ShareOptions id={id} active={open} />
    </BottomSheet>
  );
}

/** Who can open it, ticked; a change is made at once. Then Copy link, once there's one. */
export function ShareOptions({ id, active = true }: { id: string | null; active?: boolean }) {
  const account = useAccount();
  const [info, setInfo] = useState<CircuitInfo | null>(() => (id ? circuitNow(id) : null));
  const [busy, setBusy] = useState<Visibility | null>(null);
  const [signIn, setSignIn] = useState<Visibility | null>(null);
  const [copied, setCopied] = useState(false);
  const copiedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  useEffect(() => {
    if (!active || !id) return;
    // Opened for another circuit: its own ticks at once, not the last one's.
    setInfo(circuitNow(id));
    const read = (): void => void getCircuit(id).then(setInfo);
    read();
    return onCircuitsChange(read);
  }, [active, id]);

  const pick = async (v: Visibility, sure = false): Promise<void> => {
    if (!id || !info || busy || v === info.visibility) return;
    if (v !== 'me' && !getAccount().profile) return setSignIn(v);
    if (info.visibility === 'me' && !sure) {
      const found = secretsIn(await readCircuit(id));
      if (found.length)
        return ask('Share it with that in it?', aboutSecrets(found, partTitle), [
          { label: 'Cancel', kind: 'cancel' },
          { label: 'Share', kind: 'bad', onPress: () => void pick(v, true) },
        ]);
    }
    setBusy(v);
    try {
      // The tick moving is the answer; no message over the sheet.
      await setOnline(id, v);
    } catch (e) {
      note(e instanceof Error ? e.message : 'That didn’t work. Try again');
    } finally {
      setBusy(null);
    }
  };

  const copy = async (): Promise<void> => {
    if (!info?.remote) return;
    await Clipboard.setStringAsync(linkFor(info.remote.code));
    setCopied(true);
    clearTimeout(copiedTimer.current);
    copiedTimer.current = setTimeout(() => setCopied(false), 1800);
  };

  const shared = !!info && info.visibility !== 'me';
  return (
    <>
      <Text style={s.label}>Who can open it</Text>
      <View style={s.rows}>
        {(Object.keys(VISIBILITY) as Visibility[]).map((v, i) => (
          <Row
            key={v}
            first={i === 0}
            label={VISIBILITY[v].label}
            left={<Icon name={VISIBILITY[v].icon} color={C.ink2} />}
            right={
              busy === v ? (
                <ActivityIndicator color={C.ink2} />
              ) : info?.visibility === v ? (
                <Icon name="check" color={C.ink} />
              ) : undefined
            }
            onPress={() => void pick(v)}
          />
        ))}
      </View>
      {/* The same room whether or not there's a link, so the sheet doesn't jump when one is picked. */}
      <View style={s.slot}>
        {shared ? (
          <Animated.View key="copy" entering={FadeIn.duration(120)} exiting={FadeOut.duration(90)}>
            <Button
              label={copied ? 'Link copied' : info.remote ? 'Copy link' : 'Link comes once it’s online'}
              icon={copied ? 'check' : 'link'}
              main={!!info.remote}
              onPress={() => void copy()}
              style={s.copy}
            />
          </Animated.View>
        ) : (
          <Animated.Text key="none" entering={FadeIn.duration(120)} exiting={FadeOut.duration(90)} style={s.none}>
            {account.profile ? '' : 'Sharing needs an account.'}
          </Animated.Text>
        )}
      </View>
      <SignInSheet
        open={!!signIn}
        title="Sign in to share"
        onClose={() => setSignIn(null)}
        onDone={() => signIn && void pick(signIn)}
      />
    </>
  );
}

const s = StyleSheet.create({
  label: { fontFamily: F.medium, fontSize: 13, color: C.ink3, marginHorizontal: 20, marginTop: 4, marginBottom: 8 },
  rows: {
    marginHorizontal: 16,
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.line,
    overflow: 'hidden',
  },
  slot: { height: 48, marginHorizontal: 16, marginTop: 14, justifyContent: 'center' },
  copy: { ...FIXED },
  none: { fontFamily: F.regular, fontSize: 13, color: C.ink3, textAlign: 'center' },
});
