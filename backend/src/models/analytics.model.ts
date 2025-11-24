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
 * @fileoverview Analytics data models and TypeScript interfaces
 * @author 甘智斌
 * @created 2025
 */

/**
 * Mood distribution data showing count and percentage for each mood
 */
export interface MoodDistribution {
  mood: string;
  count: number;
  percentage: number;
}

/**
 * Record frequency data for a specific date
 */
export interface RecordFrequency {
  date: string;
  count: number;
}

/**
 * Keyword data with frequency weight
 */
export interface Keyword {
  word: string;
  weight: number;
}

/**
 * Statistics summary including totals and streaks
 */
export interface Statistics {
  totalDiaries: number;
  totalRecords: number;
  currentStreak: number;
  longestStreak: number;
}

/**
 * Mood trend data point for time-series analysis
 */
export interface MoodTrend {
  date: string;
  mood: string;
  score: number;
}

/**
 * Activity heatmap data point
 */
export interface ActivityHeatmap {
  date: string;
  count: number;
  level: number; // 0-4 intensity level
}

/**
 * AI-generated insight
 */
export interface Insight {
  type: 'mood' | 'activity' | 'keyword' | 'general';
  title: string;
  description: string;
  data?: any;
}

/**
 * Query parameters for analytics endpoints
 */
export interface AnalyticsQuery {
  startDate?: string;
  endDate?: string;
  limit?: number;
}
