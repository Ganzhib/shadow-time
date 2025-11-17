import { useMemo } from 'react';

export function useThemeTokens() {
  // TODO: read from Zustand store or API
  return useMemo(
    () => ({
      background: 'linear-gradient(135deg, #1F1C2C 0%, #928DAB 100%)',
      accent: '#FFE29F',
    }),
    [],
  );
}

