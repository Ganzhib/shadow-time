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
 * @fileoverview Analytics service for data analysis and insights
 * @author 甘智斌
 * @created 2025
 */

import type { DiaryRepository } from '../repositories/diary.repository.js';
import type { RecordRepository } from '../repositories/record.repository.js';
import { extractDate, daysDifference } from '../utils/date.js';
import { extractWords } from '../utils/text.js';
import type {
  MoodDistribution,
  RecordFrequency,
  Keyword,
  Statistics,
  MoodTrend,
  ActivityHeatmap,
  Insight,
  AnalyticsQuery,
} from '../models/analytics.model.js';

/**
 * Service for analytics and data analysis operations
 */
export class AnalyticsService {
  constructor(
    private readonly diaryRepo: DiaryRepository,
    private readonly recordRepo: RecordRepository
  ) {}

  /**
   * Calculate mood distribution with count and percentage for each mood
   * @param userId - The user ID
   * @param query - Query parameters for date range
   * @returns Array of mood distribution data
   */
  async getMoodDistribution(
    userId: string,
    query: AnalyticsQuery
  ): Promise<MoodDistribution[]> {
    // Fetch diaries with optional date range filter
    const { items: diaries } = await this.diaryRepo.findByUserId(userId, {
      startDate: query.startDate,
      endDate: query.endDate,
      pageSize: 10000, // Get all diaries for analysis
    });

    // Count moods
    const moodCounts = new Map<string, number>();
    let total = 0;

    for (const diary of diaries) {
      if (diary.mood) {
        const count = moodCounts.get(diary.mood) || 0;
        moodCounts.set(diary.mood, count + 1);
        total++;
      }
    }

    // Calculate percentages
    const distribution: MoodDistribution[] = [];
    for (const [mood, count] of moodCounts.entries()) {
      distribution.push({
        mood,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100 * 100) / 100 : 0,
      });
    }

    // Sort by count descending
    distribution.sort((a, b) => b.count - a.count);

