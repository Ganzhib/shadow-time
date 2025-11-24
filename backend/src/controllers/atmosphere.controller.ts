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
 * @fileoverview Atmosphere controller for handling HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request } from 'express';
import { BaseController } from './base.controller.js';
import { AtmosphereService } from '../services/atmosphere.service.js';
import {
  TemplateQuerySchema,
  StickerQuerySchema,
  PublicDiaryQuerySchema,
  LikeDiaryInputSchema,
  TemplateIdSchema,
} from '../validators/atmosphere.validator.js';

/**
 * Controller for atmosphere-related endpoints
 */
export class AtmosphereController extends BaseController {
  constructor(private readonly atmosphereService: AtmosphereService) {
    super();
  }

  /**
   * GET /atmosphere/templates - Get templates with optional category filter
   */
  getTemplates = this.handleRequest(async (req: Request) => {
    const { category } = TemplateQuerySchema.parse(req.query);
    return await this.atmosphereService.getTemplates(category);
  });

  /**
   * GET /atmosphere/templates/:id - Get template details
   */
  getTemplateDetail = this.handleRequest(async (req: Request) => {
    const { id } = TemplateIdSchema.parse(req.params);
    return await this.atmosphereService.getTemplateDetail(id);
  });

  /**
   * GET /atmosphere/stickers - Get stickers with optional category filter
   */
  getStickers = this.handleRequest(async (req: Request) => {
    const { category } = StickerQuerySchema.parse(req.query);
    return await this.atmosphereService.getStickers(category);
  });

  /**
   * GET /atmosphere/stickers/categories - Get all sticker categories
   */
  getStickerCategories = this.handleRequest(async () => {
    return await this.atmosphereService.getStickerCategories();
  });

  /**
   * GET /atmosphere/public-diaries - Get public diaries with pagination
   */
  getPublicDiaries = this.handleRequest(async (req: Request) => {
    const query = PublicDiaryQuerySchema.parse(req.query);
    return await this.atmosphereService.getPublicDiaries(query);
  });

  /**
   * POST /atmosphere/public-diaries/:id/like - Like a public diary
   */
  likePublicDiary = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const { diary_id } = LikeDiaryInputSchema.parse(req.body);
    return await this.atmosphereService.likePublicDiary(diary_id, userId);
  });
}
