// A test build (the Test build workflow, from dev) lets Chrome on a computer inspect the desk inside
// the app, to read its console and check its state. Releases never do.
export const TEST_BUILD = process.env.EXPO_PUBLIC_TEST_BUILD === '1';
/** The commit a test build was made from, shown beside the version in Settings. */
export const TEST_COMMIT = (process.env.EXPO_PUBLIC_TEST_COMMIT ?? '').slice(0, 7);
