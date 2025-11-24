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
 * @fileoverview Analytics routes configuration
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller.js';
import { AnalyticsService } from '../services/analytics.service.js';
import { DiaryRepository } from '../repositories/diary.repository.js';
import { RecordRepository } from '../repositories/record.repository.js';
import { supabase } from '../config/supabase.js';

const router = Router();

// Initialize dependencies
const diaryRepository = new DiaryRepository(supabase);
const recordRepository = new RecordRepository(supabase);
const analyticsService = new AnalyticsService(diaryRepository, recordRepository);
const controller = new AnalyticsController(analyticsService);

/**
 * @swagger
 * /api/analytics/mood-distribution:
 *   get:
 *     summary: Get mood distribution
 *     description: Calculate the count and percentage for each mood type
 *     tags: [Analytics]
 *     security:
 *       - UserIdHeader: []
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Start date for filtering
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date-time
 *         description: End date for filtering
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   mood:
 *                     type: string
 *                     description: Mood name
 *                   count:
 *                     type: integer
 *                     description: Number of occurrences
 *                   percentage:
 *                     type: number
 *                     description: Percentage of total
 *             example:
 *               - mood: "happy"
 *                 count: 15
 *                 percentage: 45.5
 *               - mood: "calm"
 *                 count: 10
 *                 percentage: 30.3
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/mood-distribution', (req, res, next) => controller.getMoodDistribution(req, res, next));

/**
 * @swagger
 * /api/analytics/record-frequency:
 *   get:
 *     summary: Get record frequency
 *     description: Return daily or weekly record counts within a date range
 *     tags: [Analytics]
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
 *                 type: object
 *                 properties:
 *                   date:
 *                     type: string
 *                     format: date
 *                     description: Date
 *                   count:
 *                     type: integer
 *                     description: Number of records
 *             example:
 *               - date: "2025-01-15"
 *                 count: 3
 *               - date: "2025-01-16"
 *                 count: 5
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/record-frequency', (req, res, next) => controller.getRecordFrequency(req, res, next));

/**
 * @swagger
 * /api/analytics/keywords:
 *   get:
 *     summary: Get keyword analysis
 *     description: Extract and rank high-frequency words from diary content
 *     tags: [Analytics]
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
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 100
 *           maximum: 1000
 *         description: Maximum number of keywords to return
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   word:
 *                     type: string
 *                     description: Keyword
 *                   count:
 *                     type: integer
 *                     description: Frequency count
 *                   weight:
 *                     type: number
 *                     description: Weight/importance score
 *             example:
 *               - word: "happy"
 *                 count: 25
 *                 weight: 0.85
 *               - word: "work"
 *                 count: 18
 *                 weight: 0.62
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/keywords', (req, res, next) => controller.getKeywords(req, res, next));

/**
 * @swagger
 * /api/analytics/statistics:
 *   get:
 *     summary: Get statistics summary
 *     description: Return total count, current streak, and longest streak
 *     tags: [Analytics]
 *     security:
 *       - UserIdHeader: []
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalDiaries:
 *                   type: integer
 *                   description: Total number of diaries
 *                 totalRecords:
 *                   type: integer
 *                   description: Total number of records
 *                 currentStreak:
 *                   type: integer
 *                   description: Current consecutive days with entries
 *                 longestStreak:
 *                   type: integer
 *                   description: Longest consecutive days with entries
 *                 averagePerDay:
 *                   type: number
 *                   description: Average entries per day
 *             example:
 *               totalDiaries: 150
 *               totalRecords: 200
 *               currentStreak: 7
 *               longestStreak: 30
 *               averagePerDay: 1.5
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/statistics', (req, res, next) => controller.getStatistics(req, res, next));

/**
 * @swagger
 * /api/analytics/mood-trends:
 *   get:
 *     summary: Get mood trends
 *     description: Return time-series data of mood scores over a period
 *     tags: [Analytics]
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
 *                 type: object
 *                 properties:
 *                   date:
 *                     type: string
 *                     format: date
 *                     description: Date
 *                   mood:
 *                     type: string
 *                     description: Dominant mood
 *                   score:
 *                     type: number
 *                     description: Mood score
 *             example:
 *               - date: "2025-01-15"
 *                 mood: "happy"
 *                 score: 8.5
 *               - date: "2025-01-16"
 *                 mood: "calm"
 *                 score: 7.2
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/mood-trends', (req, res, next) => controller.getMoodTrends(req, res, next));

/**
 * @swagger
 * /api/analytics/activity-heatmap:
 *   get:
 *     summary: Get activity heatmap
 *     description: Return activity heatmap data for visualization
 *     tags: [Analytics]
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
 *                 type: object
 *                 properties:
 *                   date:
 *                     type: string
 *                     format: date
 *                     description: Date
 *                   count:
 *                     type: integer
 *                     description: Activity count
 *                   intensity:
 *                     type: number
 *                     description: Intensity level (0-1)
 *             example:
 *               - date: "2025-01-15"
 *                 count: 5
 *                 intensity: 0.8
 *               - date: "2025-01-16"
 *                 count: 2
 *                 intensity: 0.3
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/activity-heatmap', (req, res, next) => controller.getActivityHeatmap(req, res, next));

/**
 * @swagger
 * /api/analytics/insights:
 *   get:
 *     summary: Get AI insights
 *     description: Generate insights based on user's diary and record data
 *     tags: [Analytics]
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
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                     description: Insight type
 *                   title:
 *                     type: string
 *                     description: Insight title
 *                   description:
 *                     type: string
 *                     description: Insight description
 *                   data:
 *                     type: object
 *                     description: Supporting data
 *             example:
 *               - type: "mood_pattern"
 *                 title: "You're happiest on weekends"
 *                 description: "Your mood scores are 20% higher on Saturdays and Sundays"
 *                 data:
 *                   weekday_avg: 6.5
 *                   weekend_avg: 7.8
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/insights', (req, res, next) => controller.getInsights(req, res, next));

export default router;

