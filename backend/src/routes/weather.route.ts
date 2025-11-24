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
 * @fileoverview Weather routes - defines weather-related API endpoints
 * @author 甘智斌
 * @created 2025
 */

import { Router } from 'express';
import { WeatherController } from '../controllers/weather.controller.js';
import { WeatherService } from '../services/weather.service.js';

const router = Router();

// Initialize service and controller
const weatherService = new WeatherService();
const weatherController = new WeatherController(weatherService);

/**
 * @swagger
 * /api/weather/current:
 *   get:
 *     summary: Get current weather
 *     description: Get current weather information by location name or coordinates
 *     tags: [Weather]
 *     parameters:
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Location name (e.g., "Beijing", "New York")
 *       - in: query
 *         name: latitude
 *         schema:
 *           type: number
 *         description: Latitude coordinate
 *       - in: query
 *         name: longitude
 *         schema:
 *           type: number
 *         description: Longitude coordinate
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WeatherInfo'
 *             example:
 *               temperature: 22
 *               condition: "Sunny"
 *               location: "Beijing"
 *               humidity: 45
 *               windSpeed: 12
 *       400:
 *         description: Missing location or coordinates
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Weather API error or configuration error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/current', weatherController.getCurrent);

export default router;
