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
 * @fileoverview UserTheme repository for data access
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { UserTheme } from '../models/theme.model.js';

/**
 * Repository for user theme preference data access
 */
export class UserThemeRepository extends BaseRepository<UserTheme> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'user_themes');
  }

  /**
   * Find user theme preference by user ID
   * @param userId - The user ID
   * @returns The user theme preference if found, null otherwise
   * @throws DatabaseError if the query fails
   */
  async findByUserId(userId: string): Promise<UserTheme | null> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId)
      .single();

    // PGRST116 is the error code for "no rows returned"
    if (error && error.code !== 'PGRST116') {
      throw new DatabaseError(`Failed to find user theme: ${error.message}`);
    }

    return data as UserTheme | null;
  }

  /**
   * Insert or update user theme preference (upsert)
   * @param userId - The user ID
   * @param themeId - The theme ID
   * @returns The upserted user theme preference
   * @throws DatabaseError if the upsert fails
   */
  async upsert(userId: string, themeId: string): Promise<UserTheme> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .upsert(
        {
          user_id: userId,
          theme_id: themeId,
          applied_at: new Date().toISOString(),
        },
        {
          onConflict: 'user_id',
        }
      )
      .select()
      .single();

    if (error) {
      throw new DatabaseError(`Failed to upsert user theme: ${error.message}`);
    }

    return data as UserTheme;
  }
}
