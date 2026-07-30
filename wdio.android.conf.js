const path = require('path');
const { config: sharedConfig } = require('./wdio.shared.conf');

/**
 * Execução local em emulador Android via Appium.
 * Requer: Android Studio + SDK configurado, um AVD criado (ex: "Pixel_6_API_33")
 * e o apk do native-demo-app salvo em ./apps/android.wdio.native.app.apk
 * (baixe em https://github.com/webdriverio/native-demo-app/releases).
 */
exports.config = {
  ...sharedConfig,

  services: ['appium'],

  capabilities: [
    {
      platformName: 'Android',
      'appium:deviceName': 'Pixel_6_API_33',
      'appium:automationName': 'UiAutomator2',
      'appium:app': path.join(process.cwd(), 'apps', 'android.wdio.native.app.apk'),
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    },
  ],
};
