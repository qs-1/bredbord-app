// Android keeps a connection for the next requests, and goes on using it after it has died without a word (the
// phone moved from Wi-Fi to mobile data, say): they all wait for an answer that can't come. Now it asks every so
// often whether the other end is still there, and makes a new connection if it isn't. src/in-time.ts gives up on
// single requests.
const { withMainApplication } = require('expo/config-plugins');

const START = '    loadReactNative(this)\n';
const CODE = `    com.facebook.react.modules.network.OkHttpClientProvider.setOkHttpClientFactory {
      com.facebook.react.modules.network.OkHttpClientProvider.createClientBuilder(this)
        .connectTimeout(15, java.util.concurrent.TimeUnit.SECONDS)
        .pingInterval(20, java.util.concurrent.TimeUnit.SECONDS)
        .build()
    }
`;

module.exports = (config) =>
  withMainApplication(config, (c) => {
    const app = c.modResults;
    const text = app.contents.replaceAll('\r\n', '\n');
    if (text.includes('setOkHttpClientFactory')) return c;
    if (!text.includes(START)) throw new Error('dead-connections: MainApplication isn’t as it was');
    app.contents = text.replace(START, START + CODE);
    return c;
  });
