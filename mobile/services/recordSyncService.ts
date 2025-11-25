/**
 * Background sync service for uploading pending records
 * Handles automatic upload when network is available
 */

import { File } from 'expo-file-system';
import { uploadRequest } from './api/index';
import type { RecordEntry } from './types';
import {
  getPendingUploads,
  removePendingUpload,
  deleteLocalFilesForUpload,
  getLocalFilesForUpload,
  type PendingUpload,
} from './localRecordStorage';

/**
 * Sync status for a pending upload
 */
export interface SyncStatus {
  uploadId: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
  progress?: number;
}

/**
 * Sync result
 */
export interface SyncResult {
  success: number;
  failed: number;
  statuses: SyncStatus[];
}

/**
 * Check if network is available
 * Note: In a real app, you'd use NetInfo from @react-native-community/netinfo
 */
async function isNetworkAvailable(): Promise<boolean> {
  try {
    // Simple network check - try to fetch a small resource
    const response = await fetch('https://www.google.com/favicon.ico', {
      method: 'HEAD',
      cache: 'no-cache',
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Upload a single voice record
 */
async function uploadVoiceRecord(upload: PendingUpload): Promise<RecordEntry> {
  const { localUri, metadata } = upload;

  // Check if file exists
  const file = new File(localUri);
  if (!file.exists) {
    throw new Error('Local file not found');
  }

  // Create FormData
  const formData = new FormData();
  
  // Add audio file
  const audioBlob = await fetch(localUri).then(r => r.blob());
  formData.append('audio', audioBlob, 'recording.m4a');
  
  // Add metadata
  formData.append('mood', metadata.mood);
  
  if (metadata.scene) {
    formData.append('scene', metadata.scene);
  }
  
  if (metadata.tags && metadata.tags.length > 0) {
    formData.append('tags', JSON.stringify(metadata.tags));
  }
  
  if (metadata.duration !== undefined) {
    formData.append('duration', metadata.duration.toString());
  }

  // Upload
  return await uploadRequest<RecordEntry>('/api/records/voice', formData);
}

/**
 * Upload a single photo record
 */
async function uploadPhotoRecord(upload: PendingUpload): Promise<RecordEntry> {
  const { metadata } = upload;

  // Get all local files for this upload
  const localUris = await getLocalFilesForUpload(upload.id);
  
  if (localUris.length === 0) {
    throw new Error('No local files found');
  }

  // Create FormData
  const formData = new FormData();
  
  // Add all photo files
  for (const localUri of localUris) {
    const file = new File(localUri);
    if (!file.exists) {
      continue;
    }
    
    const photoBlob = await fetch(localUri).then(r => r.blob());
    formData.append('photos', photoBlob, 'photo.jpg');
  }
  
  // Add metadata
  formData.append('mood', metadata.mood);
  
  if (metadata.content) {
    formData.append('content', metadata.content);
  }
  
  if (metadata.scene) {
    formData.append('scene', metadata.scene);
  }
  
  if (metadata.tags && metadata.tags.length > 0) {
    formData.append('tags', JSON.stringify(metadata.tags));
  }

  // Upload
  return await uploadRequest<RecordEntry>('/api/records/photo', formData);
}

/**
 * Sync a single pending upload
 */
async function syncSingleUpload(upload: PendingUpload): Promise<SyncStatus> {
  const status: SyncStatus = {
    uploadId: upload.id,
    status: 'uploading',
  };

  try {
    // Upload based on type
    let record: RecordEntry;
    if (upload.type === 'voice') {
      record = await uploadVoiceRecord(upload);
    } else {
      record = await uploadPhotoRecord(upload);
    }

    // Upload successful - remove from pending and delete local files
    await removePendingUpload(upload.id);
    await deleteLocalFilesForUpload(upload.id);

    status.status = 'success';
    status.progress = 100;

    return status;
  } catch (error) {
    status.status = 'error';
    status.error = error instanceof Error ? error.message : 'Upload failed';
    return status;
  }
}

/**
 * Sync all pending uploads
 * @param onProgress - Optional callback for progress updates
 * @returns Sync result with success/failure counts
 */
export async function syncPendingUploads(
  onProgress?: (status: SyncStatus) => void
): Promise<SyncResult> {
  const result: SyncResult = {
    success: 0,
    failed: 0,
    statuses: [],
  };

  // Check network availability
  const networkAvailable = await isNetworkAvailable();
  if (!networkAvailable) {
    console.log('Network not available, skipping sync');
    return result;
  }

  // Get all pending uploads
  const pending = await getPendingUploads();
  
  if (pending.length === 0) {
    console.log('No pending uploads to sync');
    return result;
  }

  console.log(`Syncing ${pending.length} pending uploads...`);

  // Sync each upload
  for (const upload of pending) {
    const status = await syncSingleUpload(upload);
    
    if (status.status === 'success') {
      result.success++;
    } else {
      result.failed++;
    }
    
    result.statuses.push(status);
    
    // Call progress callback
    if (onProgress) {
      onProgress(status);
    }
  }

  console.log(`Sync complete: ${result.success} success, ${result.failed} failed`);

  return result;
}

/**
 * Start automatic sync on app foreground
 * Call this when the app comes to foreground
 */
export async function startAutoSync(): Promise<void> {
  console.log('Starting auto-sync...');
  await syncPendingUploads((status) => {
    console.log(`Upload ${status.uploadId}: ${status.status}`);
  });
}

/**
 * Retry failed uploads
 * Only retries uploads that previously failed
 */
export async function retryFailedUploads(): Promise<SyncResult> {
  // For now, just sync all pending uploads
  // In a more sophisticated implementation, you'd track failed uploads separately
  return await syncPendingUploads();
}
