/**
 * Real API implementation of Theme module
 * Handles theme listing and application
 */

import { request } from './index';
import type { Theme, UserTheme } from '../types';

/**
 * Get list of available themes
 */
export const list = async (): Promise<Theme[]> => {
  return await request<Theme[]>('/api/themes', {
    method: 'GET',
  });
};

/**
 * Get theme detail by ID
 */
export const detail = async (id: string): Promise<Theme> => {
  return await request<Theme>(`/api/themes/${id}`, {
    method: 'GET',
  });
};

/**
 * Apply a theme to user
 */
export const apply = async (themeId: string): Promise<UserTheme> => {
  return await request<UserTheme>('/api/themes/apply', {
    method: 'POST',
    body: { themeId },
  });
};

/**
 * Get user's current theme
 */
export const getUserTheme = async (): Promise<Theme | null> => {
  return await request<Theme | null>('/api/themes/user', {
    method: 'GET',
  });
};

/**
 * Real Theme API object
 */
export const realThemeAPI = {
  list,
  detail,
  apply,
  getUserTheme,
};
