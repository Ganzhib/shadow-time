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
 * @fileoverview Record service for business logic
 * @author 甘智斌
 * @created 2025
 */

import { RecordRepository } from '../repositories/record.repository.js';
import { DiaryService } from './diary.service.js';
import { OSSService } from './oss.service.js';
import { generateTitle } from '../utils/text.js';
import type {
  RecordEntry,
  TextRecordInput,
  VoiceRecordInput,
  PhotoRecordInput,
  DraftInput,
} from '../models/record.model.js';

/**
 * Service for record-related business logic
 */
export class RecordService {
  constructor(
    private readonly recordRepo: RecordRepository,
    private readonly diaryService: DiaryService,
    private readonly ossService: OSSService
  ) {}

  /**
   * Create a text record and optionally auto-create a diary
   * @param userId - The user ID
   * @param input - Text record input data
   * @returns The created record
   */
  async createTextRecord(userId: string, input: TextRecordInput): Promise<RecordEntry> {
    // Create text record
    const record = await this.recordRepo.create({
      user_id: userId,
      type: 'text',
      content: input.content,
      mood: input.mood,
      scene: input.scene,
      tags: input.tags || [],
      attachments: [],
      is_draft: input.is_draft || false,
    });

    // Auto-create diary if not a draft
    if (!input.is_draft) {
      await this.diaryService.create(userId, {
        title: generateTitle(input.content),
        content: input.content,
        mood: input.mood,
        scene: input.scene,
        tags: input.tags || [],
      });
    }

    return record;
  }

  /**
   * Create a voice record with audio file upload
   * @param userId - The user ID
   * @param file - Audio file
   * @param metadata - Voice record metadata
   * @returns The created record
   */
  async createVoiceRecord(
    userId: string,
    file: Express.Multer.File,
    metadata: VoiceRecordInput
  ): Promise<RecordEntry> {
    // Upload audio to OSS
    const audioUrl = await this.ossService.uploadFile(file, userId, 'voice-records');

    // Create voice record
    const record = await this.recordRepo.create({
      user_id: userId,
      type: 'voice',
      content: '',
      mood: metadata.mood,
      scene: metadata.scene,
      tags: metadata.tags || [],
      attachments: [audioUrl],
      metadata: metadata.duration ? { duration: metadata.duration } : undefined,
      is_draft: metadata.is_draft || false,
    });

    // Auto-create diary if not a draft
    if (!metadata.is_draft) {
      await this.diaryService.create(userId, {
        title: generateTitle('Voice Record'),
        content: 'Voice record',
        mood: metadata.mood,
        scene: metadata.scene,
        tags: metadata.tags || [],
        attachments: [audioUrl],
      });
    }

    return record;
  }

  /**
   * Create a photo record with multiple photo uploads
   * @param userId - The user ID
   * @param files - Array of photo files
   * @param metadata - Photo record metadata
   * @returns The created record
   */
  async createPhotoRecord(
    userId: string,
    files: Express.Multer.File[],
    metadata: PhotoRecordInput
  ): Promise<RecordEntry> {
    // Upload all photos to OSS
    const photoUrls = await Promise.all(
      files.map(file => this.ossService.uploadFile(file, userId, 'photo-records'))
    );

    // Create photo record
    const record = await this.recordRepo.create({
      user_id: userId,
      type: 'photo',
      content: metadata.content || '',
      mood: metadata.mood,
      scene: metadata.scene,
      tags: metadata.tags || [],
      attachments: photoUrls,
      is_draft: metadata.is_draft || false,
    });

    // Auto-create diary if not a draft
    if (!metadata.is_draft) {
      await this.diaryService.create(userId, {
        title: generateTitle(metadata.content || 'Photo Record'),
        content: metadata.content || 'Photo record',
        mood: metadata.mood,
        scene: metadata.scene,
        tags: metadata.tags || [],
        attachments: photoUrls,
      });
    }

    return record;
  }

  /**
   * Get draft for a user
   * @param userId - The user ID
   * @returns The draft record if found, null otherwise
   */
  async getDraft(userId: string): Promise<RecordEntry | null> {
    return await this.recordRepo.findDraftByUserId(userId);
  }

  /**
   * Save a draft (delete old drafts and create new one)
   * @param userId - The user ID
   * @param input - Draft input data
   * @returns The created draft record
   */
  async saveDraft(userId: string, input: DraftInput): Promise<RecordEntry> {
    // Delete existing drafts for this user
    await this.recordRepo.deleteDraftsByUserId(userId);

    // Create new draft
    const draft = await this.recordRepo.create({
      user_id: userId,
      type: input.type,
      content: input.content || '',
      mood: input.mood,
      scene: input.scene,
      tags: input.tags || [],
      attachments: input.attachments || [],
      metadata: input.metadata,
      is_draft: true,
    });

    return draft;
  }
}
