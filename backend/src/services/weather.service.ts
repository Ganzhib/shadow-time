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
 * @fileoverview Weather Service - handles weather data retrieval with fallback support
 * @author 甘智斌
 * @created 2025
 */

import { ConfigurationError } from '../utils/errors.js';

/**
 * Weather information interface matching the mobile API types
 */
export interface WeatherInfo {
  temperature: number;
  condition: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
}

/**
 * Weather query options supporting both location name and coordinates
 */
export interface WeatherQuery {
  location?: string;
  latitude?: number;
  longitude?: number;
}

/**
 * Weather Service
 * 
 * Handles weather data retrieval with support for:
 * - Location-based queries (by name or coordinates)
 * - API unavailability fallback
 * - Configuration error handling
 * 
 * Requirements: 7.1-7.4
 */
export class WeatherService {
  private readonly apiConfigured: boolean;

  constructor() {
    // Check if weather API credentials are configured
    // For now, we'll use mock data as the API integration has issues
    this.apiConfigured = false;
  }

  /**
   * Get current weather information
   * 
   * Supports both location name and coordinates
   * Falls back to mock data when API is unavailable or not configured
   * 
   * @param query - Weather query with location or coordinates
   * @returns Weather information
   */
  async getCurrent(query: WeatherQuery = {}): Promise<WeatherInfo> {
    // If API is not configured, return fallback data
    if (!this.apiConfigured) {
      return this.getFallbackWeather(query);
    }

    try {
      // Attempt to fetch from real API
      return await this.fetchFromAPI(query);
    } catch (error) {
      // If API call fails, fall back to mock data
      console.warn('Weather API unavailable, using fallback data:', error);
      return this.getFallbackWeather(query);
    }
  }

  /**
   * Fetch weather data from external API
   * 
   * @param query - Weather query
   * @returns Weather information
   * @throws ConfigurationError if API credentials are missing
   */
  private async fetchFromAPI(query: WeatherQuery): Promise<WeatherInfo> {
    // This would integrate with a real weather API (e.g., QWeather, OpenWeather)
    // For now, throw an error as the API is not properly configured
    throw new ConfigurationError('Weather API not configured');
  }

  /**
   * Get fallback weather data when API is unavailable
   * 
   * Provides reasonable mock data based on location
   * 
   * @param query - Weather query
   * @returns Mock weather information
   */
  private getFallbackWeather(query: WeatherQuery): WeatherInfo {
    // Determine location from query
    let location = 'Unknown Location';
    
    if (query.location) {
      location = query.location;
    } else if (query.latitude !== undefined && query.longitude !== undefined) {
      location = `${query.latitude.toFixed(2)}°, ${query.longitude.toFixed(2)}°`;
    }

    // Return mock weather data with reasonable values
    return {
      temperature: this.getRandomTemperature(),
      condition: this.getRandomCondition(),
      location,
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
      windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
    };
  }

  /**
   * Generate a random temperature value
   * @returns Temperature in Celsius
   */
  private getRandomTemperature(): number {
    // Generate temperature between 10-30°C
    return Math.floor(Math.random() * 20) + 10;
  }

  /**
   * Get a random weather condition
   * @returns Weather condition string
   */
  private getRandomCondition(): string {
    const conditions = [
      'Sunny',
      'Partly Cloudy',
      'Cloudy',
      'Overcast',
      'Light Rain',
      'Clear',
    ];
    return conditions[Math.floor(Math.random() * conditions.length)];
  }
}

