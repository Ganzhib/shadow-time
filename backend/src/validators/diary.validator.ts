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
 * @fileoverview Zod validation schemas for diary module
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';

/**
 * Weather information schema
 */
export const WeatherInfoSchema = z.object({
  temperature: z.number(),
  condition: z.string(),
  location: z.string(),
  humidity: z.number().optional(),
  windSpeed: z.number().optional(),
});

/**
 * Schema for creating or updating a diary
 */
export const DiaryInputSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  content: z.string().min(1, 'Content is required'),
  mood: z.string().optional(),
  scene: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  attachments: z.array(z.string()).optional().default([]),
  weather: WeatherInfoSchema.optional(),
  visibility: z.enum(['private', 'public']).optional().default('private'),
});

/**
 * Schema for partial diary updates
 */
export const DiaryUpdateSchema = DiaryInputSchema.partial();

/**
 * Schema for diary list query parameters
 */
export const DiaryListQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional().default(1),
  pageSize: z.coerce.number().int().positive().max(100).optional().default(20),
  mood: z.string().optional(),
  scene: z.string().optional(),
  search: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  visibility: z.enum(['private', 'public']).optional(),
});

/**
 * Schema for calendar query parameters
 */
export const CalendarQuerySchema = z.object({
  year: z.coerce.number().int().min(2000).max(2100),
  month: z.coerce.number().int().min(1).max(12),
});

/**
 * Schema for diary ID parameter
 */
export const DiaryIdSchema = z.object({
  id: z.string().uuid('Invalid diary ID format'),
});
