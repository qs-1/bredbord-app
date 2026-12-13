// Where the app keeps things on the device: AsyncStorage on the phone. On the website (storage.web.ts)
// the same calls go to the browser's IndexedDB, which holds far more than localStorage's few megabytes.
export { default } from '@react-native-async-storage/async-storage';
