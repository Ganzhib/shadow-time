/**
 * Mock implementation of Record API
 * Provides fake record creation and draft management for development
 */

import { delay, generateId, MOCK_USER_ID } from '../../base';
import type {
  RecordEntry,
  TextRecordInput,
  VoiceRecordInput,
  PhotoRecordInput,
  FileUploadResponse,
  DraftData,
} from '../../types';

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
 * Create a text record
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
  }

  return record;
};

/**
 * Create a voice record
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

  return record;
};

/**
 * Create a photo record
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