    return distribution;
  }

  /**
   * Get record frequency aggregated by date
   * @param userId - The user ID
   * @param query - Query parameters for date range
   * @returns Array of record frequency data
   */
  async getRecordFrequency(
    userId: string,
    query: AnalyticsQuery
  ): Promise<RecordFrequency[]> {
    // Fetch diaries with optional date range filter
    const { items: diaries } = await this.diaryRepo.findByUserId(userId, {
      startDate: query.startDate,
      endDate: query.endDate,
      pageSize: 10000,
    });

    // Group by date (YYYY-MM-DD)
    const frequencyMap = new Map<string, number>();

    for (const diary of diaries) {
      const date = extractDate(diary.created_at);
      const count = frequencyMap.get(date) || 0;
      frequencyMap.set(date, count + 1);
    }

    // Convert to array and sort by date
    const frequency: RecordFrequency[] = Array.from(frequencyMap.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return frequency;
  }

  /**
   * Extract and rank keywords from diary content
   * @param userId - The user ID
   * @param query - Query parameters for date range and limit
   * @returns Array of keywords with weights
   */
  async getKeywords(
    userId: string,
    query: AnalyticsQuery
  ): Promise<Keyword[]> {
    // Fetch diaries with optional date range filter
    const { items: diaries } = await this.diaryRepo.findByUserId(userId, {
      startDate: query.startDate,
      endDate: query.endDate,
      pageSize: 10000,
    });

    // Extract words from content
    const wordCounts = new Map<string, number>();

    for (const diary of diaries) {
      // Combine title and content
      const text = `${diary.title} ${diary.content}`;
      const words = extractWords(text);

      for (const word of words) {
        const count = wordCounts.get(word) || 0;
        wordCounts.set(word, count + 1);
      }
    }

    // Convert to array and sort by frequency
    const keywords: Keyword[] = Array.from(wordCounts.entries())
      .map(([word, weight]) => ({ word, weight }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, query.limit || 100);

    return keywords;
  }

  /**
   * Calculate statistics including totals and streaks
   * @param userId - The user ID
   * @returns Statistics summary
   */
  async getStatistics(userId: string): Promise<Statistics> {
    // Get all diaries sorted by date
    const { items: diaries, total: totalDiaries } = await this.diaryRepo.findByUserId(userId, {
      pageSize: 10000,
    });

    // Calculate current streak and longest streak
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    let lastDate: Date | null = null;

    // Sort diaries by date ascending
    const sortedDiaries = [...diaries].sort((a, b) => 
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );

    // Group by date
    const dateSet = new Set<string>();
    for (const diary of sortedDiaries) {
      const date = diary.created_at.split('T')[0];
      dateSet.add(date);
    }

    // Convert to sorted array
    const dates = Array.from(dateSet).sort();

    // Calculate streaks
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < dates.length; i++) {
      const currentDate = new Date(dates[i]);
      currentDate.setHours(0, 0, 0, 0);

      if (lastDate === null) {
        tempStreak = 1;
      } else {
        const dayDiff = daysDifference(lastDate, currentDate);
        
        if (dayDiff === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
        }
      }

      longestStreak = Math.max(longestStreak, tempStreak);
      lastDate = currentDate;
    }

    // Calculate current streak (from today backwards)
    if (dates.length > 0) {
      const lastDiaryDate = new Date(dates[dates.length - 1]);
      lastDiaryDate.setHours(0, 0, 0, 0);
      const daysSinceLastDiary = daysDifference(lastDiaryDate, today);

      if (daysSinceLastDiary <= 1) {
        // Count backwards from last date
        currentStreak = 1;
        for (let i = dates.length - 2; i >= 0; i--) {
          const currentDate = new Date(dates[i]);
          currentDate.setHours(0, 0, 0, 0);
          const nextDate = new Date(dates[i + 1]);
          nextDate.setHours(0, 0, 0, 0);
          const dayDiff = daysDifference(currentDate, nextDate);

          if (dayDiff === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
    }

    return {
      totalDiaries,
      totalRecords: totalDiaries, // For now, assume records = diaries
      currentStreak,
      longestStreak,
    };
  }

  /**
   * Get mood trends over time
   * @param userId - The user ID
   * @param query - Query parameters for date range
   * @returns Array of mood trend data points
   */
  async getMoodTrends(
    userId: string,
    query: AnalyticsQuery
  ): Promise<MoodTrend[]> {
    // Fetch diaries with optional date range filter
    const { items: diaries } = await this.diaryRepo.findByUserId(userId, {
      startDate: query.startDate,
      endDate: query.endDate,
      pageSize: 10000,
    });

    // Map moods to scores (simple mapping)
    const moodScores: Record<string, number> = {
      'happy': 5,
      'excited': 5,
      'joyful': 5,
      'content': 4,
      'calm': 4,
      'peaceful': 4,
      'neutral': 3,
      'okay': 3,
      'tired': 2,
      'sad': 1,
      'anxious': 1,
      'angry': 1,
      'depressed': 1,
    };

    const trends: MoodTrend[] = diaries
      .filter(diary => diary.mood)
      .map(diary => ({
        date: extractDate(diary.created_at),
        mood: diary.mood!,
        score: moodScores[diary.mood!.toLowerCase()] || 3,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    return trends;
  }

  /**
   * Get activity heatmap data
   * @param userId - The user ID
   * @param query - Query parameters for date range
   * @returns Array of activity heatmap data points
   */
  async getActivityHeatmap(
    userId: string,
    query: AnalyticsQuery
  ): Promise<ActivityHeatmap[]> {
    const frequency = await this.getRecordFrequency(userId, query);

    // Calculate max count for level calculation
    const maxCount = Math.max(...frequency.map(f => f.count), 1);

    // Convert to heatmap with intensity levels (0-4)
    const heatmap: ActivityHeatmap[] = frequency.map(f => ({
      date: f.date,
      count: f.count,
      level: Math.min(4, Math.floor((f.count / maxCount) * 5)),
    }));

    return heatmap;
  }

  /**
   * Generate insights based on user data
   * @param userId - The user ID
   * @returns Array of insights
   */
  async getInsights(userId: string): Promise<Insight[]> {
    const insights: Insight[] = [];

    // Get statistics
    const stats = await this.getStatistics(userId);

    // Insight: Current streak
    if (stats.currentStreak > 0) {
      insights.push({
        type: 'activity',
        title: 'Current Streak',
        description: `You've been journaling for ${stats.currentStreak} consecutive days! Keep it up!`,
        data: { streak: stats.currentStreak },
      });
    }

    // Insight: Longest streak
    if (stats.longestStreak > 7) {
      insights.push({
        type: 'activity',
        title: 'Longest Streak',
        description: `Your longest journaling streak is ${stats.longestStreak} days. That's impressive!`,
        data: { streak: stats.longestStreak },
      });
    }

    // Get mood distribution
    const moodDist = await this.getMoodDistribution(userId, {});

    // Insight: Dominant mood
    if (moodDist.length > 0) {
      const topMood = moodDist[0];
      insights.push({
        type: 'mood',
        title: 'Dominant Mood',
        description: `Your most common mood is "${topMood.mood}" (${topMood.percentage}% of entries)`,
        data: { mood: topMood.mood, percentage: topMood.percentage },
      });
    }

    // Get keywords
    const keywords = await this.getKeywords(userId, { limit: 5 });

    // Insight: Top keywords
    if (keywords.length > 0) {
      const topWords = keywords.slice(0, 3).map(k => k.word).join(', ');
      insights.push({
        type: 'keyword',
        title: 'Frequent Topics',
        description: `You often write about: ${topWords}`,
        data: { keywords: keywords.slice(0, 5) },
      });
    }

    // General insight
    if (stats.totalDiaries > 0) {
      insights.push({
        type: 'general',
        title: 'Total Entries',
        description: `You've created ${stats.totalDiaries} diary entries. Your journey is taking shape!`,
        data: { total: stats.totalDiaries },
      });
    }

    return insights;
  }
}
