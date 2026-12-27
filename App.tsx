// Bredbord for phones: native screens round the desk (the 3D view and simulator, which the workbench
// screen shows in a web view). See docs/APP-PLAN.md in the main project.
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Platform, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  DefaultTheme,
  NavigationContainer,
  createNavigationContainerRef,
  getActionFromState,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AtkinsonHyperlegibleMono_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-mono/400Regular';
import { AtkinsonHyperlegibleNext_400Regular } from '@expo-google-fonts/atkinson-hyperlegible-next/400Regular';
import { AtkinsonHyperlegibleNext_500Medium } from '@expo-google-fonts/atkinson-hyperlegible-next/500Medium';
import { DialogHost } from './src/dialog';
import { OverlayHost } from './src/overlay';
import { NameGate } from './src/SignIn';
// Keeps the account's circuits and the phone's in step from the start.
import './src/sync';
// Deletes an update an earlier run downloaded: installed by now, or not wanted.
import './src/install';
import { About } from './src/screens/About';
import { Circuit } from './src/screens/Circuit';
import { Edit } from './src/screens/Edit';
import { Home } from './src/screens/Home';
import { Profile } from './src/screens/Profile';
import { Workbench } from './src/screens/Workbench';
import { You } from './src/screens/You';
import { browserBack } from './src/back';
import { linking, prepareHistory, takeDeepLink } from './src/links';
import { C } from './src/theme';

export type Screens = {
  /** `mine`: open on My circuits (the website's /mine). */
  Home: { tab?: 'mine' } | undefined;
  /**
   * A circuit from the list by its `id`, or a built-in `example` to look at: kept (as a remix) once it's
   * changed, or at once with `keep`. A `fresh` one is new and empty, and kept once something is put on it.
   * With `play`, an `example` or a shared circuit (by its link's `code`) runs to be tried, and nothing done
   * to it is kept (src/play.ts).
   */
  Workbench: {
    id?: string;
    name: string;
    example?: number;
    code?: string;
    play?: boolean;
    keep?: boolean;
    fresh?: boolean;
    /** Power on once it's there: opened from a link to something working. */
    run?: boolean;
    /** Opened from Edit to frame the preview picture: frame it, then go back. */
    frame?: boolean;
  };
  /**
   * A circuit's page: one of the user's by `id`, a built-in `example`, or a shared one by its `remote`
   * id or a link's `code`.
   */
  /**
   * `dir`: stepped to from the one before (1) or after (-1) it in a list, so it slides in from that
   * side; 0 is the same circuit put in place of itself (yours, opened from Community), so nothing moves.
   * `after`: the page it was stepped to from, taken away once this one has slid in.
   */
  Circuit: { id?: string; example?: number; remote?: string; code?: string; dir?: -1 | 0 | 1; after?: string };
  Edit: { id: string };
  You: undefined;
  About: undefined;
  Profile: { username: string };
};

const Stack = createNativeStackNavigator<Screens>();
const web = Platform.OS === 'web';
const nav = createNavigationContainerRef<Screens>();
if (web) prepareHistory();

/** On the website, the screen the address named, opened over Community (links.ts). */
function openDeepLink(): void {
  const path = takeDeepLink();
  const getState = linking.getStateFromPath;
  if (!path || !getState) return;
  // onReady comes before the browser's history has Home's entry: opened at once, the screen would take
  // Home's place in it, and Back would leave the site.
  setTimeout(() => {
    if (!nav.isReady()) return;
    const state = getState(path, linking.config);
    const action = state && getActionFromState(state, linking.config);
    if (action) nav.dispatch(action);
  }, 0);
}
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: C.bar } };

export default function App() {
  const [ready] = useFonts({
    AtkinsonHyperlegibleNext_400Regular,
    AtkinsonHyperlegibleNext_500Medium,
    AtkinsonHyperlegibleMono_400Regular,
  });
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.bar }} />;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <NavigationContainer
          ref={nav}
          theme={theme}
          linking={web ? linking : undefined}
          onReady={web ? openDeepLink : undefined}
          documentTitle={{ formatter: () => 'Bredbord' }}
        >
          <Stack.Navigator
            screenOptions={{ headerShown: false, animation: 'ios_from_right' }}
            // The browser's Back closes what's open on the screen before the screen itself, as Android's does.
            screenListeners={web ? { beforeRemove: (e) => void (browserBack() && e.preventDefault()) } : undefined}
          >
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Workbench" component={Workbench} />
            <Stack.Screen
              name="Circuit"
              component={Circuit}
              options={({ route }) => ({
                animation:
                  route.params.dir === -1 ? 'ios_from_left' : route.params.dir === 0 ? 'none' : 'ios_from_right',
              })}
            />
            <Stack.Screen name="Edit" component={Edit} options={{ animation: 'fade_from_bottom' }} />
            <Stack.Screen name="You" component={You} />
            <Stack.Screen name="About" component={About} />
            <Stack.Screen name="Profile" component={Profile} />
          </Stack.Navigator>
          <NameGate />
          <DialogHost />
          <OverlayHost />
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
