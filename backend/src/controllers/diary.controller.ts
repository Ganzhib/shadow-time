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
 * @fileoverview Diary controller for handling HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request, Response } from 'express';
import { BaseController } from './base.controller.js';
import { DiaryService } from '../services/diary.service.js';
import {
  DiaryInputSchema,
  DiaryUpdateSchema,
  DiaryListQuerySchema,
  CalendarQuerySchema,
  DiaryIdSchema,
} from '../validators/diary.validator.js';

/**
 * Controller for diary-related endpoints
 */
export class DiaryController extends BaseController {
  constructor(private readonly diaryService: DiaryService) {
    super();
  }

  /**
   * GET /diary - Get paginated list of diaries
   */
  list = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = DiaryListQuerySchema.parse(req.query);
    return await this.diaryService.list(userId, query);
  });

  /**
   * GET /diary/timeline - Get diary timeline
   */
  timeline = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const query = DiaryListQuerySchema.parse(req.query);
    return await this.diaryService.timeline(userId, query);
  });

  /**
   * GET /diary/calendar - Get calendar view of diaries
   */
  calendar = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const { year, month } = CalendarQuerySchema.parse(req.query);
    return await this.diaryService.calendar(userId, year, month);
  });

  /**
   * GET /diary/:id - Get diary details
   */
  detail = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const { id } = DiaryIdSchema.parse(req.params);
    return await this.diaryService.detail(userId, id);
  });

  /**
   * POST /diary - Create a new diary
   */
  create = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const input = DiaryInputSchema.parse(req.body);
    return await this.diaryService.create(userId, input);
  });

  /**
   * PUT /diary/:id - Update an existing diary
   */
  update = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const { id } = DiaryIdSchema.parse(req.params);
    const input = DiaryUpdateSchema.parse(req.body);
    return await this.diaryService.update(userId, id, input);
  });

  /**
   * DELETE /diary/:id - Delete a diary
   */
  remove = this.handleRequest(async (req: Request, res: Response) => {
    const userId = this.getUserId(req);
    const { id } = DiaryIdSchema.parse(req.params);
    await this.diaryService.remove(userId, id);
    res.json({ success: true });
  });

  /**
   * GET /diary/public - Get public diaries
   */
  publicDiaries = this.handleRequest(async (req: Request) => {
    const query = DiaryListQuerySchema.parse(req.query);
    return await this.diaryService.publicDiaries(query);
  });
}
