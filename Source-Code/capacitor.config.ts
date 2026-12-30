import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ca.civicard.app',
  appName: 'CiviCard',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
  },
};

export default config;
