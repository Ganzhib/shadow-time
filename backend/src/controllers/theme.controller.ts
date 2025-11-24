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
 * @fileoverview Theme controller for handling HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request } from 'express';
import { BaseController } from './base.controller.js';
import { ThemeService } from '../services/theme.service.js';
import { ApplyThemeInputSchema, ThemeIdSchema } from '../validators/theme.validator.js';

/**
 * Controller for theme-related endpoints
 */
export class ThemeController extends BaseController {
  constructor(private readonly themeService: ThemeService) {
    super();
  }

  /**
   * GET /theme - Get list of all themes
   */
  list = this.handleRequest(async () => {
    return await this.themeService.list();
  });

  /**
   * GET /theme/:id - Get theme details
   */
  detail = this.handleRequest(async (req: Request) => {
    const { id } = ThemeIdSchema.parse(req.params);
    return await this.themeService.detail(id);
  });

  /**
   * POST /theme/apply - Apply a theme for the user
   */
  apply = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const { theme_id } = ApplyThemeInputSchema.parse(req.body);
    return await this.themeService.apply(userId, theme_id);
  });

  /**
   * GET /theme/user - Get user's current theme preference
   */
  getUserTheme = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.themeService.getUserTheme(userId);
  });
}
