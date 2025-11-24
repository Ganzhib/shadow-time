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
 * @fileoverview Theme routes configuration
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { ThemeController } from '../controllers/theme.controller.js';
import { ThemeService } from '../services/theme.service.js';
import { ThemeRepository } from '../repositories/theme.repository.js';
import { UserThemeRepository } from '../repositories/user-theme.repository.js';
import { supabase } from '../config/supabase.js';

const router = Router();

// Initialize dependencies
const themeRepository = new ThemeRepository(supabase);
const userThemeRepository = new UserThemeRepository(supabase);
const themeService = new ThemeService(themeRepository, userThemeRepository);
const controller = new ThemeController(themeService);

/**
 * @swagger
 * /api/themes:
 *   get:
 *     summary: Get all themes
 *     description: Retrieve all available themes
 *     tags: [Themes]
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Theme'
 */
router.get('/', (req, res, next) => controller.list(req, res, next));

/**
 * @swagger
 * /api/themes/user:
 *   get:
 *     summary: Get user's current theme
 *     description: Retrieve the user's selected theme or default theme
 *     tags: [Themes]
 *     security:
 *       - UserIdHeader: []
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Theme'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/user', (req, res, next) => controller.getUserTheme(req, res, next));

/**
 * @swagger
 * /api/themes/apply:
 *   post:
 *     summary: Apply a theme
 *     description: Apply a theme to the user's profile
 *     tags: [Themes]
 *     security:
 *       - UserIdHeader: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - theme_id
 *             properties:
 *               theme_id:
 *                 type: string
 *                 format: uuid
 *                 description: Theme ID to apply
 *           example:
 *             theme_id: "123e4567-e89b-12d3-a456-426614174000"
 *     responses:
 *       200:
 *         description: Theme applied successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user_id:
 *                   type: string
 *                   format: uuid
 *                 theme_id:
 *                   type: string
 *                   format: uuid
 *                 applied_at:
 *                   type: string
 *                   format: date-time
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
 *         description: Theme not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/apply', (req, res, next) => controller.apply(req, res, next));

/**
 * @swagger
 * /api/themes/{id}:
 *   get:
 *     summary: Get theme details
 *     description: Retrieve complete theme configuration by ID
 *     tags: [Themes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Theme ID
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Theme'
 *       404:
 *         description: Theme not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', (req, res, next) => controller.detail(req, res, next));

export default router;

