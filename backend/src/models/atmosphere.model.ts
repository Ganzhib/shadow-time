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
 * @fileoverview Atmosphere data models and TypeScript interfaces
 * @author 甘智斌
 * @created 2025
 */

/**
 * Template entity representing a diary template
 */
export interface Template {
  id: string;
  name: string;
  description?: string;
  category: string;
  preview?: string;
  content: string;
  created_at: string;
}

/**
 * Sticker entity representing a decorative sticker
 */
export interface Sticker {
  id: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
  created_at: string;
}

/**
 * Sticker category information
 */
export interface StickerCategory {
  name: string;
  count: number;
}

/**
 * Public diary with like information
 */
export interface PublicDiary {
  id: string;
  user_id: string;
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  weather?: any;
  like_count: number;
  created_at: string;
  updated_at: string;
}

/**
 * Diary like entity
 */
export interface DiaryLike {
  id: string;
  diary_id: string;
  user_id: string;
  created_at: string;
}

/**
 * Query parameters for templates
 */
export interface TemplateQuery {
  category?: string;
}

/**
 * Query parameters for stickers
 */
export interface StickerQuery {
  category?: string;
}

/**
 * Query parameters for public diaries
 */
export interface PublicDiaryQuery {
  page?: number;
  pageSize?: number;
  sortBy?: 'created_at' | 'popularity';
  mood?: string;
}

/**
 * Response for public diaries list
 */
export interface PublicDiaryListResponse {
  items: PublicDiary[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Input for liking a diary
 */
export interface LikeDiaryInput {
  diary_id: string;
}
