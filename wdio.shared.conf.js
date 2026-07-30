require('dotenv').config();
const fs = require('fs');
const path = require('path');

exports.config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.js'],
  maxInstances: 1,

  // Desativa a auto-detecção/registro do loader de TypeScript (ts-node).
  // Este projeto é 100% JavaScript; sem isso, versões mais novas do Node.js
  // podem falhar com o erro "did not call the next hook in its chain".
  autoCompileOpts: {
    autoCompile: false,
  },

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 15000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 90000,
  },

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: './reports/allure-results',
        disableWebdriverStepsReporting: false,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  // Captura screenshot automaticamente sempre que um teste falha,
  // facilitando a análise de falhas junto com o relatório Allure.
  afterTest: async function (test, context, { error }) {
    if (error) {
      const screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots');
      fs.mkdirSync(screenshotsDir, { recursive: true });

      const fileName = `${test.parent}-${test.title}`.replace(/[^a-zA-Z0-9_-]/g, '_');
      await browser.saveScreenshot(path.join(screenshotsDir, `${fileName}.png`));
    }
  },
};