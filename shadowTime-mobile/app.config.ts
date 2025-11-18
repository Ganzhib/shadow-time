import { ExpoConfig } from 'expo/config';

const defineConfig = (): ExpoConfig => ({
  name: 'Shadow Time',
  slug: 'shadowtime',
  version: '0.1.0',
  scheme: 'shadowtime',
  orientation: 'portrait',
  platforms: ['android'],
  plugins: ['expo-router'],
  android: {
    package: 'com.shadowtime.app',
    newArchEnabled: false,
  },
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000/api',
  },
});

export default defineConfig;

