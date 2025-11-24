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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

/**
 * 氛围化视觉语言设计系统
 * 核心原则：「整体柔和，局部点睛」，配色与情绪强绑定，让视觉直接传递氛围
 */

import { Platform } from 'react-native';

// 情绪类型定义
export type MoodType = 'happy' | 'calm' | 'healing' | 'irritated' | 'sad' | 'tired' | 'surprised' | 'normal' | 'joy' | 'excited' | 'focus';

// 主色调：低饱和的「雾霾蓝」，传递平静、治愈的基调
const primaryColor = '#B3C6E7';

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
  joy: '#FFE0B2',        // 喜悦：浅橙（同happy）
  excited: '#FFD54F',    // 兴奋：金黄
  focus: '#B2DFDB',      // 专注：浅青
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
    // 主色调
    primary: primaryColor,
    
    // 文字颜色
    text: NeutralColors.black,
    textSecondary: NeutralColors.darkGray,
    
    // 背景颜色
    background: NeutralColors.white,
    backgroundSecondary: NeutralColors.lightGray,
    
    // 边框颜色
    border: NeutralColors.lightGray,
    
    // 图标颜色
    icon: NeutralColors.darkGray,
    iconActive: primaryColor,
    
    // Tab 导航颜色
    tabIconDefault: NeutralColors.darkGray,
    tabIconSelected: primaryColor,
    
    // 情绪色
    mood: MoodColors,
    
    // 兼容旧版
    tint: primaryColor,
  },
  dark: {
    // 主色调（暗色模式下稍微调整）
    primary: '#8FA8CC',
    
    // 文字颜色
    text: '#ECEDEE',
    textSecondary: '#9BA1A6',
    
    // 背景颜色
    background: '#151718',
    backgroundSecondary: '#1F2426',
    
    // 边框颜色
    border: '#2A2E32',
    
    // 图标颜色
    icon: '#9BA1A6',
    iconActive: '#8FA8CC',
    
    // Tab 导航颜色
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#8FA8CC',
    
    // 情绪色（暗色模式下保持一致，但可以根据需要调整）
    mood: MoodColors,
    
    // 兼容旧版
    tint: '#8FA8CC',
  },
};

// 字体设计：无衬线字体，简洁易读
export const Fonts = Platform.select({
  ios: {
    /** iOS 苹方字体 */
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  android: {
    /** Android 思源黑体 */
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif',
    mono: 'monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

// 文字层级
export const Typography = {
  // 日记标题/卡片文案
  title: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  // 辅助文字（时间、地点、标签）
  caption: {
    fontSize: 12,
    fontWeight: '300' as const,
    lineHeight: 18,
    color: NeutralColors.darkGray,
  },
  captionMedium: {
    fontSize: 14,
    fontWeight: '300' as const,
    lineHeight: 21,
    color: NeutralColors.darkGray,
  },
  // 输入框文字
  input: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24, // 行高 1.5
  },
};

// 视觉元素设计
export const VisualElements = {
  // 圆角设计
  borderRadius: {
    icon: 4,      // 图标圆角
    card: 12,     // 卡片圆角
    button: 8,    // 按钮圆角
  },
  // 阴影设计（轻微阴影，增强层次感）
  shadow: {
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3, // Android 阴影
    },
  },
  // 动效参数
  animation: {
    // 卡片放大倍数
    cardScale: 1.02,
    // 动画时长
    duration: {
      fast: 200,
      normal: 300,
      slow: 500,
    },
  },
};
