// app.json, and for the phone version of the website (npm run build:phone in the site) the place its
// files are served from there.
module.exports = ({ config }) =>
  process.env.EXPO_PUBLIC_SITE_PAGES === '1'
    ? { ...config, experiments: { ...config.experiments, baseUrl: '/m' } }
    : config;
