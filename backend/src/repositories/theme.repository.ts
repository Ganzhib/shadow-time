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
 * @fileoverview Theme repository for data access
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { Theme } from '../models/theme.model.js';

/**
 * Repository for theme data access
 */
export class ThemeRepository extends BaseRepository<Theme> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'themes');
  }

  /**
   * Find all themes
   * @returns Array of all themes
   * @throws DatabaseError if the query fails
   */
  async findAll(): Promise<Theme[]> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      throw new DatabaseError(`Failed to find all themes: ${error.message}`);
    }

    return data as Theme[];
  }
}
