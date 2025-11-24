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
 * @fileoverview Zod validation schemas for theme module
 * @author 甘智斌
 * @created 2025
 */

import { z } from 'zod';

/**
 * Schema for applying a theme
 */
export const ApplyThemeInputSchema = z.object({
  theme_id: z.string().uuid('Invalid theme ID format'),
});

/**
 * Schema for theme ID parameter
 */
export const ThemeIdSchema = z.object({
  id: z.string().uuid('Invalid theme ID format'),
});
