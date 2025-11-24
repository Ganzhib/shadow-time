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

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Pressable, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { useOnboardingStore } from './useOnboardingStore';
import { WelcomeStep } from './steps/WelcomeStep';
import { SwipeStep } from './steps/SwipeStep';
import { LongPressStep } from './steps/LongPressStep';
import { DragStep } from './steps/DragStep';
import { CompletionStep } from './steps/CompletionStep';
import type { OnboardingStep } from './types';
// WelcomeStep(引导页) => SwipeStep(情绪滑动页) => LongPressStep(长按页) => DragStep(拖拽页) => CompletionStep(完成页)
const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: '欢迎',
    description: '开始你的情绪记录之旅',
    mood: 'surprised',
    interactionType: 'tap',
    interactionHint: '点击卡片继续',
    component: WelcomeStep,
    requiredInteraction: true,
  },
  {
    id: 'swipe',
    title: '滑动探索',
    description: '体验不同的情绪氛围',
    mood: 'happy',
    interactionType: 'swipe',
    interactionHint: '左右滑动卡片',
    component: SwipeStep,
    requiredInteraction: true,
  },
  {
    id: 'longpress',
    title: '长按记录',
    description: '感受情绪的沉淀',
    mood: 'healing',
    interactionType: 'longPress',
    interactionHint: '长按按钮 2 秒',
    component: LongPressStep,
    requiredInteraction: true,
  },
  {
    id: 'drag',
    title: '拖动整理',
    description: '管理你的情绪日记',
    mood: 'calm',
    interactionType: 'drag',
    interactionHint: '拖动卡片到目标区域',
    component: DragStep,
    requiredInteraction: true,
  },
  {
    id: 'completion',
    title: '完成',
    description: '准备好开始了吗？',
    mood: 'surprised',
    interactionType: 'tap',
    interactionHint: '点击开始使用',
    component: CompletionStep,
    requiredInteraction: false,
  },
];

type OnboardingFlowProps = {
  onComplete: () => void;
};

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const { currentStep, nextStep, skipOnboarding, completeStep } = useOnboardingStore();
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const currentStepData = ONBOARDING_STEPS[currentStep];
  const StepComponent = currentStepData?.component;
  const totalSteps = ONBOARDING_STEPS.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  useEffect(() => {
    slideAnim.setValue(50);
    fadeAnim.setValue(0);
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentStep, fadeAnim, slideAnim]);

  const handleInteractionComplete = () => {
    console.log('[OnboardingFlow] handleInteractionComplete called for step:', currentStepData.id);
    completeStep(currentStepData.id);
    
    // 如果curentStep === totalSteps - 1，则说明是最后一个步骤，跳转到完成页面
    if (currentStep === totalSteps - 1) {
      console.log('[OnboardingFlow] Last step, completing onboarding');
      skipOnboarding();
      onComplete();
    } else {
      console.log('[OnboardingFlow] Moving to next step');
      // 继续下一个步骤
      nextStep();
    }
  };

  const handleSkip = () => {
    skipOnboarding();
    onComplete();
  };

  if (!currentStepData) {
    return null;
  }
  
  // 这里主要是在测试阶段 ， 进行web端和react-native的兼容性测试 , 二者安全试图不一致
  const Container = Platform.OS === 'web' ? View : SafeAreaView;

  return (
    <Container style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: `${progress}%`,
                },
              ]}
            />
          </View>
          <ThemedText style={styles.progressText}>
            {currentStep + 1} / {totalSteps}
          </ThemedText>
        </View>
        
        {currentStep < totalSteps - 1 && (
          <Pressable onPress={handleSkip} style={styles.skipButton}>
            <ThemedText style={styles.skipText}>跳过</ThemedText>
          </Pressable>
        )}
      </View>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}>
        {StepComponent && (
          <StepComponent
            onInteractionComplete={handleInteractionComplete}
            isActive={true}
          />
        )}
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {ONBOARDING_STEPS.map((step, index) => (
            <View
              key={step.id}
              style={[
                styles.dot,
                index === currentStep && styles.dotActive,
                index < currentStep && styles.dotCompleted,
              ]}
            />
          ))}
        </View>
      </View>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#7B6EF6',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.6,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7B6EF6',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.2)',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#7B6EF6',
  },
  dotCompleted: {
    backgroundColor: '#7B6EF6',
    opacity: 0.5,
  },
});
