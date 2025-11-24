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
  return await request<Theme[]>('/theme', {
    method: 'GET',
  });
};

/**
 * Get theme detail by ID
 */
export const detail = async (id: string): Promise<Theme> => {
  return await request<Theme>(`/theme/${id}`, {
    method: 'GET',
  });
};

/**
 * Apply a theme to user
 */
export const apply = async (themeId: string): Promise<UserTheme> => {
  return await request<UserTheme>('/theme/apply', {
    method: 'POST',
    body: { themeId },
  });
};

/**
 * Get user's current theme
 */
export const getUserTheme = async (userId: string): Promise<UserTheme | null> => {
  return await request<UserTheme | null>(`/theme/user/${userId}`, {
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
