/**
 * Mock implementation of Analytics API
 * Generates realistic analytics data from mock diaries
 */

import { delay } from '../../base';
import type {
  MoodDistribution,
  RecordFrequency,
  Keyword,
  Statistics,
  MoodTrend,
  ActivityHeatmap,
  Insight,
  AnalyticsQuery,
} from '../../types';

/**
 * Get mood distribution
 */
export const getMoodDistribution = async (
  query: AnalyticsQuery = {}
): Promise<MoodDistribution[]> => {
  await delay(200);

  return [
    { mood: 'joy', count: 15, percentage: 30 },
    { mood: 'calm', count: 12, percentage: 24 },
    { mood: 'focus', count: 10, percentage: 20 },
    { mood: 'excited', count: 8, percentage: 16 },
    { mood: 'sad', count: 5, percentage: 10 },
  ];
};

/**
 * Get record frequency
 */
export const getRecordFrequency = async (
  query: AnalyticsQuery = {}
): Promise<RecordFrequency[]> => {
  await delay(200);

  const data: RecordFrequency[] = [];
  const today = new Date();
  
  // Generate last 30 days
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Random count between 0-5
    const count = Math.floor(Math.random() * 6);
    data.push({ date: dateStr, count });
  }

  return data;
};

/**
 * Get keywords
 */
export const getKeywords = async (query: AnalyticsQuery = {}): Promise<Keyword[]> => {
  await delay(200);

  return [
    { text: 'coding', weight: 10 },
    { text: 'coffee', weight: 8 },
    { text: 'sunset', weight: 7 },
    { text: 'work', weight: 6 },
    { text: 'friends', weight: 5 },
    { text: 'rain', weight: 5 },
    { text: 'study', weight: 4 },
    { text: 'night', weight: 4 },
    { text: 'run', weight: 3 },
    { text: 'sea', weight: 3 },
  ];
};

/**
 * Get statistics
 */
export const getStatistics = async (query: AnalyticsQuery = {}): Promise<Statistics> => {
  await delay(200);

  return {
    totalDiaries: 42,
    totalRecords: 156,
    currentStreak: 7,
    longestStreak: 21,
    averageMood: 7.5,
  };
};

/**
 * Get mood trends
 */
export const getMoodTrends = async (query: AnalyticsQuery = {}): Promise<MoodTrend[]> => {
  await delay(200);

  const data: MoodTrend[] = [];
  const today = new Date();
  const moods = ['joy', 'calm', 'focus', 'excited', 'sad'];

  // Generate last 14 days
  for (let i = 13; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const mood = moods[Math.floor(Math.random() * moods.length)];
    const sentiment = Math.random() * 10; // 0-10 scale
    
    data.push({ date: dateStr, mood, sentiment });
  }

  return data;
};

/**
 * Get activity heatmap
 */
export const getActivityHeatmap = async (
  query: AnalyticsQuery = {}
): Promise<ActivityHeatmap[]> => {
  await delay(200);

  const data: ActivityHeatmap[] = [];
  const today = new Date();

  // Generate last 365 days
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    // Random value between 0-10
    const value = Math.floor(Math.random() * 11);
    data.push({ date: dateStr, value });
  }

  return data;
};

/**
 * Get insights
 */
export const getInsights = async (query: AnalyticsQuery = {}): Promise<Insight[]> => {
  await delay(200);

  return [
    {
      type: 'mood',
      title: '情绪趋势向好',
      description: '最近一周你的整体情绪呈上升趋势，保持这个状态！',
      data: { trend: 'up', percentage: 15 },
    },
    {
      type: 'activity',
      title: '记录习惯稳定',
      description: '你已经连续7天记录日记，坚持得很好！',
      data: { streak: 7 },
    },
    {
      type: 'keyword',
      title: '高频关键词',
      description: '本周你最常提到的是"coding"和"coffee"',
      data: { keywords: ['coding', 'coffee'] },
    },
    {
      type: 'pattern',
      title: '活跃时段',
      description: '你通常在晚上9-11点最活跃',
      data: { peakHours: [21, 22, 23] },
    },
  ];
};

/**
 * Mock Analytics API object
 */
export const mockAnalyticsAPI = {
  getMoodDistribution,
  getRecordFrequency,
  getKeywords,
  getStatistics,
  getMoodTrends,
  getActivityHeatmap,
  getInsights,
};
