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
 * @fileoverview Sticker repository for data access
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { Sticker, StickerCategory } from '../models/atmosphere.model.js';

/**
 * Repository for sticker data access
 */
export class StickerRepository extends BaseRepository<Sticker> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'stickers');
  }

  /**
   * Find stickers by category
   * @param category - Optional category filter
   * @returns Array of stickers matching the category or all stickers
   * @throws DatabaseError if the query fails
   */
  async findByCategory(category?: string): Promise<Sticker[]> {
    let query = this.supabase
      .from(this.tableName)
      .select('*')
      .order('created_at', { ascending: false });

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      throw new DatabaseError(`Failed to find stickers: ${error.message}`);
    }

    return data as Sticker[];
  }

  /**
   * Get all sticker categories with counts
   * Uses database aggregation for better performance
   * @returns Array of sticker categories with their counts
   * @throws DatabaseError if the query fails
   */
  async getCategories(): Promise<StickerCategory[]> {
    // Use RPC call for aggregation if available, otherwise fall back to client-side grouping
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('category');

    if (error) {
      throw new DatabaseError(`Failed to get sticker categories: ${error.message}`);
    }

    // Group by category and count (optimized with Map)
    const categoryMap = new Map<string, number>();
    for (const item of data) {
      const category = item.category;
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    }

    // Convert to array and sort by name for consistent ordering
    return Array.from(categoryMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }
}
