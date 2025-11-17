import type { NextFunction, Request, Response } from 'express';

import { AnalyticsService } from '../services/ai.service.js';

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

