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
 * @fileoverview Atmosphere service for business logic
 * @author 甘智斌
 * @created 2025
 */

import { TemplateRepository } from '../repositories/template.repository.js';
import { StickerRepository } from '../repositories/sticker.repository.js';
import { DiaryRepository } from '../repositories/diary.repository.js';
import { DiaryLikeRepository } from '../repositories/diary-like.repository.js';
import { NotFoundError } from '../utils/errors.js';
import { buildPaginatedResponse } from '../utils/pagination.js';
import type {
  Template,
  Sticker,
  StickerCategory,
  PublicDiary,
  PublicDiaryQuery,
  PublicDiaryListResponse,
} from '../models/atmosphere.model.js';

/**
 * Service for atmosphere-related business logic
 */
export class AtmosphereService {
  constructor(
    private readonly templateRepo: TemplateRepository,
    private readonly stickerRepo: StickerRepository,
    private readonly diaryRepo: DiaryRepository,
    private readonly diaryLikeRepo: DiaryLikeRepository
  ) {}

  /**
   * Get templates with optional category filter
   * @param category - Optional category filter
   * @returns Array of templates
   */
  async getTemplates(category?: string): Promise<Template[]> {
    return await this.templateRepo.findByCategory(category);
  }

  /**
   * Get template details by ID
   * @param templateId - The template ID
   * @returns The template
   * @throws NotFoundError if template not found
   */
  async getTemplateDetail(templateId: string): Promise<Template> {
    const template = await this.templateRepo.findById(templateId);
    
    if (!template) {
      throw new NotFoundError('Template');
    }
    
    return template;
  }

  /**
   * Get stickers with optional category filter
   * @param category - Optional category filter
   * @returns Array of stickers
   */
  async getStickers(category?: string): Promise<Sticker[]> {
    return await this.stickerRepo.findByCategory(category);
  }

  /**
   * Get all sticker categories
   * @returns Array of sticker categories with counts
   */
  async getStickerCategories(): Promise<StickerCategory[]> {
    return await this.stickerRepo.getCategories();
  }

  /**
   * Get public diaries with pagination and sorting
   * Optimized to reduce database round trips
   * @param query - Query parameters
   * @returns Paginated public diaries
   */
  async getPublicDiaries(query: PublicDiaryQuery): Promise<PublicDiaryListResponse> {
    const { items, total } = await this.diaryRepo.findPublicDiaries(query);
    
    // Batch fetch like counts for all diaries to reduce database round trips
    const diaryIds = items.map(diary => diary.id);
    const likeCounts = await this.diaryLikeRepo.countByDiaries(diaryIds);
    
    // Enrich items with like counts
    const enrichedItems = items.map((diary) => ({
      ...diary,
      like_count: likeCounts.get(diary.id) || 0,
    } as PublicDiary));

    // Sort by popularity if requested
    if (query.sortBy === 'popularity') {
      enrichedItems.sort((a, b) => b.like_count - a.like_count);
    }

    return buildPaginatedResponse(enrichedItems, total, query.page, query.pageSize);
  }

  /**
   * Like a public diary
   * @param diaryId - The diary ID
   * @param userId - The user ID
   * @returns The updated like count
   * @throws NotFoundError if diary not found
   */
  async likePublicDiary(diaryId: string, userId: string): Promise<{ like_count: number }> {
    // Verify diary exists and is public
    const diary = await this.diaryRepo.findById(diaryId);
    
    if (!diary) {
      throw new NotFoundError('Diary');
    }

    // Check if user already liked this diary
    const existingLike = await this.diaryLikeRepo.findByDiaryAndUser(diaryId, userId);
    
    if (!existingLike) {
      // Create like record
      await this.diaryLikeRepo.create({
        diary_id: diaryId,
        user_id: userId,
      });
    }

    // Get updated like count
    const likeCount = await this.diaryLikeRepo.countByDiary(diaryId);

    return { like_count: likeCount };
  }
}
