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
import { Animated, PanResponder, StyleSheet, View, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';
import type { StepComponentProps } from '../types';

const { width } = Dimensions.get('window');
const TARGET_ZONE_WIDTH = 100;

export const DragStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  const [completed, setCompleted] = useState(false);
  const pan = useRef(new Animated.ValueXY()).current;
  const targetScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const listenerId = pan.x.addListener(({ value }) => {
      const dragX = value + (pan.x as any)._offset;
      const targetX = width - 150;
      
      if (Math.abs(dragX - targetX) < TARGET_ZONE_WIDTH && !completed) {
        Animated.spring(targetScale, {
          toValue: 1.2,
          useNativeDriver: true,
        }).start();
      } else {
        Animated.spring(targetScale, {
          toValue: 1,
          useNativeDriver: true,
        }).start();
      }
    });

    return () => {
      pan.x.removeListener(listenerId);
    };
  }, [pan.x, targetScale, completed]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset({
          x: (pan.x as any)._value,
          y: (pan.y as any)._value,
        });
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: () => {
        pan.flattenOffset();
        const dragX = (pan.x as any)._value;
        const targetX = width - 150;
        
        if (Math.abs(dragX - targetX) < TARGET_ZONE_WIDTH && !completed) {
          setCompleted(true);
          Animated.spring(pan, {
            toValue: { x: targetX, y: 0 },
            useNativeDriver: false,
          }).start(() => {
            setTimeout(() => {
              onInteractionComplete();
            }, 800);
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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          拖动整理情绪
        </ThemedText>
        <ThemedText style={styles.hint}>
          将情绪卡片拖到右侧的收藏区
        </ThemedText>
      </View>

      <View style={styles.dragArea}>
        <Animated.View
          style={[
            styles.draggable,
            {
              transform: [
                { translateX: pan.x },
                { translateY: pan.y },
              ],
            },
          ]}
          {...panResponder.panHandlers}>
          <View style={[styles.card, { backgroundColor: MoodColors.happy }]}>
            <ThemedText style={styles.cardEmoji}>😊</ThemedText>
            <ThemedText style={styles.cardText}>开心时刻</ThemedText>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.targetZone,
            {
              transform: [{ scale: targetScale }],
            },
          ]}>
          <ThemedText style={styles.targetEmoji}>
            {completed ? '✨' : '⭐'}
          </ThemedText>
          <ThemedText style={styles.targetText}>
            {completed ? '收藏成功' : '拖到这里'}
          </ThemedText>
        </Animated.View>
      </View>

      {completed && (
        <View style={[styles.successCard, { backgroundColor: MoodColors.surprised }]}>
          <ThemedText style={styles.successText}>
            🎉 太棒了！你可以通过拖动来整理和分类日记
          </ThemedText>
        </View>
      )}

      <View style={styles.tipCard}>
        <ThemedText style={styles.tipTitle}>💡 实用场景</ThemedText>
        <ThemedText style={styles.tipText}>
          • 拖动日记到不同的合集{'\n'}
          • 调整日记在时间轴上的位置{'\n'}
          • 快速归档重要记忆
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
  dragArea: {
    height: 200,
    position: 'relative',
  },
  draggable: {
    position: 'absolute',
    left: 20,
    top: 50,
    zIndex: 10,
  },
  card: {
    width: 120,
    height: 120,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  cardEmoji: {
    fontSize: 40,
    lineHeight: 40,
  },
  cardText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  targetZone: {
    position: 'absolute',
    right: 20,
    top: 50,
    width: 120,
    height: 120,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: MoodColors.surprised,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 249, 196, 0.3)',
  },
  targetEmoji: {
    fontSize: 32,
  },
  targetText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  successCard: {
    padding: 20,
    borderRadius: 16,
  },
  successText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 20,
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
    lineHeight: 22,
  },
});
