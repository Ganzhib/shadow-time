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
 * @fileoverview Diary service for business logic
 * @author 甘智斌
 * @created 2025
 */

import { DiaryRepository } from '../repositories/diary.repository.js';
import { NotFoundError, ForbiddenError } from '../utils/errors.js';
import { extractDate, getMonthRange } from '../utils/date.js';
import { buildPaginatedResponse } from '../utils/pagination.js';
import type {
  Diary,
  DiaryInput,
  DiaryListQuery,
  DiaryListResponse,
  DiaryCalendarResponse,
} from '../models/diary.model.js';

/**
 * Service for diary-related business logic
 */
export class DiaryService {
  constructor(private readonly diaryRepo: DiaryRepository) {}

  /**
   * Get paginated list of diaries for a user
   * @param userId - The user ID
   * @param query - Query parameters for filtering and pagination
   * @returns Paginated diary list response
   */
  async list(userId: string, query: DiaryListQuery): Promise<DiaryListResponse> {
    const { items, total } = await this.diaryRepo.findByUserId(userId, query);
    return buildPaginatedResponse(items, total, query.page, query.pageSize);
  }

  /**
   * Get timeline of diaries (all diaries without pagination)
   * @param userId - The user ID
   * @param query - Query parameters for filtering
   * @returns Array of diaries in chronological order
   */
  async timeline(userId: string, query: DiaryListQuery): Promise<Diary[]> {
    const startDate = query.startDate || new Date(0).toISOString();
    const endDate = query.endDate || new Date().toISOString();
    
    return await this.diaryRepo.findByDateRange(userId, startDate, endDate);
  }

  /**
   * Get calendar view of diaries grouped by date
   * @param userId - The user ID
   * @param year - Year
   * @param month - Month (1-12)
   * @returns Diaries grouped by date in YYYY-MM-DD format
   */
  async calendar(userId: string, year: number, month: number): Promise<DiaryCalendarResponse> {
    const { startDate, endDate } = getMonthRange(year, month);
    const diaries = await this.diaryRepo.findByDateRange(userId, startDate, endDate);
    
    // Group diaries by date
    const calendar: DiaryCalendarResponse = {};
    
    for (const diary of diaries) {
      const date = extractDate(diary.created_at);
      
      if (!calendar[date]) {
        calendar[date] = [];
      }
      
      calendar[date].push({
        id: diary.id,
        title: diary.title,
        mood: diary.mood,
        created_at: diary.created_at,
      });
    }
    
    return calendar;
  }

  /**
   * Get diary details by ID
   * @param userId - The user ID
   * @param diaryId - The diary ID
   * @returns The diary
   * @throws NotFoundError if diary not found
   * @throws ForbiddenError if user doesn't own the diary
   */
  async detail(userId: string, diaryId: string): Promise<Diary> {
    const diary = await this.diaryRepo.findById(diaryId);
    
    if (!diary) {
      throw new NotFoundError('Diary');
    }
    
    // Check if user owns the diary or if it's public
    if (diary.user_id !== userId && diary.visibility !== 'public') {
      throw new ForbiddenError('You do not have permission to access this diary');
    }
    
    return diary;
  }

  /**
   * Create a new diary
   * @param userId - The user ID
   * @param input - Diary input data
   * @returns The created diary
   */
  async create(userId: string, input: DiaryInput): Promise<Diary> {
    const diary = await this.diaryRepo.create({
      user_id: userId,
      title: input.title,
      content: input.content,
      mood: input.mood,
      scene: input.scene,
      tags: input.tags || [],
      attachments: input.attachments || [],
      weather: input.weather,
      visibility: input.visibility || 'private',
    });
    
    return diary;
  }

  /**
   * Update an existing diary (partial update)
   * @param userId - The user ID
   * @param diaryId - The diary ID
   * @param input - Partial diary input data
   * @returns The updated diary
   * @throws NotFoundError if diary not found
   * @throws ForbiddenError if user doesn't own the diary
   */
  async update(userId: string, diaryId: string, input: Partial<DiaryInput>): Promise<Diary> {
    const diary = await this.diaryRepo.findById(diaryId);
    
    if (!diary) {
      throw new NotFoundError('Diary');
    }
    
    // Verify ownership
    if (diary.user_id !== userId) {
      throw new ForbiddenError('You do not have permission to update this diary');
    }
    
    // Update only provided fields
    const updatedDiary = await this.diaryRepo.update(diaryId, input);
    
    return updatedDiary;
  }

  /**
   * Delete a diary
   * @param userId - The user ID
   * @param diaryId - The diary ID
   * @throws NotFoundError if diary not found
   * @throws ForbiddenError if user doesn't own the diary
   */
  async remove(userId: string, diaryId: string): Promise<void> {
    const diary = await this.diaryRepo.findById(diaryId);
    
    if (!diary) {
      throw new NotFoundError('Diary');
    }
    
    // Verify ownership
    if (diary.user_id !== userId) {
      throw new ForbiddenError('You do not have permission to delete this diary');
    }
    
    await this.diaryRepo.delete(diaryId);
  }

  /**
   * Get public diaries with pagination
   * @param query - Query parameters for filtering and pagination
   * @returns Paginated public diary list response
   */
  async publicDiaries(query: DiaryListQuery): Promise<DiaryListResponse> {
    const { items, total } = await this.diaryRepo.findPublicDiaries(query);
    return buildPaginatedResponse(items, total, query.page, query.pageSize);
  }
}
