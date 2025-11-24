/**
 * Mock API aggregator
 * Exports all mock module implementations
 */

import { mockAuthAPI } from './auth';
import { diaryMockAPI } from './diary';
import { mockRecordAPI } from './record';
import { mockAnalyticsAPI } from './analytics';
import { mockThemeAPI } from './theme';
import { mockWeatherAPI } from './weather';
import { mockAtmosphereAPI } from './atmosphere';

/**
 * Aggregated mock API object
 */
export const mockAPI = {
  auth: mockAuthAPI,
  diary: diaryMockAPI,
  record: mockRecordAPI,
  analytics: mockAnalyticsAPI,
  theme: mockThemeAPI,
  weather: mockWeatherAPI,
  atmosphere: mockAtmosphereAPI,
};

export default mockAPI;
