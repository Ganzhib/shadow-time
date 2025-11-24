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

import React, { useRef, useState, useEffect } from 'react';
import { Animated, StyleSheet, View, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';
import type { StepComponentProps } from '../types';
import { createProgressAnimation } from '../animations';

const LONG_PRESS_DURATION = 2000;

export const LongPressStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handlePressIn = () => {
    setIsPressed(true);
    
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();

    createProgressAnimation(progress, 1, LONG_PRESS_DURATION).start();

    timerRef.current = setTimeout(() => {
      setCompleted(true);
      setIsPressed(false);
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
      
      setTimeout(() => {
        onInteractionComplete();
      }, 800);
    }, LONG_PRESS_DURATION);
  };

  const handlePressOut = () => {
    if (!completed) {
      setIsPressed(false);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
      
      createProgressAnimation(progress, 0, 200).start();
    }
  };

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          长按记录情绪
        </ThemedText>
        <ThemedText style={styles.hint}>
          按住按钮 2 秒，感受情绪的沉淀
        </ThemedText>
      </View>

      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={completed}>
        <Animated.View
          style={[
            styles.button,
            { backgroundColor: MoodColors.healing },
            { transform: [{ scale }] },
          ]}>
          <View style={styles.buttonContent}>
            <View style={styles.buttonEmojiContainer}>
              <ThemedText style={styles.buttonEmoji}>
                {completed ? '✨' : '🎯'}
              </ThemedText>
            </View>
            <ThemedText style={styles.buttonText}>
              {completed ? '完成！' : isPressed ? '继续按住...' : '长按这里'}
            </ThemedText>
          </View>
          
          <Animated.View
            style={[
              styles.progressBar,
              { width: progressWidth },
            ]}
          />
        </Animated.View>
      </Pressable>

      {completed && (
        <View style={[styles.successCard, { backgroundColor: MoodColors.surprised }]}>
          <ThemedText style={styles.successEmoji}>🌟</ThemedText>
          <ThemedText style={styles.successTitle}>做得很好！</ThemedText>
          <ThemedText style={styles.successText}>
            长按是记录语音日记的核心操作
          </ThemedText>
        </View>
      )}

      <View style={styles.tipCard}>
        <ThemedText style={styles.tipTitle}>💡 小贴士</ThemedText>
        <ThemedText style={styles.tipText}>
          在实际使用中，长按麦克风按钮可以录制语音日记，记录你的情绪和想法
        </ThemedText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 24,
  },
  header: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  hint: {
    fontSize: 14,
    opacity: 0.7,
  },
  button: {
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonEmojiContainer: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  buttonContent: {
    alignItems: 'center',
    gap: 12,
  },
  buttonEmoji: {
    fontSize: 48,
    lineHeight: 60,
    textAlign: 'center',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0F172A',
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
  },
  successCard: {
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    gap: 8,
  },
  successEmoji: {
    fontSize: 40,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  successText: {
    fontSize: 14,
    color: 'rgba(15, 23, 42, 0.7)',
    textAlign: 'center',
  },
  tipCard: {
    padding: 20,
    backgroundColor: 'rgba(123, 110, 246, 0.1)',
    borderRadius: 16,
    gap: 8,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  tipText: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
});
