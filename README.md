# Bredbord for Android

A breadboard and circuit simulator for Android. The desk and the simulator are shared with
[Bredbord](https://github.com/qs-1/bredbord), the website; how the two fit together is in
[ARCHITECTURE.md](ARCHITECTURE.md).

<img src="docs/screenshots/simulator.jpg" width="240" alt="The simulator"> <img src="docs/screenshots/community.jpg" width="240" alt="Community"> <img src="docs/screenshots/profile.jpg" width="240" alt="A person's page">

The same app, built for the browser, is the website's phone version (see
[ARCHITECTURE.md](ARCHITECTURE.md)).

Get the app from [Releases](https://github.com/qs-1/bredbord-app/releases/latest) (Android phones, 32-bit and 64-bit).

## Build

Needs Node 22+, Java 21 and the Android SDK.

```bash
npm install
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease -PreactNativeArchitectures=armeabi-v7a,arm64-v8a
```

Accounts and sharing need a `.env` with `EXPO_PUBLIC_SUPABASE_URL`,
`EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` (the Google web client's
ID; see `supabase/README.md` in the website's repo). Without them the app works offline, signed out.
Google sign-in is native, so it needs a development build (`npx expo prebuild`, then
`npx expo run:android`), not Expo Go.

## Releasing

Bump `version` and `versionCode` in `app.json`, add the version's section to `CHANGELOG.md`, merge, then run
the Release workflow by hand (Actions, Release, Run workflow).

Releases are signed with Expo's debug key until the repository variable `RELEASE_KEY` is `on` (it has to be `on` or `off`). From then on
they're signed with Bredbord's own key as well (the secrets `RELEASE_KEYSTORE`, `RELEASE_KEYSTORE_PASSWORD` and
`RELEASE_LINEAGE`), and phones update in place. Before turning it on, make a second OAuth client of type
Android in Google Cloud Console, for `app.bredbord.proto` and this SHA-1, or Google sign-in stops working:

```
9C:07:E5:7A:AF:FB:15:63:A6:60:EF:B7:C5:DC:18:06:7A:48:07:65
```

## License

MIT
