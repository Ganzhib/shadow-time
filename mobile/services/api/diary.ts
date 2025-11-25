/**
 * Real API implementation of Diary module
 * Handles diary CRUD operations, filtering, and calendar views
 */

import { request } from './index';
import type {
  Diary,
  DiaryInput,
  DiaryListQuery,
  DiaryListResponse,
  DiaryCalendarResponse,
} from '../types';

/**
 * Get list of diaries with filtering and pagination
 */
export const list = async (params: DiaryListQuery = {}): Promise<DiaryListResponse> => {
  return await request<DiaryListResponse>('/api/diaries', {
    method: 'GET',
    params,
  });
};

/**
 * Get diary timeline (all diaries without pagination)
 */
export const timeline = async (params: DiaryListQuery = {}): Promise<Diary[]> => {
  return await request<Diary[]>('/api/diaries/timeline', {
    method: 'GET',
    params,
  });
};

/**
 * Get calendar view of diaries for a specific month
 */
export const calendar = async (year: number, month: number): Promise<DiaryCalendarResponse> => {
  return await request<DiaryCalendarResponse>('/api/diaries/calendar', {
    method: 'GET',
    params: { year, month },
  });
};

/**
 * Get diary detail by ID
 */
export const detail = async (id: string): Promise<Diary> => {
  return await request<Diary>(`/api/diaries/${id}`, {
    method: 'GET',
  });
};

/**
 * Create a new diary
 */
export const create = async (input: DiaryInput): Promise<Diary> => {
  return await request<Diary>('/api/diaries', {
    method: 'POST',
    body: input,
  });
};

/**
 * Update an existing diary
 */
export const update = async (id: string, input: Partial<DiaryInput>): Promise<Diary> => {
  return await request<Diary>(`/api/diaries/${id}`, {
    method: 'PUT',
    body: input,
  });
};

/**
 * Delete a diary
 */
export const deleteDiary = async (id: string): Promise<{ success: boolean }> => {
  return await request<{ success: boolean }>(`/api/diaries/${id}`, {
    method: 'DELETE',
  });
};

/**
 * Get public diaries
 */
export const publicDiaries = async (params: DiaryListQuery = {}): Promise<DiaryListResponse> => {
  return await request<DiaryListResponse>('/api/diaries/public', {
    method: 'GET',
    params,
  });
};

/**
 * Real Diary API object
 */
export const realDiaryAPI = {
  list,
  timeline,
  calendar,
  detail,
  create,
  update,
  delete: deleteDiary,
  publicDiaries,
};
