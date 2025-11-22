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
 * @fileoverview 动画工具函数 - 遵循氛围化视觉语言设计
 * @author 甘智斌
 * @created 2025
 */

import { Animated, Easing } from 'react-native';
import { VisualElements } from '@/constants/theme';

/**
 * 卡片点击放大动画
 * 点击卡片时，卡片轻微放大（1.02 倍），带渐变过渡，增强触摸反馈
 */
export function createCardPressAnimation(animatedValue: Animated.Value) {
  return {
    pressIn: () => {
      Animated.spring(animatedValue, {
        toValue: VisualElements.animation.cardScale,
        useNativeDriver: true,
        friction: 8,
        tension: 100,
      }).start();
    },
    pressOut: () => {
      Animated.spring(animatedValue, {
        toValue: 1,
        useNativeDriver: true,
        friction: 8,
        tension: 100,
      }).start();
    },
  };
}

/**
 * 情绪标签弹跳动画
 * 点击时颜色加深，带轻微弹跳效果，增加互动趣味性
 */
export function createMoodTagBounceAnimation(animatedValue: Animated.Value) {
  return () => {
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 1.1,
        duration: VisualElements.animation.duration.fast,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: VisualElements.animation.duration.fast,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  };
}

/**
 * 保存日记动画
 * 卡片从输入区向上弹出，然后缩小到时间轴对应位置
 */
export function createSaveDiaryAnimation(
  translateY: Animated.Value,
  scale: Animated.Value,
  onComplete?: () => void
) {
  return () => {
    Animated.sequence([
      // 向上弹出
      Animated.timing(translateY, {
        toValue: -100,
        duration: VisualElements.animation.duration.normal,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      // 缩小并移动到时间轴
      Animated.parallel([
        Animated.timing(scale, {
          toValue: 0.8,
          duration: VisualElements.animation.duration.normal,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: -300,
          duration: VisualElements.animation.duration.normal,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start(onComplete);
  };
}

/**
 * 切换记录模式动画
 * 平滑横向滑动，带轻微缩放效果
 */
export function createModeSwitchAnimation(
  translateX: Animated.Value,
  scale: Animated.Value,
  toValue: number
) {
  return () => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue,
        duration: VisualElements.animation.duration.normal,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 0.95,
          duration: VisualElements.animation.duration.normal / 2,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: VisualElements.animation.duration.normal / 2,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };
}
