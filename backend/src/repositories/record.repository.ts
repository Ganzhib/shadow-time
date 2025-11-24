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
 * @fileoverview Record repository for database operations
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { RecordEntry } from '../models/record.model.js';

/**
 * Repository for record-related database operations
 */
export class RecordRepository extends BaseRepository<RecordEntry> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'records');
  }

  /**
   * Find draft record by user ID
   * @param userId - The user ID
   * @returns The draft record if found, null otherwise
   */
  async findDraftByUserId(userId: string): Promise<RecordEntry | null> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId)
      .eq('is_draft', true)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      throw new DatabaseError(`Failed to find draft: ${error.message}`);
    }

    return data as RecordEntry | null;
  }

  /**
   * Delete all draft records for a user
   * @param userId - The user ID
   */
  async deleteDraftsByUserId(userId: string): Promise<void> {
    const { error } = await this.supabase
      .from(this.tableName)
      .delete()
      .eq('user_id', userId)
      .eq('is_draft', true);

    if (error) {
      throw new DatabaseError(`Failed to delete drafts: ${error.message}`);
    }
  }
}
