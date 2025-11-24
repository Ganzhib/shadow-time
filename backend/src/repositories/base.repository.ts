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
 * @fileoverview Base repository class with common CRUD operations
 * @author 甘智斌
 * @created 2025
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { DatabaseError } from '../utils/errors.js';

/**
 * Base repository class that provides common CRUD operations
 * All specific repositories should extend this class
 */
export abstract class BaseRepository<T> {
  protected readonly supabase: SupabaseClient;
  protected readonly tableName: string;

  constructor(supabase: SupabaseClient, tableName: string) {
    this.supabase = supabase;
    this.tableName = tableName;
  }

  /**
   * Find a record by its ID
   * @param id - The record ID
   * @returns The record if found, null otherwise
   * @throws DatabaseError if the query fails
   */
  async findById(id: string): Promise<T | null> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .single();

    // PGRST116 is the error code for "no rows returned"
    if (error && error.code !== 'PGRST116') {
      throw new DatabaseError(`Failed to find by id: ${error.message}`);
    }

    return data as T | null;
  }

  /**
   * Create a new record
   * @param input - The data to create
   * @returns The created record
   * @throws DatabaseError if the creation fails
   */
  async create(input: Partial<T>): Promise<T> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .insert(input)
      .select()
      .single();

    if (error) {
      throw new DatabaseError(`Failed to create: ${error.message}`);
    }

    return data as T;
  }

  /**
   * Update a record by its ID
   * @param id - The record ID
   * @param input - The data to update
   * @returns The updated record
   * @throws DatabaseError if the update fails
   */
  async update(id: string, input: Partial<T>): Promise<T> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new DatabaseError(`Failed to update: ${error.message}`);
    }

    return data as T;
  }

  /**
   * Delete a record by its ID
   * @param id - The record ID
   * @throws DatabaseError if the deletion fails
   */
  async delete(id: string): Promise<void> {
    const { error } = await this.supabase
      .from(this.tableName)
      .delete()
      .eq('id', id);

    if (error) {
      throw new DatabaseError(`Failed to delete: ${error.message}`);
    }
  }
}
