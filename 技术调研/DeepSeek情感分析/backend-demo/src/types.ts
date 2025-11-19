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

export type EmotionPreset = 'happy' | 'calm' | 'emo' | 'tired' | 'excited';

export interface WeatherSnapshot {
  code: string;
  text: string;
  temperature: number;
}

export interface DiaryInput {
  content: string;
  timestamp: string;
  weather: WeatherSnapshot;
  location: string;
  emotionHint: EmotionPreset;
  tags: string[];
}

export interface SentimentResult {
  label: 'positive' | 'neutral' | 'negative';
  score: number;
  reasons: string[];
}

export interface EntityMap {
  people: string[];
  places: string[];
  events: string[];
}

export interface DiaryAnalysis {
  sentiment: SentimentResult;
  keywords: string[];
  entities: EntityMap;
  recommendedThemeId: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
  };
  background: {
    image?: string;
    gradient: string;
    texture: string;
  };
  animation: {
    type: 'breathing' | 'sparkle' | 'glow' | 'none';
    intensity: 'subtle' | 'medium' | 'bold';
  };
  description: string;
}

export interface DiaryEntry extends DiaryInput {
  id: string;
  createdAt: string;
  theme: ThemeConfig;
  analysis: DiaryAnalysis;
}

export interface EmotionPoint {
  date: string;
  emotion: EmotionPreset;
  intensity: number;
  sentimentScore: number;
}

export interface KeywordWeight {
  text: string;
  weight: number;
}

export interface AnalyticsSummary {
  emotionDistribution: Record<EmotionPreset, number>;
  trend: EmotionPoint[];
  keywordCloud: KeywordWeight[];
  associations: {
    people: Record<string, number>;
    places: Record<string, number>;
    events: Record<string, number>;
  };
  popularThemes: ThemeConfig[];
}

