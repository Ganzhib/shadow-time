/**
 * Mock implementation of Weather API
 * Provides fake weather data for development
 */

import { delay } from '../../base';
import type { WeatherInfo, WeatherQuery } from '../../types';

// Mock weather conditions
const weatherConditions = ['晴', '多云', '阴', '小雨', '中雨', '雪'];

/**
 * Get current weather
 */
export const getCurrent = async (query: WeatherQuery = {}): Promise<WeatherInfo> => {
  await delay(200);

  // Generate random weather data
  const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
  const temperature = Math.floor(Math.random() * 30) + 5; // 5-35°C
  const humidity = Math.floor(Math.random() * 60) + 40; // 40-100%
  const windSpeed = Math.floor(Math.random() * 20) + 1; // 1-20 km/h

  // Use provided location or default
  const location = query.location || '杭州';

  return {
    temperature,
    condition,
    location,
    humidity,
    windSpeed,
  };
};

/**
 * Mock Weather API object
 */
export const mockWeatherAPI = {
  getCurrent,
};
