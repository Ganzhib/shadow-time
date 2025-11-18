import { Stack } from 'expo-router';

import { Providers } from '../providers/rootProvider';

export default function RootLayout() {
  return (
    <Providers>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="timeline" />
        <Stack.Screen name="memory-map" />
        <Stack.Screen name="settings" />
      </Stack>
    </Providers>
  );
}

