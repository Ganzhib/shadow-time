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

import type { MoodType } from '@/constants/theme';

export type { MoodType };

export type InteractionType = 
  | 'tap'
  | 'swipe'
  | 'longPress'
  | 'drag'
  | 'shake'
  | 'pinch';

export type OnboardingStep = {
  id: string;
  title: string;
  description: string;
  mood: MoodType;
  interactionType: InteractionType;
  interactionHint: string;
  component: React.ComponentType<StepComponentProps>;
  requiredInteraction: boolean;
};

export type StepComponentProps = {
  onInteractionComplete: () => void;
  isActive: boolean;
};

export type OnboardingState = {
  currentStep: number;
  completedSteps: string[];
  isCompleted: boolean;
  interactionProgress: number;
};
