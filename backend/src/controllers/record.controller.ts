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
 * @fileoverview Record controller for handling HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request } from 'express';
import { BaseController } from './base.controller.js';
import { RecordService } from '../services/record.service.js';
import { OSSService } from '../services/oss.service.js';
import {
  TextRecordInputSchema,
  VoiceRecordInputSchema,
  PhotoRecordInputSchema,
  DraftInputSchema,
} from '../validators/record.validator.js';
import { ValidationError } from '../utils/errors.js';

/**
 * Controller for record-related endpoints
 */
export class RecordController extends BaseController {
  constructor(
    private readonly recordService: RecordService,
    private readonly ossService: OSSService
  ) {
    super();
  }

  /**
   * POST /record/text - Create a text record
   */
  createTextRecord = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const input = TextRecordInputSchema.parse(req.body);
    return await this.recordService.createTextRecord(userId, input);
  });

  /**
   * POST /record/voice - Create a voice record with audio file
   */
  createVoiceRecord = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    
    // Check if file is uploaded
    if (!req.file) {
      throw new ValidationError('Audio file is required');
    }

    // Parse metadata from request body
    const metadata = VoiceRecordInputSchema.parse(req.body);
    
    return await this.recordService.createVoiceRecord(userId, req.file, metadata);
  });

  /**
   * POST /record/photo - Create a photo record with multiple photos
   */
  createPhotoRecord = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    
    // Check if files are uploaded
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      throw new ValidationError('At least one photo file is required');
    }

    // Parse metadata from request body
    const metadata = PhotoRecordInputSchema.parse(req.body);
    
    return await this.recordService.createPhotoRecord(userId, req.files, metadata);
  });

  /**
   * POST /record/upload - Upload a file to OSS
   */
  uploadFile = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    
    // Check if file is uploaded
    if (!req.file) {
      throw new ValidationError('File is required');
    }

    // Get optional folder from query params
    const folder = (req.query.folder as string) || 'uploads';
    
    // Upload file to OSS
    const url = await this.ossService.uploadFile(req.file, userId, folder);
    
    return { url };
  });

  /**
   * GET /record/draft - Get user's draft
   */
  getDraft = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.recordService.getDraft(userId);
  });

  /**
   * POST /record/draft - Save a draft
   */
  saveDraft = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const input = DraftInputSchema.parse(req.body);
    return await this.recordService.saveDraft(userId, input);
  });
}
