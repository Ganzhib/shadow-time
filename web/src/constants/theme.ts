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
 * @fileoverview 氛围化视觉语言设计系统 - 与 Mobile 端保持一致
 * @author 甘智斌
 * @created 2025
 */

// 情绪类型定义
export type MoodType = 'happy' | 'calm' | 'healing' | 'irritated' | 'sad' | 'tired' | 'surprised' | 'normal';

// 主色调：低饱和的「雾霾蓝」，传递平静、治愈的基调
export const primaryColor = '#B3C6E7';

// 情绪色系统：为每种情绪匹配专属颜色
export const MoodColors: Record<MoodType, string> = {
  happy: '#FFE0B2',      // 开心：浅橙
  calm: '#C8E6C9',       // 平静：浅绿
  healing: '#E1BEE7',    // 治愈：浅紫
  irritated: '#FFCDD2',  // 烦躁：浅红
  sad: '#BBDEFB',        // 难过：浅灰蓝
  tired: '#D7CCC8',      // 疲惫：浅棕
  surprised: '#FFF9C4',  // 惊喜：浅黄
  normal: '#F5F5F5',     // 普通：浅灰
};

// 中性色系统
export const NeutralColors = {
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  darkGray: '#616161',
  black: '#212121',
};

// 主题颜色配置
export const Colors = {
  light: {
    primary: primaryColor,
    text: NeutralColors.black,
    textSecondary: NeutralColors.darkGray,
    background: NeutralColors.white,
    backgroundSecondary: NeutralColors.lightGray,
    border: NeutralColors.lightGray,
    mood: MoodColors,
  },
  dark: {
    primary: '#8FA8CC',
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    background: '#151718',
    backgroundSecondary: '#1F2426',
    border: '#2A2E32',
    mood: MoodColors,
  },
};

// 文字层级
export const Typography = {
  title: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '24px',
  },
  caption: {
    fontSize: '12px',
    fontWeight: '300',
    lineHeight: '18px',
    color: NeutralColors.darkGray,
  },
  captionMedium: {
    fontSize: '14px',
    fontWeight: '300',
    lineHeight: '21px',
    color: NeutralColors.darkGray,
  },
  input: {
    fontSize: '16px',
    fontWeight: '400',
    lineHeight: '24px',
  },
};

// 视觉元素设计
export const VisualElements = {
  borderRadius: {
    icon: '4px',
    card: '12px',
    button: '8px',
  },
  shadow: {
    card: '0 2px 8px rgba(0, 0, 0, 0.1)',
  },
  animation: {
    cardScale: 1.02,
    duration: {
      fast: 200,
      normal: 300,
      slow: 500,
    },
  },
};

// 情绪标签映射
export const MoodLabels: Record<MoodType, string> = {
  happy: '开心',
  calm: '平静',
  healing: '治愈',
  irritated: '烦躁',
  sad: '难过',
  tired: '疲惫',
  surprised: '惊喜',
  normal: '普通',
};

// 情绪图标映射
export const MoodIcons: Record<MoodType, string> = {
  happy: '🌤️',
  calm: '🌫️',
  healing: '💜',
  irritated: '😤',
  sad: '🌧️',
  tired: '😴',
  surprised: '✨',
  normal: '😐',
};
