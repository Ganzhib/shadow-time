import type { NextFunction, Request, Response } from 'express';

import { DiaryService } from '../services/diary.service.js';

export class DiaryController {
  private readonly service = new DiaryService();

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const diaries = await this.service.list(req.query);
      res.json({ items: diaries });
    } catch (error) {
      next(error);
    }
  }

  async detail(req: Request, res: Response, next: NextFunction) {
    try {
      const diary = await this.service.detail(req.params.id);
      res.json(diary);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const diary = await this.service.create(req.body);
      res.status(201).json(diary);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const diary = await this.service.update(req.params.id, req.body);
      res.json(diary);
    } catch (error) {
      next(error);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await this.service.remove(req.params.id);
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  }
}

