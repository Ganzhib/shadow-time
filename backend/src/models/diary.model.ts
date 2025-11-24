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
 * @fileoverview Diary data models and TypeScript interfaces
 * @author 甘智斌
 * @created 2025
 */

/**
 * Weather information associated with a diary entry
 */
export interface WeatherInfo {
  temperature: number;
  condition: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
}

/**
 * Diary entity representing a diary entry in the database
 */
export interface Diary {
  id: string;
  user_id: string;
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  weather?: WeatherInfo;
  visibility: 'private' | 'public';
  created_at: string;
  updated_at: string;
}

/**
 * Input data for creating or updating a diary
 */
export interface DiaryInput {
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags?: string[];
  attachments?: string[];
  weather?: WeatherInfo;
  visibility?: 'private' | 'public';
}

/**
 * Query parameters for listing diaries
 */
export interface DiaryListQuery {
  page?: number;
  pageSize?: number;
  mood?: string;
  scene?: string;
  search?: string;
  startDate?: string;
  endDate?: string;
  visibility?: 'private' | 'public';
}

/**
 * Response for diary list endpoint
 */
export interface DiaryListResponse {
  items: Diary[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Calendar response with diaries grouped by date
 */
export interface DiaryCalendarResponse {
  [date: string]: {
    id: string;
    title: string;
    mood?: string;
    created_at: string;
  }[];
}

/**
 * Query parameters for calendar view
 */
export interface CalendarQuery {
  year: number;
  month: number;
}
