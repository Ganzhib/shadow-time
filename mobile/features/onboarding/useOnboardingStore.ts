/**
 * Copyright (c) 2025 甘智斌
 *
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 *
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { OnboardingState } from './types';

type OnboardingStore = OnboardingState & {
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepId: string) => void;
  setInteractionProgress: (progress: number) => void;
  skipOnboarding: () => void;
  resetOnboarding: () => void;
};

const initialState: OnboardingState = {
  currentStep: 0,
  completedSteps: [],
  isCompleted: false,
  interactionProgress: 0,
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      nextStep: () => {
        console.log('[Store] nextStep called');
        set((state) => {
          const newStep = state.currentStep + 1;
          console.log('[Store] Moving from step', state.currentStep, 'to', newStep);
          return {
            currentStep: newStep,
            interactionProgress: 0,
          };
        });
      },
      
      prevStep: () => set((state) => ({
        currentStep: Math.max(0, state.currentStep - 1),
        interactionProgress: 0,
      })),
      
      completeStep: (stepId: string) => set((state) => ({
        completedSteps: [...state.completedSteps, stepId],
      })),
      
      setInteractionProgress: (progress: number) => set({
        interactionProgress: progress,
      }),
      
      skipOnboarding: () => set({
        isCompleted: true,
      }),
      
      resetOnboarding: () => set(initialState),
    }),
    {
      name: 'shadow-time-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
