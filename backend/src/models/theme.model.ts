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
 * @fileoverview Theme data models and TypeScript interfaces
 * @author 甘智斌
 * @created 2025
 */

/**
 * Theme entity representing a visual theme in the database
 */
export interface Theme {
  id: string;
  name: string;
  time: string;
  weather: string;
  mood: string;
  gradient: [string, string];
  texture: string;
  preview?: string;
  created_at: string;
}

/**
 * User theme preference entity
 */
export interface UserTheme {
  user_id: string;
  theme_id: string;
  applied_at: string;
}

/**
 * Input data for applying a theme
 */
export interface ApplyThemeInput {
  theme_id: string;
}
