// "Continue with Google" on the website: Google's own button (Google Identity Services), as the rest of
// the site signs in. Google hands back an ID token and Supabase trades it for a session, as on the phone.
// Only ever shown on the web.
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { supabase } from './supabase';

const CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;

interface GoogleId {
  initialize(options: object): void;
  renderButton(parent: HTMLElement, options: object): void;
}
type WithGoogle = Window & { google?: { accounts: { id: GoogleId } } };

let gis: Promise<GoogleId> | null = null;
function loadGoogle(): Promise<GoogleId> {
  gis ??= new Promise((resolve, reject) => {
    const w = window as WithGoogle;
    if (w.google?.accounts.id) return resolve(w.google.accounts.id);
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => (w.google?.accounts.id ? resolve(w.google.accounts.id) : reject(new Error('no gsi')));
    s.onerror = () => {
      gis = null;
      reject(new Error('Couldn’t reach Google. Check your connection and try again'));
    };
    document.head.append(s);
  });
  return gis;
}

async function sha256Hex(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function GoogleWebButton({ onBusy, onProblem }: { onBusy: (busy: boolean) => void; onProblem: (text: string) => void }) {
  const box = useRef<unknown>(null);
  const said = useRef({ onBusy, onProblem });
  said.current = { onBusy, onProblem };
  useEffect(() => {
    const parent = box.current as unknown as HTMLElement | null;
    if (!parent || !CLIENT_ID || !supabase) return;
    let gone = false;
    const sb = supabase;
    void (async () => {
      try {
        const google = await loadGoogle();
        if (gone) return;
        const nonce = crypto.randomUUID();
        google.initialize({
          client_id: CLIENT_ID,
          nonce: await sha256Hex(nonce),
          use_fedcm_for_button: true,
          ux_mode: 'popup',
          callback: ({ credential }: { credential?: string }) => {
            if (!credential) return said.current.onProblem('Google didn’t sign you in. Try again');
            said.current.onBusy(true);
            void sb.auth.signInWithIdToken({ provider: 'google', token: credential, nonce }).then(({ error }) => {
              said.current.onBusy(false);
              if (error) said.current.onProblem(error.message);
            });
          },
        });
        if (gone) return;
        parent.replaceChildren();
        google.renderButton(parent, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'rectangular',
          logo_alignment: 'center',
          width: Math.min(400, parent.clientWidth || 360),
        });
      } catch (e) {
        said.current.onProblem(e instanceof Error ? e.message : 'Couldn’t reach Google. Try again');
      }
    })();
    return () => {
      gone = true;
    };
  }, []);
  return <View ref={box as never} style={{ minHeight: 44, alignItems: 'center' }} />;
}
