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
import { Animated, StyleSheet, View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';
import type { StepComponentProps } from '../types';

export const CompletionStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (isActive) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isActive, fadeAnim, scaleAnim]);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}>
      <View style={styles.celebration}>
        <ThemedText style={styles.celebrationEmoji}>🎉</ThemedText>
        <ThemedText type="title" style={styles.title}>
          恭喜你！
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          你已经掌握了 Shadow Time 的核心操作
        </ThemedText>
      </View>

      <View style={styles.features}>
        <FeatureItem
          emoji="✍️"
          title="记录情绪"
          description="文字、图片、语音多种方式"
          color={MoodColors.happy}
        />
        <FeatureItem
          emoji="📊"
          title="数据分析"
          description="可视化你的情绪变化"
          color={MoodColors.calm}
        />
        <FeatureItem
          emoji="🎨"
          title="氛围定制"
          description="打造专属的记录风格"
          color={MoodColors.healing}
        />
      </View>

      <Pressable
        style={styles.startButton}
        onPress={onInteractionComplete}>
        <ThemedText style={styles.startButtonText}>
          开始我的情绪日记 →
        </ThemedText>
      </Pressable>

      {/* <ThemedText style={styles.footer}>
        每一个情绪都值得被记录 🌙
      </ThemedText> */}
    </Animated.View>
  );
};

type FeatureItemProps = {
  emoji: string;
  title: string;
  description: string;
  color: string;
};

const FeatureItem: React.FC<FeatureItemProps> = ({
  emoji,
  title,
  description,
  color,
}) => (
  <View style={[styles.featureItem, { backgroundColor: color }]}>
    <ThemedText style={styles.featureEmoji}>{emoji}</ThemedText>
    <View style={styles.featureContent}>
      <ThemedText style={styles.featureTitle}>{title}</ThemedText>
      <ThemedText style={styles.featureDescription}>{description}</ThemedText>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: 32,
  },
  celebration: {
    alignItems: 'center',
    gap: 16,
    paddingVertical: 24,
    height: 200,
  },
  celebrationEmoji: {
    fontSize: 80,
    lineHeight: 80,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 48,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 24,
  },
  features: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    gap: 16,
  },
  featureEmoji: {
    fontSize: 32,
  },
  featureContent: {
    flex: 1,
    gap: 4,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(15, 23, 42, 0.7)',
  },
  startButton: {
    backgroundColor: '#7B6EF6',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 8,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footer: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.6,
  },
});
