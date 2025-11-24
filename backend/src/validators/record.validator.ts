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
 * @fileoverview Zod validation schemas for record module
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';

/**
 * Base schema for record input
 */
const BaseRecordInputSchema = z.object({
  mood: z.string().min(1, 'Mood is required'),
  scene: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  is_draft: z.boolean().optional().default(false),
});

/**
 * Schema for creating a text record
 */
export const TextRecordInputSchema = BaseRecordInputSchema.extend({
  content: z.string().min(1, 'Content is required for text record'),
});

/**
 * Schema for creating a voice record
 */
export const VoiceRecordInputSchema = BaseRecordInputSchema.extend({
  duration: z.number().positive().optional(),
});

/**
 * Schema for creating a photo record
 */
export const PhotoRecordInputSchema = BaseRecordInputSchema.extend({
  content: z.string().optional(),
});

/**
 * Schema for saving a draft
 */
export const DraftInputSchema = z.object({
  type: z.enum(['text', 'voice', 'photo']),
  content: z.string().optional(),
  mood: z.string().min(1, 'Mood is required'),
  scene: z.string().optional(),
  tags: z.array(z.string()).optional().default([]),
  attachments: z.array(z.string()).optional().default([]),
  metadata: z.record(z.any()).optional(),
});

/**
 * Schema for record ID parameter
 */
export const RecordIdSchema = z.object({
  id: z.string().uuid('Invalid record ID format'),
});
