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
 * @fileoverview Analytics controller for handling analytics-related HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request } from 'express';
import { BaseController } from './base.controller.js';
import type { AnalyticsService } from '../services/analytics.service.js';
import { AnalyticsQuerySchema } from '../validators/analytics.validator.js';

/**
 * Controller for analytics-related endpoints
 */
export class AnalyticsController extends BaseController {
  constructor(private readonly analyticsService: AnalyticsService) {
    super();
  }

  /**
   * Get mood distribution
   * GET /api/analytics/mood-distribution
   */
  getMoodDistribution = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = AnalyticsQuerySchema.parse(req.query);
    return await this.analyticsService.getMoodDistribution(userId, query);
  });

  /**
   * Get record frequency
   * GET /api/analytics/record-frequency
   */
  getRecordFrequency = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = AnalyticsQuerySchema.parse(req.query);
    return await this.analyticsService.getRecordFrequency(userId, query);
  });

  /**
   * Get keywords
   * GET /api/analytics/keywords
   */
  getKeywords = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = AnalyticsQuerySchema.parse(req.query);
    return await this.analyticsService.getKeywords(userId, query);
  });

  /**
   * Get statistics
   * GET /api/analytics/statistics
   */
  getStatistics = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.analyticsService.getStatistics(userId);
  });

  /**
   * Get mood trends
   * GET /api/analytics/mood-trends
   */
  getMoodTrends = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = AnalyticsQuerySchema.parse(req.query);
    return await this.analyticsService.getMoodTrends(userId, query);
  });

  /**
   * Get activity heatmap
   * GET /api/analytics/activity-heatmap
   */
  getActivityHeatmap = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = AnalyticsQuerySchema.parse(req.query);
    return await this.analyticsService.getActivityHeatmap(userId, query);
  });

  /**
   * Get insights
   * GET /api/analytics/insights
   */
  getInsights = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.analyticsService.getInsights(userId);
  });
}
