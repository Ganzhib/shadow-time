/**
 * Real API implementation of Weather module
 * Handles weather data retrieval
 */

import { request } from './index';
import type { WeatherInfo, WeatherQuery } from '../types';

/**
 * Get current weather
 */
export const getCurrent = async (query: WeatherQuery = {}): Promise<WeatherInfo> => {
  return await request<WeatherInfo>('/api/weather/current', {
    method: 'GET',
    params: query,
  });
};

/**
 * Real Weather API object
 */
export const realWeatherAPI = {
  getCurrent,
};
