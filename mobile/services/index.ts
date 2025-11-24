/**
 * Unified service layer entry point
 * Provides mode switching between mock and real API implementations
 */

import { shouldUseMock } from './config';
import { mockAPI } from './mock';
import { realAPI } from './api';

/**
 * Unified API object with mode switching
 * Automatically selects mock or real implementation based on configuration
 */
export const api = {
  auth: shouldUseMock('auth') ? mockAPI.auth : realAPI.auth,
  diary: shouldUseMock('diary') ? mockAPI.diary : realAPI.diary,
  record: shouldUseMock('record') ? mockAPI.record : realAPI.record,
  analytics: shouldUseMock('analytics') ? mockAPI.analytics : realAPI.analytics,
  theme: shouldUseMock('theme') ? mockAPI.theme : realAPI.theme,
  weather: shouldUseMock('weather') ? mockAPI.weather : realAPI.weather,
  atmosphere: shouldUseMock('atmosphere') ? mockAPI.atmosphere : realAPI.atmosphere,
};

export default api;

// Re-export types for convenience
export * from './types';

// Named exports for backward compatibility
export const authAPI = api.auth;
export const diaryAPI = api.diary;
export const recordAPI = api.record;
export const analyticsAPI = api.analytics;
export const themeAPI = api.theme;
export const weatherAPI = api.weather;
export const atmosphereAPI = api.atmosphere;
