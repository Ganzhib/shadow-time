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

import { DiaryInput, EmotionPreset, SentimentResult, ThemeConfig } from './types';

const BASE_THEMES: Record<string, ThemeConfig> = {
  'dawn-warm-glow': {
    id: 'dawn-warm-glow',
    name: '晨光暖调',
    palette: {
      primary: '#FFB347',
      secondary: '#FFD194',
      accent: '#FF8C69',
      text: '#2D1B12'
    },
    background: {
      gradient: 'linear-gradient(135deg, #FFD194 0%, #D1913C 100%)',
      texture: 'soft-grain',
      image: undefined
    },
    animation: {
      type: 'breathing',
      intensity: 'subtle'
    },
    description: '清晨与晴天绑定的暖橙氛围，适合开心/兴奋情绪。'
  },
  'midnight-blue': {
    id: 'midnight-blue',
    name: '静谧深蓝',
    palette: {
      primary: '#0F2027',
      secondary: '#203A43',
      accent: '#2C5364',
      text: '#E0E8F0'
    },
    background: {
      gradient: 'linear-gradient(160deg,#0F2027 0%,#203A43 50%,#2C5364 100%)',
      texture: 'star-dust',
      image: undefined
    },
    animation: {
      type: 'glow',
      intensity: 'subtle'
    },
    description: '深夜/阴天的冷静主题，输入时可添加荧光轨迹感。'
  },
  'rainy-soft-focus': {
    id: 'rainy-soft-focus',
    name: '雨幕柔焦',
    palette: {
      primary: '#5F6F94',
      secondary: '#CAD3C8',
      accent: '#90AFC5',
      text: '#1F1F1F'
    },
    background: {
      gradient: 'linear-gradient(180deg,#A7BFE8 0%,#6190E8 100%)',
      texture: 'rain-gloss',
      image: undefined
    },
    animation: {
      type: 'sparkle',
      intensity: 'medium'
    },
    description: '适合雨天/emo 情绪，卡片会有细腻的雨滴模糊。'
  },
  'focus-studio': {
    id: 'focus-studio',
    name: '书房专注',
    palette: {
      primary: '#D2B48C',
      secondary: '#F5E8C7',
      accent: '#8B5E34',
      text: '#3B2F2F'
    },
    background: {
      gradient: 'linear-gradient(135deg,#F5E8C7 0%,#E0C097 100%)',
      texture: 'paper-fiber',
      image: undefined
    },
    animation: {
      type: 'none',
      intensity: 'subtle'
    },
    description: '适合整理/复盘场景，类似 Web 端“书房模式”。'
  }
};

const WEATHER_TO_THEME: Record<string, string> = {
  晴: 'dawn-warm-glow',
  多云: 'focus-studio',
  阴: 'midnight-blue',
  雨: 'rainy-soft-focus'
};

const EMOTION_TO_THEME: Record<EmotionPreset, string> = {
  happy: 'dawn-warm-glow',
  excited: 'dawn-warm-glow',
  calm: 'focus-studio',
  tired: 'midnight-blue',
  emo: 'rainy-soft-focus'
};

export function resolveTheme(input: DiaryInput, sentiment: SentimentResult): ThemeConfig {
  const timeHour = new Date(input.timestamp).getHours();
  const isNight = timeHour >= 20 || timeHour < 6;
  const weatherTheme = Object.entries(WEATHER_TO_THEME).find(([key]) =>
    input.weather.text.includes(key)
  );

  const primaryChoice =
    (weatherTheme && BASE_THEMES[weatherTheme[1]]) ??
    BASE_THEMES[EMOTION_TO_THEME[input.emotionHint]];

  if (isNight && sentiment.label !== 'positive') {
    return BASE_THEMES['midnight-blue'];
  }

  if (sentiment.label === 'positive' && input.emotionHint === 'happy') {
    return { ...BASE_THEMES['dawn-warm-glow'], description: '今晚也要开心记录～' };
  }

  return primaryChoice;
}

export function listThemes(): ThemeConfig[] {
  return Object.values(BASE_THEMES);
}

export function getThemeById(id: string): ThemeConfig | undefined {
  return BASE_THEMES[id];
}

