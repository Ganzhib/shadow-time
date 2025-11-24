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
 * @fileoverview Atmosphere routes configuration
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { AtmosphereController } from '../controllers/atmosphere.controller.js';
import { AtmosphereService } from '../services/atmosphere.service.js';
import { TemplateRepository } from '../repositories/template.repository.js';
import { StickerRepository } from '../repositories/sticker.repository.js';
import { DiaryRepository } from '../repositories/diary.repository.js';
import { DiaryLikeRepository } from '../repositories/diary-like.repository.js';
import { supabase } from '../config/supabase.js';

const router = Router();

// Initialize dependencies
const templateRepository = new TemplateRepository(supabase);
const stickerRepository = new StickerRepository(supabase);
const diaryRepository = new DiaryRepository(supabase);
const diaryLikeRepository = new DiaryLikeRepository(supabase);

const atmosphereService = new AtmosphereService(
  templateRepository,
  stickerRepository,
  diaryRepository,
  diaryLikeRepository
);

const controller = new AtmosphereController(atmosphereService);

/**
 * @swagger
 * /api/atmosphere/templates:
 *   get:
 *     summary: Get templates
 *     description: Retrieve templates with optional category filter
 *     tags: [Atmosphere]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Template'
 */
router.get('/templates', (req, res, next) => controller.getTemplates(req, res, next));

/**
 * @swagger
 * /api/atmosphere/templates/{id}:
 *   get:
 *     summary: Get template details
 *     description: Retrieve complete template configuration by ID
 *     tags: [Atmosphere]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Template ID
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Template'
 *       404:
 *         description: Template not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/templates/:id', (req, res, next) => controller.getTemplateDetail(req, res, next));

/**
 * @swagger
 * /api/atmosphere/stickers:
 *   get:
 *     summary: Get stickers
 *     description: Retrieve stickers with optional category filter
 *     tags: [Atmosphere]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Sticker'
 */
router.get('/stickers', (req, res, next) => controller.getStickers(req, res, next));

/**
 * @swagger
 * /api/atmosphere/stickers/categories:
 *   get:
 *     summary: Get sticker categories
 *     description: Retrieve all available sticker category names
 *     tags: [Atmosphere]
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *             example:
 *               - "emotions"
 *               - "activities"
 *               - "nature"
 */
router.get('/stickers/categories', (req, res, next) => controller.getStickerCategories(req, res, next));

/**
 * @swagger
 * /api/atmosphere/public-diaries:
 *   get:
 *     summary: Get public diaries
 *     description: Retrieve public diaries with pagination and sorting
 *     tags: [Atmosphere]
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
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [created_at, popularity]
 *           default: created_at
 *         description: Sort by field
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
router.get('/public-diaries', (req, res, next) => controller.getPublicDiaries(req, res, next));

/**
 * @swagger
 * /api/atmosphere/public-diaries/like:
 *   post:
 *     summary: Like a public diary
 *     description: Increment like count and record user's like action
 *     tags: [Atmosphere]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - diary_id
 *             properties:
 *               diary_id:
 *                 type: string
 *                 format: uuid
 *                 description: Diary ID to like
 *           example:
 *             diary_id: "123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: Like recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Diary liked successfully"
 *                 likes:
 *                   type: integer
 *                   description: Total like count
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
 *       404:
 *         description: Diary not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/public-diaries/like', (req, res, next) => controller.likePublicDiary(req, res, next));

export default router;
