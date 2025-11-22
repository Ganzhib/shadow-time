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
 * @fileoverview 情绪卡片组件 - 遵循氛围化视觉语言设计
 * @author 甘智斌
 * @created 2025
 */

import { memo, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors, type MoodType, NeutralColors, VisualElements } from '@/constants/theme';
import { createCardPressAnimation } from '@/utils/animations';

type MoodCardProps = {
  mood: MoodType;
  title: string;
  content: string;
  time?: string;
  location?: string;
  onPress?: () => void;
};

/**
 * 情绪卡片组件
 * - 采用圆角设计（圆角半径 12px）
 * - 轻微阴影，增强层次感
 * - 点击时轻微放大（1.02 倍），带渐变过渡
 * - 背景色与情绪强绑定
 */
export const MoodCard = memo(function MoodCard({
  mood,
  title,
  content,
  time,
  location,
  onPress,
}: MoodCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const animation = createCardPressAnimation(scaleAnim);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={animation.pressIn}
        onPressOut={animation.pressOut}
        style={[
          styles.card,
          { backgroundColor: MoodColors[mood] },
          VisualElements.shadow.card,
        ]}
      >
        {/* 标题 */}
        <ThemedText type="title" style={styles.title}>
          {title}
        </ThemedText>

        {/* 内容 */}
        <ThemedText style={styles.content} numberOfLines={3}>
          {content}
        </ThemedText>

        {/* 元信息 */}
        {(time || location) && (
          <View style={styles.meta}>
            {time && (
              <ThemedText type="caption" style={styles.metaText}>
                {time}
              </ThemedText>
            )}
            {location && (
              <ThemedText type="caption" style={styles.metaText}>
                📍 {location}
              </ThemedText>
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
    gap: 12,
  },
  title: {
    color: NeutralColors.black,
  },
  content: {
    color: NeutralColors.black,
    lineHeight: 24,
  },
  meta: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  metaText: {
    color: NeutralColors.darkGray,
  },
});
