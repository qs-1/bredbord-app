// Circuits are kept in AsyncStorage, which stops at 6 MB on Android unless the build says otherwise: a few
// hundred circuits, or far fewer with code and memory chips in them.
const { withGradleProperties } = require('expo/config-plugins');

const KEY = 'AsyncStorage_db_size_in_MB';
const MB = '200';

module.exports = (config) =>
  withGradleProperties(config, (c) => {
    c.modResults = c.modResults.filter((p) => p.type !== 'property' || p.key !== KEY);
    c.modResults.push({ type: 'property', key: KEY, value: MB });
    return c;
  });
