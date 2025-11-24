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
 * @fileoverview Theme service for business logic
 * @author 甘智斌
 * @created 2025
 */

import { ThemeRepository } from '../repositories/theme.repository.js';
import { UserThemeRepository } from '../repositories/user-theme.repository.js';
import { NotFoundError } from '../utils/errors.js';
import type { Theme, UserTheme } from '../models/theme.model.js';

/**
 * Service for theme-related business logic
 */
export class ThemeService {
  constructor(
    private readonly themeRepo: ThemeRepository,
    private readonly userThemeRepo: UserThemeRepository
  ) {}

  /**
   * Get list of all available themes
   * @returns Array of all themes
   */
  async list(): Promise<Theme[]> {
    return await this.themeRepo.findAll();
  }

  /**
   * Get theme details by ID
   * @param themeId - The theme ID
   * @returns The theme
   * @throws NotFoundError if theme not found
   */
  async detail(themeId: string): Promise<Theme> {
    const theme = await this.themeRepo.findById(themeId);
    
    if (!theme) {
      throw new NotFoundError('Theme');
    }
    
    return theme;
  }

  /**
   * Apply a theme for a user (upsert user theme preference)
   * @param userId - The user ID
   * @param themeId - The theme ID
   * @returns The user theme preference
   * @throws NotFoundError if theme not found
   */
  async apply(userId: string, themeId: string): Promise<UserTheme> {
    // Verify theme exists
    const theme = await this.themeRepo.findById(themeId);
    
    if (!theme) {
      throw new NotFoundError('Theme');
    }
    
    // Upsert user theme preference
    return await this.userThemeRepo.upsert(userId, themeId);
  }

  /**
   * Get user's current theme preference
   * @param userId - The user ID
   * @returns The user theme preference if found, null otherwise
   */
  async getUserTheme(userId: string): Promise<UserTheme | null> {
    return await this.userThemeRepo.findByUserId(userId);
  }
}
