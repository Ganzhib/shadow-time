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
 * @fileoverview Entry onboarding flow before entering tabs
 */

import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { OnboardingFlow, useOnboardingStore } from '@/features/onboarding';

export default function OnboardingScreen() {
  const router = useRouter();
  const { isCompleted, resetOnboarding } = useOnboardingStore();
  const [isMounted, setIsMounted] = useState(false);
  const [showResetPrompt, setShowResetPrompt] = useState(false);

  // Wait for component to mount before navigating
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 如果已完成导览，显示重置提示（开发模式）
  useEffect(() => {
    if (isMounted && isCompleted) {
      // 在开发时显示重置提示，生产环境直接跳转
      if (__DEV__) {
        setShowResetPrompt(true);
      } else {
        router.replace('/(tabs)/record');
      }
    }
  }, [isMounted, isCompleted, router]);

  const handleComplete = () => {
    router.replace('/(tabs)/record');
  };

  const handleReset = () => {
    resetOnboarding();
    setShowResetPrompt(false);
  };

  const handleSkipToApp = () => {
    router.replace('/(tabs)/record');
  };

  // 显示重置提示
  if (showResetPrompt) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🎉 导览已完成</Text>
        <Text style={styles.message}>
          你已经完成过导览了。{'\n'}
          想要重新查看吗？
        </Text>
        
        <Pressable style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>🔄 重新查看导览</Text>
        </Pressable>
        
        <Pressable style={styles.skipButton} onPress={handleSkipToApp}>
          <Text style={styles.skipButtonText}>继续使用应用 →</Text>
        </Pressable>
      </View>
    );
  }

  return <OnboardingFlow onComplete={handleComplete} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 24,
  },
  resetButton: {
    backgroundColor: '#7B6EF6',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 16,
    width: '100%',
    maxWidth: 300,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  skipButton: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#7B6EF6',
    width: '100%',
    maxWidth: 300,
  },
  skipButtonText: {
    color: '#7B6EF6',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

