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
 * @fileoverview Diary routes configuration
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { DiaryController } from '../controllers/diary.controller.js';
import { DiaryService } from '../services/diary.service.js';
import { DiaryRepository } from '../repositories/diary.repository.js';
import { supabase } from '../config/supabase.js';

const router = Router();

// Initialize dependencies
const diaryRepository = new DiaryRepository(supabase);
const diaryService = new DiaryService(diaryRepository);
const controller = new DiaryController(diaryService);

/**
 * @swagger
 * /api/diaries:
 *   get:
 *     summary: Get paginated diary list
 *     description: Retrieve a paginated list of user's diaries with optional filters
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 20
 *           maximum: 100
 *         description: Number of items per page
 *       - in: query
 *         name: mood
 *         schema:
 *           type: string
 *         description: Filter by mood
 *       - in: query
 *         name: scene
 *         schema:
 *           type: string
 *         description: Filter by scene
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in title and content
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter by start date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Filter by end date
 *       - in: query
 *         name: visibility
 *         schema:
 *           type: string
 *           enum: [private, public]
 *         description: Filter by visibility
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Diary'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 pageSize:
 *                   type: integer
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
router.get('/', (req, res, next) => controller.list(req, res, next));

/**
 * @swagger
 * /api/diaries/timeline:
 *   get:
 *     summary: Get diary timeline
 *     description: Retrieve diaries in chronological order within a date range
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Start date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: End date
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Diary'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/timeline', (req, res, next) => controller.timeline(req, res, next));

/**
 * @swagger
 * /api/diaries/calendar:
 *   get:
 *     summary: Get calendar view
 *     description: Retrieve diaries grouped by date for a specific month
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: query
 *         name: year
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 2000
 *           maximum: 2100
 *         description: Year
 *       - in: query
 *         name: month
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 12
 *         description: Month (1-12)
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               additionalProperties:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/Diary'
 *             example:
 *               "2025-01-15": [{"id": "uuid", "title": "My Day"}]
 *               "2025-01-16": [{"id": "uuid", "title": "Another Day"}]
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
router.get('/calendar', (req, res, next) => controller.calendar(req, res, next));

/**
 * @swagger
 * /api/diaries/public:
 *   get:
 *     summary: Get public diaries
 *     description: Retrieve public diaries from all users
 *     tags: [Diaries]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: pageSize
 *         schema:
 *           type: integer
 *           default: 20
 *           maximum: 100
 *         description: Number of items per page
 *       - in: query
 *         name: mood
 *         schema:
 *           type: string
 *         description: Filter by mood
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Diary'
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 pageSize:
 *                   type: integer
 */
router.get('/public', (req, res, next) => controller.publicDiaries(req, res, next));

/**
 * @swagger
 * /api/diaries:
 *   post:
 *     summary: Create a new diary
 *     description: Create a new diary entry
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *                 description: Diary title
 *               content:
 *                 type: string
 *                 minLength: 1
 *                 description: Diary content
 *               mood:
 *                 type: string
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
 *               weather:
 *                 $ref: '#/components/schemas/WeatherInfo'
 *               visibility:
 *                 type: string
 *                 enum: [private, public]
 *                 default: private
 *                 description: Diary visibility
 *           example:
 *             title: "A Beautiful Day"
 *             content: "Today was amazing! I went to the park and enjoyed the sunshine."
 *             mood: "happy"
 *             scene: "park"
 *             tags: ["outdoor", "relaxing"]
 *             visibility: "private"
 *     responses:
 *       200:
 *         description: Diary created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Diary'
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
router.post('/', (req, res, next) => controller.create(req, res, next));

/**
 * @swagger
 * /api/diaries/{id}:
 *   get:
 *     summary: Get diary details
 *     description: Retrieve a specific diary by ID
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Diary ID
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Diary'
 *       404:
 *         description: Diary not found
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
router.get('/:id', (req, res, next) => controller.detail(req, res, next));

/**
 * @swagger
 * /api/diaries/{id}:
 *   put:
 *     summary: Update a diary
 *     description: Update an existing diary (partial update supported)
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Diary ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *               content:
 *                 type: string
 *                 minLength: 1
 *               mood:
 *                 type: string
 *               scene:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               attachments:
 *                 type: array
 *                 items:
 *                   type: string
 *               weather:
 *                 $ref: '#/components/schemas/WeatherInfo'
 *               visibility:
 *                 type: string
 *                 enum: [private, public]
 *           example:
 *             title: "Updated Title"
 *             mood: "excited"
 *     responses:
 *       200:
 *         description: Diary updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Diary'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       403:
 *         description: Forbidden - not the owner
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Diary not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/:id', (req, res, next) => controller.update(req, res, next));

/**
 * @swagger
 * /api/diaries/{id}:
 *   delete:
 *     summary: Delete a diary
 *     description: Delete an existing diary (requires ownership)
 *     tags: [Diaries]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Diary ID
 *     responses:
 *       200:
 *         description: Diary deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Diary deleted successfully"
 *       403:
 *         description: Forbidden - not the owner
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Diary not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', (req, res, next) => controller.remove(req, res, next));

export default router;

