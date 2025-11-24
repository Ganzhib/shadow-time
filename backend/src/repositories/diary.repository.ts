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
 * @fileoverview Diary repository for database operations
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { Diary, DiaryListQuery } from '../models/diary.model.js';

/**
 * Repository for diary-related database operations
 */
export class DiaryRepository extends BaseRepository<Diary> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'diaries');
  }

  /**
   * Find diaries by user ID with filtering, searching, and pagination
   * @param userId - The user ID
   * @param query - Query parameters for filtering and pagination
   * @returns Paginated diary items and total count
   */
  async findByUserId(
    userId: string,
    query: DiaryListQuery
  ): Promise<{ items: Diary[]; total: number }> {
    let queryBuilder = this.supabase
      .from(this.tableName)
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    // Apply mood filter
    if (query.mood) {
      queryBuilder = queryBuilder.eq('mood', query.mood);
    }

    // Apply scene filter
    if (query.scene) {
      queryBuilder = queryBuilder.eq('scene', query.scene);
    }

    // Apply visibility filter
    if (query.visibility) {
      queryBuilder = queryBuilder.eq('visibility', query.visibility);
    }

    // Apply search filter (search in title and content)
    if (query.search) {
      queryBuilder = queryBuilder.or(
        `title.ilike.%${query.search}%,content.ilike.%${query.search}%`
      );
    }

    // Apply date range filters
    if (query.startDate) {
      queryBuilder = queryBuilder.gte('created_at', query.startDate);
    }

    if (query.endDate) {
      queryBuilder = queryBuilder.lte('created_at', query.endDate);
    }

    // Apply pagination
    const page = query.page || 1;
    const pageSize = query.pageSize || 20;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await queryBuilder.range(from, to);

    if (error) {
      throw new DatabaseError(`Failed to find diaries: ${error.message}`);
    }

    return {
      items: data as Diary[],
      total: count || 0,
    };
  }

  /**
   * Find diaries within a date range
   * @param userId - The user ID
   * @param startDate - Start date (ISO string)
   * @param endDate - End date (ISO string)
   * @returns Array of diaries in chronological order
   */
  async findByDateRange(
    userId: string,
    startDate: string,
    endDate: string
  ): Promise<Diary[]> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate)
      .lte('created_at', endDate)
      .order('created_at', { ascending: true });

    if (error) {
      throw new DatabaseError(`Failed to find by date range: ${error.message}`);
    }

    return data as Diary[];
  }

  /**
   * Find public diaries with filtering and pagination
   * @param query - Query parameters for filtering and pagination
   * @returns Paginated public diary items and total count
   */
  async findPublicDiaries(
    query: DiaryListQuery
  ): Promise<{ items: Diary[]; total: number }> {
    let queryBuilder = this.supabase
      .from(this.tableName)
      .select('*', { count: 'exact' })
      .eq('visibility', 'public')
      .order('created_at', { ascending: false });

    // Apply mood filter
    if (query.mood) {
      queryBuilder = queryBuilder.eq('mood', query.mood);
    }

    // Apply scene filter
    if (query.scene) {
      queryBuilder = queryBuilder.eq('scene', query.scene);
    }

    // Apply search filter
    if (query.search) {
      queryBuilder = queryBuilder.or(
        `title.ilike.%${query.search}%,content.ilike.%${query.search}%`
      );
    }

    // Apply pagination
    const page = query.page || 1;
    const pageSize = query.pageSize || 20;
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const { data, error, count } = await queryBuilder.range(from, to);

    if (error) {
      throw new DatabaseError(`Failed to find public diaries: ${error.message}`);
    }

    return {
      items: data as Diary[],
      total: count || 0,
    };
  }
}
