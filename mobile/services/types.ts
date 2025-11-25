/**
 * TypeScript type definitions for the service layer
 * Defines all interfaces for API requests, responses, and entities
 */

// ============================================================================
// Common Types
// ============================================================================

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface APIError extends Error {
  message: string;
  status?: number;
  body?: any;
  code?: string;
}

// ============================================================================
// Authentication Module
// ============================================================================

export interface User {
  id: string;
  email: string;
  nickname?: string;
  avatar?: string;
  signature?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  nickname?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  nickname?: string;
  avatar?: string;
  signature?: string;
}

// ============================================================================
// Diary Module
// ============================================================================

export interface WeatherInfo {
  temperature: number;
  condition: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
}

export interface Diary {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  weather?: WeatherInfo;
  visibility: 'private' | 'public';
  createdAt: string;
  updatedAt: string;
}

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

export interface DiaryListResponse extends PaginatedResponse<Diary> {}

export interface DiaryCalendarResponse {
  [date: string]: {
    id: string;
    title: string;
    mood?: string;
    created_at: string;
  }[];
}

// ============================================================================
// Record Module
// ============================================================================

export interface RecordEntry {
  id: string;
  userId: string;
  type: 'text' | 'voice' | 'photo';
  content?: string;
  mood: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  duration?: number; // for voice records in seconds
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TextRecordInput {
  content: string;
  mood: string;
  scene?: string;
  tags?: string[];
  isDraft?: boolean;
}

export interface VoiceRecordInput {
  mood: string;
  scene?: string;
  tags?: string[];
  duration?: number;
}

export interface PhotoRecordInput {
  content?: string;
  mood: string;
  scene?: string;
  tags?: string[];
}

export interface FileUploadResponse {
  url: string;
  filename: string;
  size: number;
}

export interface DraftData {
  type: 'text' | 'voice' | 'photo';
  content?: string;
  mood?: string;
  scene?: string;
  tags?: string[];
  attachments?: string[];
  duration?: number;
  savedAt: string;
}

// ============================================================================
// Analytics Module
// ============================================================================

export interface MoodDistribution {
  mood: string;
  count: number;
  percentage: number;
}

export interface RecordFrequency {
  date: string;
  count: number;
}

export interface Keyword {
  text: string;
  weight: number;
}

export interface Statistics {
  totalDiaries: number;
  totalRecords: number;
  currentStreak: number;
  longestStreak: number;
  averageMood: number;
}

export interface MoodTrend {
  date: string;
  mood: string;
  sentiment: number;
}

export interface ActivityHeatmap {
  date: string;
  value: number;
}

export interface Insight {
  type: 'mood' | 'activity' | 'keyword' | 'pattern';
  title: string;
  description: string;
  data: any;
}

export interface AnalyticsQuery {
  startDate?: string;
  endDate?: string;
}

// ============================================================================
// Theme Module
// ============================================================================

export interface Theme {
  id: string;
  name: string;
  time: string;
  weather: string;
  mood: string;
  gradient: [string, string];
  texture: string;
  preview?: string;
}

export interface UserTheme {
  userId: string;
  themeId: string;
  appliedAt: string;
}

// ============================================================================
// Weather Module
// ============================================================================

export interface WeatherQuery {
  location?: string;
  latitude?: number;
  longitude?: number;
}

// ============================================================================
// Atmosphere Module
// ============================================================================

export interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  preview: string;
  content: string;
}

export interface Sticker {
  id: string;
  name: string;
  url: string;
  category: string;
  tags: string[];
}

export interface StickerCategory {
  id: string;
  name: string;
  count: number;
}

export interface PublicDiary {
  id: string;
  userId: string;
  username: string;
  userAvatar?: string;
  title: string;
  content: string;
  mood: string;
  tags: string[];
  attachments: string[];
  likes: number;
  isLiked: boolean;
  createdAt: string;
}

export interface PublicDiaryListQuery {
  page?: number;
  pageSize?: number;
  mood?: string;
  sortBy?: 'latest' | 'popular';
}

export interface PublicDiaryListResponse extends PaginatedResponse<PublicDiary> {}

// ============================================================================
// HTTP Client Types
// ============================================================================

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, any>;
}
