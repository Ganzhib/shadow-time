/**
 * Real API implementation of Atmosphere module
 * Handles templates, stickers, and public diaries
 */

import { request } from './index';
import type {
  Template,
  Sticker,
  StickerCategory,
  PublicDiaryListQuery,
  PublicDiaryListResponse,
} from '../types';

/**
 * Get list of templates
 */
export const getTemplates = async (category?: string): Promise<Template[]> => {
  return await request<Template[]>('/api/atmosphere/templates', {
    method: 'GET',
    params: category ? { category } : undefined,
  });
};

/**
 * Get template detail
 */
export const getTemplateDetail = async (id: string): Promise<Template> => {
  return await request<Template>(`/api/atmosphere/templates/${id}`, {
    method: 'GET',
  });
};

/**
 * Get list of stickers
 */
export const getStickers = async (category?: string): Promise<Sticker[]> => {
  return await request<Sticker[]>('/api/atmosphere/stickers', {
    method: 'GET',
    params: category ? { category } : undefined,
  });
};

/**
 * Get sticker categories
 */
export const getStickerCategories = async (): Promise<StickerCategory[]> => {
  return await request<StickerCategory[]>('/api/atmosphere/stickers/categories', {
    method: 'GET',
  });
};

/**
 * Get public diaries
 */
export const getPublicDiaries = async (
  query: PublicDiaryListQuery = {}
): Promise<PublicDiaryListResponse> => {
  return await request<PublicDiaryListResponse>('/api/atmosphere/public-diaries', {
    method: 'GET',
    params: query,
  });
};

/**
 * Like a public diary
 */
export const likePublicDiary = async (id: string): Promise<{ success: boolean; likes: number }> => {
  return await request<{ success: boolean; likes: number }>(
    `/api/atmosphere/public-diaries/${id}/like`,
    {
      method: 'POST',
    }
  );
};

/**
 * Real Atmosphere API object
 */
export const realAtmosphereAPI = {
  getTemplates,
  getTemplateDetail,
  getStickers,
  getStickerCategories,
  getPublicDiaries,
  likePublicDiary,
};
