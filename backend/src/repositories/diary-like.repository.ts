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
 * @fileoverview DiaryLike repository for data access
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { DiaryLike } from '../models/atmosphere.model.js';

/**
 * Repository for diary like data access
 */
export class DiaryLikeRepository extends BaseRepository<DiaryLike> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'diary_likes');
  }

  /**
   * Find a like record by diary and user
   * @param diaryId - The diary ID
   * @param userId - The user ID
   * @returns The like record or null if not found
   * @throws DatabaseError if the query fails
   */
  async findByDiaryAndUser(diaryId: string, userId: string): Promise<DiaryLike | null> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('diary_id', diaryId)
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new DatabaseError(`Failed to find diary like: ${error.message}`);
    }

    return data as DiaryLike | null;
  }

  /**
   * Count likes for a diary
   * @param diaryId - The diary ID
   * @returns The number of likes
   * @throws DatabaseError if the query fails
   */
  async countByDiary(diaryId: string): Promise<number> {
    const { count, error } = await this.supabase
      .from(this.tableName)
      .select('*', { count: 'exact', head: true })
      .eq('diary_id', diaryId);

    if (error) {
      throw new DatabaseError(`Failed to count diary likes: ${error.message}`);
    }

    return count || 0;
  }

  /**
   * Batch count likes for multiple diaries (optimized for reducing database round trips)
   * @param diaryIds - Array of diary IDs
   * @returns Map of diary ID to like count
   * @throws DatabaseError if the query fails
   */
  async countByDiaries(diaryIds: string[]): Promise<Map<string, number>> {
    if (diaryIds.length === 0) {
      return new Map();
    }

    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('diary_id')
      .in('diary_id', diaryIds);

    if (error) {
      throw new DatabaseError(`Failed to count diary likes: ${error.message}`);
    }

    // Count likes per diary
    const likeCounts = new Map<string, number>();
    for (const item of data) {
      const diaryId = item.diary_id;
      likeCounts.set(diaryId, (likeCounts.get(diaryId) || 0) + 1);
    }

    return likeCounts;
  }
}
