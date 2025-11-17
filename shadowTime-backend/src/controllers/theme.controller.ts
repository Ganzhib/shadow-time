import type { NextFunction, Request, Response } from 'express';

import { ThemeService } from '../services/theme.service.js';

export class ThemeController {
  private readonly service = new ThemeService();

  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const themes = await this.service.list();
      res.json({ items: themes });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const theme = await this.service.create(req.body);
      res.status(201).json(theme);
    } catch (error) {
      next(error);
    }
  }
}

