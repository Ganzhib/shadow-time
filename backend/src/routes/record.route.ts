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
 * @fileoverview Record routes configuration
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { RecordController } from '../controllers/record.controller.js';
import { RecordService } from '../services/record.service.js';
import { RecordRepository } from '../repositories/record.repository.js';
import { DiaryService } from '../services/diary.service.js';
import { DiaryRepository } from '../repositories/diary.repository.js';
import { OSSService } from '../services/oss.service.js';
import { supabase } from '../config/supabase.js';
import { uploadAudio, uploadImage, uploadFile } from '../middlewares/upload.js';

const router = Router();

// Initialize dependencies
const recordRepository = new RecordRepository(supabase);
const diaryRepository = new DiaryRepository(supabase);
const diaryService = new DiaryService(diaryRepository);
const ossService = new OSSService();
const recordService = new RecordService(recordRepository, diaryService, ossService);
const controller = new RecordController(recordService, ossService);

/**
 * @swagger
 * /api/records/text:
 *   post:
 *     summary: Create a text record
 *     description: Create a text record and automatically generate a diary entry
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *               - mood
 *             properties:
 *               content:
 *                 type: string
 *                 minLength: 1
 *                 description: Text content
 *               mood:
 *                 type: string
 *                 minLength: 1
 *                 description: User mood
 *               scene:
 *                 type: string
 *                 description: Scene description
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Tags
 *               is_draft:
 *                 type: boolean
 *                 default: false
 *                 description: Whether this is a draft
 *           example:
 *             content: "Had a great meeting today!"
 *             mood: "productive"
 *             scene: "office"
 *             tags: ["work", "meeting"]
 *             is_draft: false
 *     responses:
 *       200:
 *         description: Record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Record'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/text', (req, res, next) => controller.createTextRecord(req, res, next));

/**
 * @swagger
 * /api/records/voice:
 *   post:
 *     summary: Create a voice record
 *     description: Upload an audio file and create a voice record
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - audio
 *               - mood
 *             properties:
 *               audio:
 *                 type: string
 *                 format: binary
 *                 description: Audio file (max 10MB)
 *               mood:
 *                 type: string
 *                 description: User mood
 *               scene:
 *                 type: string
 *                 description: Scene description
 *               tags:
 *                 type: string
 *                 description: Comma-separated tags
 *               duration:
 *                 type: number
 *                 description: Audio duration in seconds
 *               is_draft:
 *                 type: boolean
 *                 default: false
 *                 description: Whether this is a draft
 *     responses:
 *       200:
 *         description: Voice record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Record'
 *       400:
 *         description: Validation error or file upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: File upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/voice', uploadAudio.single('audio'), (req, res, next) => 
  controller.createVoiceRecord(req, res, next)
);

/**
 * @swagger
 * /api/records/photo:
 *   post:
 *     summary: Create a photo record
 *     description: Upload multiple photos and create a photo record
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - photos
 *               - mood
 *             properties:
 *               photos:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Photo files (max 9 files, 10MB each)
 *               content:
 *                 type: string
 *                 description: Optional text content
 *               mood:
 *                 type: string
 *                 description: User mood
 *               scene:
 *                 type: string
 *                 description: Scene description
 *               tags:
 *                 type: string
 *                 description: Comma-separated tags
 *               is_draft:
 *                 type: boolean
 *                 default: false
 *                 description: Whether this is a draft
 *     responses:
 *       200:
 *         description: Photo record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Record'
 *       400:
 *         description: Validation error or file upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: File upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/photo', uploadImage.array('photos', 9), (req, res, next) => 
  controller.createPhotoRecord(req, res, next)
);

/**
 * @swagger
 * /api/records/upload:
 *   post:
 *     summary: Upload a file
 *     description: Upload a single file to OSS and get the URL
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: File to upload (max 10MB)
 *     responses:
 *       200:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 url:
 *                   type: string
 *                   description: File URL
 *             example:
 *               url: "https://oss.example.com/files/123456-file.jpg"
 *       400:
 *         description: No file provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: File upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/upload', uploadFile.single('file'), (req, res, next) => 
  controller.uploadFile(req, res, next)
);

/**
 * @swagger
 * /api/records/draft:
 *   get:
 *     summary: Get user's draft
 *     description: Retrieve the most recent draft for the current user
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     responses:
 *       200:
 *         description: Draft retrieved successfully (or null if no draft exists)
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - $ref: '#/components/schemas/Record'
 *                 - type: "null"
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/draft', (req, res, next) => controller.getDraft(req, res, next));

/**
 * @swagger
 * /api/records/draft:
 *   post:
 *     summary: Save a draft
 *     description: Save or update a draft (replaces existing draft)
 *     tags: [Records]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - mood
 *             properties:
 *               type:
 *                 type: string
 *                 enum: [text, voice, photo]
 *                 description: Record type
 *               content:
 *                 type: string
 *                 description: Text content
 *               mood:
 *                 type: string
 *                 minLength: 1
 *                 description: User mood
 *               scene:
 *                 type: string
 *                 description: Scene description
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Tags
 *               attachments:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Attachment URLs
 *               metadata:
 *                 type: object
 *                 description: Additional metadata
 *           example:
 *             type: "text"
 *             content: "Draft content..."
 *             mood: "thoughtful"
 *             scene: "home"
 *             tags: ["draft", "personal"]
 *     responses:
 *       200:
 *         description: Draft saved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Record'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/draft', (req, res, next) => controller.saveDraft(req, res, next));

export default router;
