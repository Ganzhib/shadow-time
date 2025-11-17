import { useCallback } from 'react';
import * as Haptics from 'expo-haptics';

export function useHaptics() {
  return useCallback((style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Light) => {
    Haptics.impactAsync(style);
  }, []);
}

