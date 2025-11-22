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
 * 
 * @fileoverview 导览状态管理
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type TourStore = {
  isActive: boolean;
  currentStep: number;
  hasCompletedTour: boolean;
  startTour: () => void;
  nextStep: () => void;
  prevStep: () => void;
  skipTour: () => void;
  completeTour: () => void;
  resetTour: () => void;
};

export const useTourStore = create<TourStore>()(
  persist(
    (set) => ({
      isActive: false,
      currentStep: 0,
      hasCompletedTour: false,

      startTour: () => set({ isActive: true, currentStep: 0 }),

      nextStep: () =>
        set((state) => ({
          currentStep: state.currentStep + 1,
        })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(0, state.currentStep - 1),
        })),

      skipTour: () =>
        set({
          isActive: false,
          hasCompletedTour: true,
        }),

      completeTour: () =>
        set({
          isActive: false,
          hasCompletedTour: true,
          currentStep: 0,
        }),

      resetTour: () =>
        set({
          isActive: false,
          currentStep: 0,
          hasCompletedTour: false,
        }),
    }),
    {
      name: "shadow-time-tour",
    }
  )
);
