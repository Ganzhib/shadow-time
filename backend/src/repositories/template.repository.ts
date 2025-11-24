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
 * @fileoverview Template repository for data access
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { BaseRepository } from './base.repository.js';
import { DatabaseError } from '../utils/errors.js';
import type { Template } from '../models/atmosphere.model.js';

/**
 * Repository for template data access
 */
export class TemplateRepository extends BaseRepository<Template> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'templates');
  }

  /**
   * Find templates by category
   * @param category - Optional category filter
   * @returns Array of templates matching the category or all templates
   * @throws DatabaseError if the query fails
   */
  async findByCategory(category?: string): Promise<Template[]> {
    let query = this.supabase
      .from(this.tableName)
      .select('*')
      .order('created_at', { ascending: false });

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;

    if (error) {
      throw new DatabaseError(`Failed to find templates: ${error.message}`);
    }

    return data as Template[];
  }
}
