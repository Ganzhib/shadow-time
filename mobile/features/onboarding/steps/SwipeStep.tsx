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

import React, { useRef, useState } from 'react';
import { Animated, PanResponder, StyleSheet, View, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';
import type { StepComponentProps } from '../types';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.4;

const moods = [
  { id: 'happy', emoji: '😊', label: '开心', color: MoodColors.happy },
  { id: 'calm', emoji: '😌', label: '平静', color: MoodColors.calm },
  { id: 'healing', emoji: '🌸', label: '治愈', color: MoodColors.healing },
];

export const SwipeStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipeCount, setSwipeCount] = useState(0);
  const [completed, setCompleted] = useState(false);
  const pan = useRef(new Animated.ValueXY()).current;
  const opacity = useRef(new Animated.Value(1)).current;
  
  // 使用 ref 来存储最新的值，避免闭包问题
  const swipeCountRef = useRef(0);
  const completedRef = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        if (Math.abs(gesture.dx) > SWIPE_THRESHOLD) {
          const direction = gesture.dx > 0 ? 1 : -1;
          
          Animated.parallel([
            Animated.timing(pan.x, {
              toValue: direction * width,
              duration: 250,
              useNativeDriver: false,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 250,
              useNativeDriver: false,
            }),
          ]).start(() => {
            // 使用函数式更新来获取最新的 currentIndex
            setCurrentIndex((prevIndex) => {
              // 根据滑动方向计算下一个索引
              let nextIndex;
              if (direction > 0) {
                // 向右滑动，显示上一个
                nextIndex = prevIndex === 0 ? moods.length - 1 : prevIndex - 1;
              } else {
                // 向左滑动，显示下一个
                nextIndex = (prevIndex + 1) % moods.length;
              }
              return nextIndex;
            });
            
            // 使用函数式更新来获取最新的 swipeCount
            setSwipeCount((prevCount) => {
              const newSwipeCount = prevCount + 1;
              swipeCountRef.current = newSwipeCount;
              
              console.log('[SwipeStep] Swipe count:', newSwipeCount, 'completed:', completedRef.current);
              
              // 滑动2次后就可以继续
              if (newSwipeCount >= 2 && !completedRef.current) {
                console.log('[SwipeStep] Completed! Calling onInteractionComplete');
                completedRef.current = true;
                setCompleted(true);
                setTimeout(() => {
                  console.log('[SwipeStep] Executing onInteractionComplete');
                  onInteractionComplete();
                }, 800);
              }
              
              return newSwipeCount;
            });
            
            pan.setValue({ x: 0, y: 0 });
            opacity.setValue(1);
          });
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const currentMood = moods[currentIndex];
  const rotation = pan.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
  });

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          滑动探索情绪
        </ThemedText>
        <ThemedText style={styles.hint}>
          👈 左右滑动屏幕 {swipeCount}/3 次
        </ThemedText>
      </View>

      <Animated.View
        style={[
          styles.cardContainer,
          {
            transform: [
              { translateX: pan.x },
              { rotate: rotation },
            ],
            opacity,
          },
        ]}>
        <View
          style={[
            styles.card,
            { backgroundColor: currentMood.color },
          ]}>
          <View style={styles.emojiContainer}>
            <ThemedText style={styles.emoji}>{currentMood.emoji}</ThemedText>
          </View>
          <ThemedText style={styles.moodLabel}>{currentMood.label}</ThemedText>
          <ThemedText style={styles.moodDescription}>
            {currentIndex === 0 && '充满活力的一天'}
            {currentIndex === 1 && '内心平和宁静'}
            {currentIndex === 2 && '温暖治愈时刻'}
          </ThemedText>
        </View>
      </Animated.View>

      {completed && (
        <View style={[styles.successBadge, { backgroundColor: MoodColors.surprised }]}>
          <ThemedText style={styles.successText}>
            ✨ 太棒了！你已经掌握了滑动操作
          </ThemedText>
        </View>
      )}

      <View style={styles.indicators}>
        {moods.map((mood, index) => (
          <View
            key={mood.id}
            style={[
              styles.indicator,
              index === currentIndex && styles.indicatorActive,
              { backgroundColor: mood.color },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  cardContainer: {
    height: 320,
  },
  card: {
    flex: 1,
    borderRadius: 32,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emojiContainer: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emoji: {
    fontSize: 80,
    lineHeight: 100,
    textAlign: 'center',
  },
  moodLabel: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },
  moodDescription: {
    fontSize: 16,
    color: 'rgba(15, 23, 42, 0.7)',
    textAlign: 'center',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.3,
  },
  indicatorActive: {
    opacity: 1,
    width: 24,
  },
  successBadge: {
    padding: 16,
    borderRadius: 16,
  },
  successText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
});
