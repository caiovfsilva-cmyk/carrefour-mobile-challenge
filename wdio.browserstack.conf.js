const { config: sharedConfig } = require('./wdio.shared.conf');

/**
 * Execução via BrowserStack App Automate.
 *
 * Pré-requisito: fazer upload do .apk (ver README, seção "BrowserStack") e
 * definir o app_url retornado (bs://...) na variável de ambiente BROWSERSTACK_APP_ID.
 */
exports.config = {
  ...sharedConfig,

  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,

  services: [
    [
      'browserstack',
      {
        app: process.env.BROWSERSTACK_APP_ID,
        browserstackLocal: false,
        testObservability: false,
        accessibility: false,
      percy: false,
      },
    ],
  ],

  capabilities: [
    {
      platformName: 'Android',
      'appium:app': process.env.BROWSERSTACK_APP_ID,
      'appium:automationName': 'UiAutomator2',
      'bstack:options': {
        deviceName: 'Samsung Galaxy S23',
        osVersion: '13.0',
        projectName: 'Desafio Carrefour - Automação Mobile',
        buildName: 'native-demo-app - suíte completa',
        sessionName: 'Execução via CI/local',
        debug: true,
        networkLogs: true,
      },
    },
  ],
};
