/**
 * Real API implementation of Record module
 * Handles record creation (text, voice, photo) and draft management
 */

import { request, uploadRequest } from './index';
import type {
  RecordEntry,
  TextRecordInput,
  VoiceRecordInput,
  PhotoRecordInput,
  FileUploadResponse,
  DraftData,
} from '../types';

/**
 * Create a text record
 */
export const createText = async (input: TextRecordInput): Promise<RecordEntry> => {
  return await request<RecordEntry>('/record/text', {
    method: 'POST',
    body: input,
  });
};

/**
 * Create a voice record
 */
export const createVoice = async (
  input: VoiceRecordInput,
  audioFile?: File | Blob
): Promise<RecordEntry> => {
  // If audio file provided, upload it first
  let audioUrl: string | undefined;
  if (audioFile) {
    const formData = new FormData();
    formData.append('file', audioFile);
    formData.append('type', 'audio');
    
    const uploadResponse = await uploadRequest<FileUploadResponse>('/upload', formData);
    audioUrl = uploadResponse.url;
  }

  // Create voice record with audio URL
  return await request<RecordEntry>('/record/voice', {
    method: 'POST',
    body: {
      ...input,
      attachments: audioUrl ? [audioUrl] : [],
    },
  });
};

/**
 * Create a photo record
 */
export const createPhoto = async (
  input: PhotoRecordInput,
  photoFiles?: (File | Blob)[]
): Promise<RecordEntry> => {
  // If photo files provided, upload them first
  const photoUrls: string[] = [];
  if (photoFiles && photoFiles.length > 0) {
    for (const file of photoFiles) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'image');
      
      const uploadResponse = await uploadRequest<FileUploadResponse>('/upload', formData);
      photoUrls.push(uploadResponse.url);
    }
  }

  // Create photo record with photo URLs
  return await request<RecordEntry>('/record/photo', {
    method: 'POST',
    body: {
      ...input,
      attachments: photoUrls,
    },
  });
};

/**
 * Upload a file
 */
export const uploadFile = async (file: File | Blob): Promise<FileUploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  
  return await uploadRequest<FileUploadResponse>('/upload', formData);
};

/**
 * Get current draft
 */
export const getDraft = async (): Promise<DraftData | null> => {
  return await request<DraftData | null>('/record/draft', {
    method: 'GET',
  });
};

/**
 * Save draft
 */
export const saveDraft = async (draft: DraftData): Promise<void> => {
  await request<void>('/record/draft', {
    method: 'POST',
    body: draft,
  });
};

/**
 * Clear draft
 */
export const clearDraft = async (): Promise<void> => {
  await request<void>('/record/draft', {
    method: 'DELETE',
  });
};

/**
 * Real Record API object
 */
export const realRecordAPI = {
  createText,
  createVoice,
  createPhoto,
  uploadFile,
  getDraft,
  saveDraft,
  clearDraft,
};
