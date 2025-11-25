/**
 * Local storage utility for voice recordings
 * Implements hybrid storage: save locally first, upload in background
 */

import { Paths, Directory, File } from 'expo-file-system';
import { copyAsync } from 'expo-file-system/legacy';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const PENDING_UPLOADS_KEY = '@shadow_time_pending_uploads';

/**
 * Get the local recordings directory
 */
function getRecordingsDir(): Directory {
  return new Directory(Paths.document, 'recordings');
}

/**
 * Pending upload record
 */
export interface PendingUpload {
  id: string;
  localUri: string;
  type: 'voice' | 'photo';
  metadata: {
    mood: string;
    scene?: string;
    tags?: string[];
    duration?: number;
    content?: string;
  };
  createdAt: string;
}

/**
 * Initialize local storage directory
 */
export async function initializeLocalStorage(): Promise<void> {
  const recordingsDir = getRecordingsDir();
  if (!recordingsDir.exists) {
    await recordingsDir.create();
  }
}

/**
 * Save a voice recording to local storage
 * @param audioUri - URI of the audio file (from expo-av or file picker)
 * @param metadata - Record metadata
 * @returns Local file URI and pending upload ID
 */
export async function saveVoiceRecordingLocally(
  audioUri: string | any,
  metadata: {
    mood: string;
    scene?: string;
    tags?: string[];
    duration?: number;
  }
): Promise<{ localUri: string; uploadId: string }> {
  await initializeLocalStorage();

  // Extract URI string if an object was passed
  let uriString: string;
  if (typeof audioUri === 'string') {
    uriString = audioUri;
  } else if (audioUri && typeof audioUri === 'object') {
    // Handle expo-av Recording object or similar
    uriString = audioUri.uri || audioUri.getURI?.() || audioUri.toString();
  } else {
    throw new Error('Invalid audio URI provided');
  }

  console.log('[LocalStorage] Saving voice recording from URI:', uriString);

  // Generate unique ID for this recording
  const uploadId = `voice_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  const fileName = `${uploadId}.m4a`;
  
  const recordingsDir = getRecordingsDir();
  const localFile = new File(recordingsDir, fileName);
  
  // Copy audio file to local storage using legacy API
  // This handles both file:// URIs and content:// URIs from expo-av
  await copyAsync({
    from: uriString,
    to: localFile.uri,
  });

  console.log('[LocalStorage] Voice recording saved to:', localFile.uri);

  // Add to pending uploads queue
  const pendingUpload: PendingUpload = {
    id: uploadId,
    localUri: localFile.uri,
    type: 'voice',
    metadata,
    createdAt: new Date().toISOString(),
  };

  await addToPendingUploads(pendingUpload);

  return { localUri: localFile.uri, uploadId };
}

/**
 * Save photo files to local storage
 * @param photoUris - URIs of the photo files (from expo-image-picker)
 * @param metadata - Record metadata
 * @returns Local file URIs and pending upload ID
 */
export async function savePhotosLocally(
  photoUris: (string | any)[],
  metadata: {
    mood: string;
    scene?: string;
    tags?: string[];
    content?: string;
  }
): Promise<{ localUris: string[]; uploadId: string }> {
  await initializeLocalStorage();

  // Generate unique ID for this record
  const uploadId = `photo_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  const localUris: string[] = [];
  const recordingsDir = getRecordingsDir();

  // Copy each photo to local storage using legacy API
  for (let i = 0; i < photoUris.length; i++) {
    // Extract URI string if an object was passed
    let uriString: string;
    const photoUri = photoUris[i];
    
    if (typeof photoUri === 'string') {
      uriString = photoUri;
    } else if (photoUri && typeof photoUri === 'object') {
      // Handle expo-image-picker asset object or similar
      uriString = photoUri.uri || photoUri.toString();
    } else {
      console.warn('[LocalStorage] Skipping invalid photo URI at index', i);
      continue;
    }

    const fileName = `${uploadId}_${i}.jpg`;
    const localFile = new File(recordingsDir, fileName);
    
    // Copy using legacy API to handle content:// URIs
    await copyAsync({
      from: uriString,
      to: localFile.uri,
    });

    localUris.push(localFile.uri);
  }

  console.log('[LocalStorage] Saved', localUris.length, 'photos');

  // Add to pending uploads queue
  const pendingUpload: PendingUpload = {
    id: uploadId,
    localUri: localUris[0], // Store first photo URI as reference
    type: 'photo',
    metadata,
    createdAt: new Date().toISOString(),
  };

  await addToPendingUploads(pendingUpload);

  return { localUris, uploadId };
}

/**
 * Get all pending uploads
 */
export async function getPendingUploads(): Promise<PendingUpload[]> {
  try {
    const json = await AsyncStorage.getItem(PENDING_UPLOADS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Failed to get pending uploads:', error);
    return [];
  }
}

/**
 * Add a pending upload to the queue
 */
async function addToPendingUploads(upload: PendingUpload): Promise<void> {
  const pending = await getPendingUploads();
  pending.push(upload);
  await AsyncStorage.setItem(PENDING_UPLOADS_KEY, JSON.stringify(pending));
}

/**
 * Remove a pending upload from the queue
 */
export async function removePendingUpload(uploadId: string): Promise<void> {
  const pending = await getPendingUploads();
  const filtered = pending.filter(u => u.id !== uploadId);
  await AsyncStorage.setItem(PENDING_UPLOADS_KEY, JSON.stringify(filtered));
}

/**
 * Delete local file after successful upload
 */
export async function deleteLocalFile(localUri: string): Promise<void> {
  try {
    const file = new File(localUri);
    if (file.exists) {
      await file.delete();
    }
  } catch (error) {
    console.error('Failed to delete local file:', error);
  }
}

/**
 * Delete all local files for a pending upload
 * (useful for photo records with multiple files)
 */
export async function deleteLocalFilesForUpload(uploadId: string): Promise<void> {
  try {
    const recordingsDir = getRecordingsDir();
    const items = recordingsDir.list();
    
    for (const item of items) {
      if (item instanceof File && item.name.startsWith(uploadId)) {
        await item.delete();
      }
    }
  } catch (error) {
    console.error('Failed to delete local files:', error);
  }
}

/**
 * Get local file URIs for a pending upload
 */
export async function getLocalFilesForUpload(uploadId: string): Promise<string[]> {
  try {
    const recordingsDir = getRecordingsDir();
    const items = recordingsDir.list();
    
    const uploadFiles: string[] = [];
    for (const item of items) {
      if (item instanceof File && item.name.startsWith(uploadId)) {
        uploadFiles.push(item.uri);
      }
    }
    
    return uploadFiles;
  } catch (error) {
    console.error('Failed to get local files:', error);
    return [];
  }
}

/**
 * Clear all pending uploads and local files
 * (useful for testing or manual cleanup)
 */
export async function clearAllPendingUploads(): Promise<void> {
  await AsyncStorage.removeItem(PENDING_UPLOADS_KEY);
  
  try {
    const recordingsDir = getRecordingsDir();
    if (recordingsDir.exists) {
      await recordingsDir.delete();
    }
  } catch (error) {
    console.error('Failed to clear local recordings:', error);
  }
}
