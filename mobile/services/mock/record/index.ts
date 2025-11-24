/**
 * Mock implementation of Record API
 * Provides fake record creation and draft management for development
 * 
 * NOTE: When a record is created, it automatically creates a corresponding Diary entry.
 * This simulates the backend behavior where Record → Diary conversion happens automatically.
 */

import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  RecordEntry,
  TextRecordInput,
  VoiceRecordInput,
  PhotoRecordInput,
  FileUploadResponse,
  DraftData,
  Diary,
} from '../../types';

// Import diary mock to sync records → diaries
import { mockDiaries } from './../../mock/diary/mockData';

// In-memory record storage
const records: RecordEntry[] = [];

// In-memory draft storage
let currentDraft: DraftData | null = null;

/**
 * Generate mock file URL (不使用CDN，直接生成mock数据)
 */
const generateMockFileUrl = (filename: string): string => {
  return `mock://files/${generateId()}/${filename}`;
};

/**
 * Helper: Convert Record to Diary
 * This simulates the backend automatic conversion
 */
const convertRecordToDiary = (record: RecordEntry): Diary => {
  const now = new Date().toISOString();
  
  // Generate title based on record type
  let title = '';
  if (record.type === 'text') {
    // Use first 20 chars of content as title
    title = record.content?.substring(0, 20) || '文字记录';
    if (record.content && record.content.length > 20) {
      title += '...';
    }
  } else if (record.type === 'voice') {
    title = `语音记录 ${record.duration ? `(${record.duration}秒)` : ''}`;
  } else if (record.type === 'photo') {
    title = `照片记录 ${record.attachments.length > 0 ? `(${record.attachments.length}张)` : ''}`;
  }

  return {
    id: generateId(),
    userId: record.userId,
    title,
    content: record.content || '',
    mood: record.mood,
    scene: record.scene,
    tags: record.tags,
    attachments: record.attachments,
    visibility: 'private',
    createdAt: now,
    updatedAt: now,
  };
};

/**
 * Create a text record
 * Automatically creates a corresponding Diary entry if not a draft
 */
export const createText = async (input: TextRecordInput): Promise<RecordEntry> => {
  await delay(200);

  const now = new Date().toISOString();
  const record: RecordEntry = {
    id: generateId(),
    userId: MOCK_USER_ID,
    type: 'text',
    content: input.content,
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments: [],
    isDraft: input.isDraft || false,
    createdAt: now,
    updatedAt: now,
  };

  if (!record.isDraft) {
    records.push(record);
    
    // 🔄 Auto-convert to Diary (simulating backend behavior)
    const diary = convertRecordToDiary(record);
    mockDiaries.push(diary);
    
    console.log(`✨ Record ${record.id} auto-converted to Diary ${diary.id}`);
  }

  return record;
};

/**
 * Create a voice record
 * Automatically creates a corresponding Diary entry
 */
export const createVoice = async (
  input: VoiceRecordInput,
  audioFile?: File | Blob
): Promise<RecordEntry> => {
  await delay(250);

  const now = new Date().toISOString();
  const attachments: string[] = [];

  // If audio file provided, generate mock URL
  if (audioFile) {
    const filename = audioFile instanceof File ? audioFile.name : 'voice-recording.m4a';
    attachments.push(generateMockFileUrl(filename));
  }

  const record: RecordEntry = {
    id: generateId(),
    userId: MOCK_USER_ID,
    type: 'voice',
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments,
    duration: input.duration,
    isDraft: false,
    createdAt: now,
    updatedAt: now,
  };

  records.push(record);
  
  // 🔄 Auto-convert to Diary (simulating backend behavior)
  const diary = convertRecordToDiary(record);
  mockDiaries.push(diary);
  
  console.log(`✨ Voice Record ${record.id} auto-converted to Diary ${diary.id}`);

  return record;
};

/**
 * Create a photo record
 * Automatically creates a corresponding Diary entry
 */
export const createPhoto = async (
  input: PhotoRecordInput,
  photoFiles?: (File | Blob)[]
): Promise<RecordEntry> => {
  await delay(250);

  const now = new Date().toISOString();
  const attachments: string[] = [];

  // If photo files provided, generate mock URLs
  if (photoFiles && photoFiles.length > 0) {
    photoFiles.forEach((file, index) => {
      const filename = file instanceof File ? file.name : `photo-${index + 1}.jpg`;
      attachments.push(generateMockFileUrl(filename));
    });
  }

  const record: RecordEntry = {
    id: generateId(),
    userId: MOCK_USER_ID,
    type: 'photo',
    content: input.content,
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments,
    isDraft: false,
    createdAt: now,
    updatedAt: now,
  };

  records.push(record);
  
  // 🔄 Auto-convert to Diary (simulating backend behavior)
  const diary = convertRecordToDiary(record);
  mockDiaries.push(diary);
  
  console.log(`✨ Photo Record ${record.id} auto-converted to Diary ${diary.id}`);

  return record;
};

/**
 * Upload a file (mock implementation)
 */
export const uploadFile = async (file: File | Blob): Promise<FileUploadResponse> => {
  await delay(300);

  const filename = file instanceof File ? file.name : 'uploaded-file';
  const size = file.size || 0;

  return {
    url: generateMockFileUrl(filename),
    filename,
    size,
  };
};

/**
 * Get current draft
 */
export const getDraft = async (): Promise<DraftData | null> => {
  await delay(100);
  return currentDraft;
};

/**
 * Save draft
 */
export const saveDraft = async (draft: DraftData): Promise<void> => {
  await delay(150);
  currentDraft = {
    ...draft,
    savedAt: new Date().toISOString(),
  };
};

/**
 * Clear draft
 */
export const clearDraft = async (): Promise<void> => {
  await delay(100);
  currentDraft = null;
};

/**
 * Get all records (helper for testing)
 */
export const getAllRecords = (): RecordEntry[] => {
  return [...records];
};

/**
 * Mock Record API object
 */
export const mockRecordAPI = {
  createText,
  createVoice,
  createPhoto,
  uploadFile,
  getDraft,
  saveDraft,
  clearDraft,
};
