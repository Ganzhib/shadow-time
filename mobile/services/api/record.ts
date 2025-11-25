/**
 * Real API implementation of Record module
 * Handles record creation (text, voice, photo) and draft management
 * Implements hybrid storage for voice/photo records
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
import {
  saveVoiceRecordingLocally,
  savePhotosLocally,
} from '../localRecordStorage';
import { syncPendingUploads } from '../recordSyncService';

/**
 * Create a text record
 */
export const createText = async (input: TextRecordInput): Promise<RecordEntry> => {
  return await request<RecordEntry>('/api/records/text', {
    method: 'POST',
    body: input,
  });
};

/**
 * Create a voice record with hybrid storage
 * 1. Saves audio file locally for immediate UI feedback
 * 2. Uploads to server in background
 * 3. Deletes local file after successful upload
 * 
 * @param input - Voice record metadata
 * @param audioUri - Local URI of the audio file (from expo-av or file picker)
 * @param uploadImmediately - If true, uploads immediately; if false, queues for background sync
 * @returns Promise with record entry (may be optimistic if queued)
 */
export const createVoice = async (
  input: VoiceRecordInput,
  audioUri?: string,
  uploadImmediately: boolean = true
): Promise<RecordEntry> => {
  if (!audioUri) {
    throw new Error('Audio URI is required for voice record');
  }

  // Save to local storage first
  const { localUri, uploadId } = await saveVoiceRecordingLocally(audioUri, input);

  // If immediate upload requested, try to upload now
  if (uploadImmediately) {
    try {
      // Build FormData with audio file and metadata
      const formData = new FormData();
      
      // Read audio file as blob
      const audioBlob = await fetch(localUri).then(r => r.blob());
      formData.append('audio', audioBlob, 'recording.m4a');
      formData.append('mood', input.mood);
      
      if (input.scene) {
        formData.append('scene', input.scene);
      }
      
      if (input.tags && input.tags.length > 0) {
        formData.append('tags', JSON.stringify(input.tags));
      }
      
      if (input.duration !== undefined) {
        formData.append('duration', input.duration.toString());
      }

      // Upload and create voice record
      const record = await uploadRequest<RecordEntry>('/api/records/voice', formData);
      
      // Upload successful - trigger background sync to clean up
      syncPendingUploads().catch(err => {
        console.error('Background sync failed:', err);
      });
      
      return record;
    } catch (error) {
      // Upload failed - record is queued for background sync
      console.warn('Immediate upload failed, queued for background sync:', error);
      
      // Return optimistic record entry
      return {
        id: uploadId,
        userId: 'pending',
        type: 'voice',
        mood: input.mood,
        scene: input.scene,
        tags: input.tags || [],
        attachments: [localUri],
        duration: input.duration,
        isDraft: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  }

  // Return optimistic record entry (queued for background sync)
  return {
    id: uploadId,
    userId: 'pending',
    type: 'voice',
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments: [localUri],
    duration: input.duration,
    isDraft: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

/**
 * Create a photo record with hybrid storage
 * 1. Saves photo files locally for immediate UI feedback
 * 2. Uploads to server in background
 * 3. Deletes local files after successful upload
 * 
 * @param input - Photo record metadata
 * @param photoUris - Local URIs of the photo files (from expo-image-picker)
 * @param uploadImmediately - If true, uploads immediately; if false, queues for background sync
 * @returns Promise with record entry (may be optimistic if queued)
 */
export const createPhoto = async (
  input: PhotoRecordInput,
  photoUris?: string[],
  uploadImmediately: boolean = true
): Promise<RecordEntry> => {
  if (!photoUris || photoUris.length === 0) {
    throw new Error('At least one photo URI is required for photo record');
  }

  // Save to local storage first
  const { localUris, uploadId } = await savePhotosLocally(photoUris, input);

  // If immediate upload requested, try to upload now
  if (uploadImmediately) {
    try {
      // Build FormData with photo files and metadata
      const formData = new FormData();
      
      // Read and append all photo files
      for (const localUri of localUris) {
        const photoBlob = await fetch(localUri).then(r => r.blob());
        formData.append('photos', photoBlob, 'photo.jpg');
      }
      
      formData.append('mood', input.mood);
      
      if (input.content) {
        formData.append('content', input.content);
      }
      
      if (input.scene) {
        formData.append('scene', input.scene);
      }
      
      if (input.tags && input.tags.length > 0) {
        formData.append('tags', JSON.stringify(input.tags));
      }

      // Upload and create photo record
      const record = await uploadRequest<RecordEntry>('/api/records/photo', formData);
      
      // Upload successful - trigger background sync to clean up
      syncPendingUploads().catch(err => {
        console.error('Background sync failed:', err);
      });
      
      return record;
    } catch (error) {
      // Upload failed - record is queued for background sync
      console.warn('Immediate upload failed, queued for background sync:', error);
      
      // Return optimistic record entry
      return {
        id: uploadId,
        userId: 'pending',
        type: 'photo',
        content: input.content,
        mood: input.mood,
        scene: input.scene,
        tags: input.tags || [],
        attachments: localUris,
        isDraft: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  }

  // Return optimistic record entry (queued for background sync)
  return {
    id: uploadId,
    userId: 'pending',
    type: 'photo',
    content: input.content,
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments: localUris,
    isDraft: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

/**
 * Upload a file
 */
export const uploadFile = async (file: File | Blob): Promise<FileUploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);
  
  return await uploadRequest<FileUploadResponse>('/api/records/upload', formData);
};

/**
 * Get current draft
 */
export const getDraft = async (): Promise<DraftData | null> => {
  return await request<DraftData | null>('/api/records/draft', {
    method: 'GET',
  });
};

/**
 * Save draft
 */
export const saveDraft = async (draft: DraftData): Promise<void> => {
  await request<void>('/api/records/draft', {
    method: 'POST',
    body: draft,
  });
};

/**
 * Clear draft
 */
export const clearDraft = async (): Promise<void> => {
  await request<void>('/api/records/draft', {
    method: 'DELETE',
  });
};

/**
 * Trigger background sync of pending uploads
 * Call this when app comes to foreground or network is restored
 */
export const syncPendingRecords = async (): Promise<void> => {
  try {
    const result = await syncPendingUploads((status) => {
      console.log(`[RecordSync] Upload ${status.uploadId}: ${status.status}`);
    });
    console.log(`[RecordSync] Sync complete: ${result.success} success, ${result.failed} failed`);
  } catch (error) {
    console.error('[RecordSync] Sync failed:', error);
  }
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
  syncPendingRecords,
};
