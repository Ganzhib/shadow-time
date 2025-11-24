/**
 * Mock implementation of Theme API
 * Uses theme presets from mockData
 */

import { delay, generateId, MOCK_USER_ID } from '../../base';
import { themePresets } from '../../../constants/mockData';
import type { Theme, UserTheme } from '../../types';

// Convert mockData themes to API format
const mockThemes: Theme[] = themePresets.map((preset) => ({
  id: preset.id,
  name: preset.name,
  time: preset.time,
  weather: preset.weather,
  mood: preset.mood,
  gradient: preset.gradient,
  texture: preset.texture,
  preview: `mock://themes/${preset.id}/preview.jpg`,
}));

// Current user theme
let currentUserTheme: UserTheme | null = {
  userId: MOCK_USER_ID,
  themeId: 'dawn',
  appliedAt: new Date().toISOString(),
};

/**
 * Get list of available themes
 */
export const list = async (): Promise<Theme[]> => {
  await delay(200);
  return mockThemes;
};

/**
 * Get theme detail by ID
 */
export const detail = async (id: string): Promise<Theme> => {
  await delay(150);

  const theme = mockThemes.find((t) => t.id === id);
  if (!theme) {
    throw new Error('Theme not found');
  }

  return theme;
};

/**
 * Apply a theme to user
 */
export const apply = async (themeId: string): Promise<UserTheme> => {
  await delay(200);

  // Check if theme exists
  const theme = mockThemes.find((t) => t.id === themeId);
  if (!theme) {
    throw new Error('Theme not found');
  }

  // Update current user theme
  currentUserTheme = {
    userId: MOCK_USER_ID,
    themeId,
    appliedAt: new Date().toISOString(),
  };

  return currentUserTheme;
};

/**
 * Get user's current theme
 */
export const getUserTheme = async (userId: string): Promise<UserTheme | null> => {
  await delay(150);

  if (userId !== MOCK_USER_ID) {
    return null;
  }

  return currentUserTheme;
};

/**
 * Mock Theme API object
 */
export const mockThemeAPI = {
  list,
  detail,
  apply,
  getUserTheme,
};
