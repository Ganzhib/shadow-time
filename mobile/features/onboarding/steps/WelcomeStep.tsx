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

import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { InteractiveCard } from '../InteractiveCard';
import type { StepComponentProps } from '../types';
import { createSlideInAnimation } from '../animations';

export const WelcomeStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  const [tapped, setTapped] = useState(false);
  const slideAnim = useRef(new Animated.Value(100)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isActive) {
      createSlideInAnimation(slideAnim).start();
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        delay: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [isActive, slideAnim, fadeAnim]);

  const handleTap = () => {
    if (!tapped) {
      setTapped(true);
      setTimeout(() => {
        onInteractionComplete();
      }, 500);
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}>
      <View style={styles.header}>
        <ThemedText style={styles.emoji}>🌙</ThemedText>
        <ThemedText type="title" style={styles.title}>
          欢迎来到 Shadow Time
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          一个专注于情绪记录的氛围日记应用
        </ThemedText>
      </View>

      <InteractiveCard
        mood="surprised"
        title="点击开始探索"
        description="轻触卡片，开启你的情绪记录之旅"
        onPress={handleTap}
        showPulse={!tapped}>
        {tapped && (
          <View style={styles.successBadge}>
            <ThemedText style={styles.successText}>✨ 很好！继续前进</ThemedText>
          </View>
        )}
      </InteractiveCard>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 32,
  },
  header: {
    alignItems: 'center',
    gap: 12,
  },
  emoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  successBadge: {
    marginTop: 8,
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
  },
  successText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
});
