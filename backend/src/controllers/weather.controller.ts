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
 * @fileoverview Weather Controller - handles weather-related HTTP requests
 * @author 甘智斌
 * @created 2025
 */

import type { Request } from 'express';
import { BaseController } from './base.controller.js';
import { WeatherService, type WeatherQuery } from '../services/weather.service.js';

/**
 * Weather Controller
 * 
 * Handles HTTP requests for weather data
 * Supports location-based and coordinate-based queries
 * 
 * Requirements: 7.1-7.4
 */
export class WeatherController extends BaseController {
  constructor(private readonly weatherService: WeatherService) {
    super();
  }

  /**
   * Get current weather
   * 
   * Query parameters:
   * - location: Location name (e.g., "Beijing", "New York")
   * - latitude: Latitude coordinate
   * - longitude: Longitude coordinate
   * 
   * @route GET /api/weather/current
   */
  getCurrent = this.handleRequest(async (req: Request) => {
    const query: WeatherQuery = {};

    // Extract location from query parameters
    if (req.query.location && typeof req.query.location === 'string') {
      query.location = req.query.location.trim();
    }

    // Extract coordinates from query parameters
    if (req.query.latitude && req.query.longitude) {
      const lat = parseFloat(req.query.latitude as string);
      const lon = parseFloat(req.query.longitude as string);

      if (!isNaN(lat) && !isNaN(lon)) {
        query.latitude = lat;
        query.longitude = lon;
      }
    }

    // Get weather data from service
    return await this.weatherService.getCurrent(query);
  });
}
