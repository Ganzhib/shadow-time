/**
 * Real API implementation of Analytics module
 * Handles analytics data retrieval
 */

import { request } from './index';
import type {
  MoodDistribution,
  RecordFrequency,
  Keyword,
  Statistics,
  MoodTrend,
  ActivityHeatmap,
  Insight,
  AnalyticsQuery,
} from '../types';

/**
 * Get mood distribution
 */
export const getMoodDistribution = async (
  query: AnalyticsQuery = {}
): Promise<MoodDistribution[]> => {
  return await request<MoodDistribution[]>('/api/analytics/mood-distribution', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get record frequency
 */
export const getRecordFrequency = async (
  query: AnalyticsQuery = {}
): Promise<RecordFrequency[]> => {
  return await request<RecordFrequency[]>('/api/analytics/record-frequency', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get keywords
 */
export const getKeywords = async (query: AnalyticsQuery = {}): Promise<Keyword[]> => {
  return await request<Keyword[]>('/api/analytics/keywords', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get statistics
 */
export const getStatistics = async (query: AnalyticsQuery = {}): Promise<Statistics> => {
  return await request<Statistics>('/api/analytics/statistics', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get mood trends
 */
export const getMoodTrends = async (query: AnalyticsQuery = {}): Promise<MoodTrend[]> => {
  return await request<MoodTrend[]>('/api/analytics/mood-trends', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get activity heatmap
 */
export const getActivityHeatmap = async (
  query: AnalyticsQuery = {}
): Promise<ActivityHeatmap[]> => {
  return await request<ActivityHeatmap[]>('/api/analytics/activity-heatmap', {
    method: 'GET',
    params: query,
  });
};

/**
 * Get insights
 */
export const getInsights = async (query: AnalyticsQuery = {}): Promise<Insight[]> => {
  return await request<Insight[]>('/api/analytics/insights', {
    method: 'GET',
    params: query,
  });
};

/**
 * Real Analytics API object
 */
export const realAnalyticsAPI = {
  getMoodDistribution,
  getRecordFrequency,
  getKeywords,
  getStatistics,
  getMoodTrends,
  getActivityHeatmap,
  getInsights,
};
