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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

import type { NextFunction, Request, Response } from 'express';

import { AnalyticsService } from '../services/analytics.service.js';

export class AnalyticsController {
  private readonly service = new AnalyticsService();

  async emotionTrend(req: Request, res: Response, next: NextFunction) {
    try {
      const trend = await this.service.generateEmotionTrend(req.body);
      res.json(trend);
    } catch (error) {
      next(error);
    }
  }

  async keywords(req: Request, res: Response, next: NextFunction) {
    try {
      const cloud = await this.service.generateKeywordCloud(req.body);
      res.json(cloud);
    } catch (error) {
      next(error);
    }
  }

  async associations(req: Request, res: Response, next: NextFunction) {
    try {
      const graph = await this.service.generateAssociations(req.body);
      res.json(graph);
    } catch (error) {
      next(error);
    }
  }
}

