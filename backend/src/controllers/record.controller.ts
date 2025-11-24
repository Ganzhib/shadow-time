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
 * @fileoverview 记录控制器
 * @author 甘智斌
 * @created 2025
 */

import type { NextFunction, Request, Response } from 'express';
import { RecordService } from '../services/record.service.js';

export class RecordController {
  private readonly service = new RecordService();

  async createTextRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const record = await this.service.createTextRecord(userId, req.body);
      res.status(201).json(record);
    } catch (error) {
      next(error);
    }
  }

  async createVoiceRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const file = req.file;
      
      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const metadata = JSON.parse(req.body.metadata || '{}');
      const record = await this.service.createVoiceRecord(userId, file, metadata);
      res.status(201).json(record);
    } catch (error) {
      next(error);
    }
  }

  async createPhotoRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const files = req.files as Express.Multer.File[];
      
      if (!files || files.length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
      }

      const metadata = JSON.parse(req.body.metadata || '{}');
      const record = await this.service.createPhotoRecord(userId, files, metadata);
      res.status(201).json(record);
    } catch (error) {
      next(error);
    }
  }

  async uploadFile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const file = req.file;
      
      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const bucket = req.body.bucket || 'uploads';
      const result = await this.service.uploadFile(userId, file, bucket);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async getDraft(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const draft = await this.service.getDraft(userId);
      res.json(draft);
    } catch (error) {
      next(error);
    }
  }

  async saveDraft(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.headers['x-user-id'] as string;
      const draft = await this.service.saveDraft(userId, req.body);
      res.json(draft);
    } catch (error) {
      next(error);
    }
  }
}
