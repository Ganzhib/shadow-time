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
 * @fileoverview Zod validation schemas for atmosphere module
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';

/**
 * Schema for template query parameters
 */
export const TemplateQuerySchema = z.object({
  category: z.string().optional(),
});

/**
 * Schema for sticker query parameters
 */
export const StickerQuerySchema = z.object({
  category: z.string().optional(),
});

/**
 * Schema for public diary query parameters
 */
export const PublicDiaryQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
  sortBy: z.enum(['created_at', 'popularity']).default('created_at'),
  mood: z.string().optional(),
});

/**
 * Schema for like diary input
 */
export const LikeDiaryInputSchema = z.object({
  diary_id: z.string().uuid('Invalid diary ID format'),
});

/**
 * Schema for template ID parameter
 */
export const TemplateIdSchema = z.object({
  id: z.string().uuid('Invalid template ID format'),
});

/**
 * Schema for diary ID parameter
 */
export const DiaryIdSchema = z.object({
  id: z.string().uuid('Invalid diary ID format'),
});
