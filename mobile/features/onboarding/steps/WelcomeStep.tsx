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
import { Animated, StyleSheet, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { ThemedText } from '@/components/themed-text';
import { InteractiveCard } from '../InteractiveCard';
import type { StepComponentProps } from '../types';
import { createSlideInAnimation } from '../animations';

export const WelcomeStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  // 关于Animation 组件的用法参考我和元宝的对话： https://yb.tencent.com/s/cHVW3dr2CX94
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
        <View style={styles.emojiContainer}>
          <ThemedText style={styles.emoji}>🌙</ThemedText>
        </View>
        <View style={styles.titleContainer}>
          <Text style={[styles.title]}>
            欢迎来到
          </Text>
          <MaskedView
            style={styles.maskedView}
            maskElement={
              <Text style={[styles.highlightText, { textDecorationLine: 'underline', textDecorationStyle: 'solid' , fontWeight: '800' }]}>
                Shadow Time
              </Text>
            }>
            <LinearGradient
              colors={['#0A2463', '#3E6680', '#6E9BB8']} // 修改这里
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}>
              <Text style={[styles.highlightText, { opacity: 0 }]}>
                Shadow Time
              </Text>
            </LinearGradient>
          </MaskedView>
        </View>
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
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
  },
  emojiContainer: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emoji: {
    fontSize: 64,
    lineHeight: 80,
    textAlign: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 4,
  },
  maskedView: {
    height: 44,
  },
  highlightText: {
    fontWeight: '800',
    fontSize: 30,
    lineHeight: 44,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 24,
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
