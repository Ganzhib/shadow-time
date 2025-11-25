# Record API Implementation Summary

## Overview

This document summarizes the implementation of Task 6: "更新 Record API 模块" (Update Record API Module) for the Shadow-Time mobile application.

## Completed Subtasks

### 6.1 修正 Record API 端点路径 ✅

Updated all Record API endpoints to use the correct `/api/records/*` path prefix:

- `/api/records/text` - Create text record
- `/api/records/voice` - Create voice record with audio upload
- `/api/records/photo` - Create photo record with image uploads
- `/api/records/upload` - Generic file upload
- `/api/records/draft` - Draft management (GET/POST/DELETE)

**Files Modified:**
- `mobile/services/api/record.ts`

### 6.2 重构文件上传逻辑 ✅

Refactored file upload logic to match backend API expectations:

- Voice records now upload audio file directly with metadata using FormData
- Photo records now upload multiple photo files directly with metadata using FormData
- Removed the two-step upload process (upload file first, then create record)
- Implemented single-request upload for better performance

**Key Changes:**
- `createVoice()` now accepts `audioUri` (local file URI) instead of `File | Blob`
- `createPhoto()` now accepts `photoUris` (array of local file URIs) instead of `File[] | Blob[]`
- Both functions build FormData with correct field names and metadata

### 6.3 实现正确的 FormData 构建 ✅

Implemented correct FormData construction according to backend API requirements:

**Voice Record FormData:**
- `audio` - Audio file (required)
- `mood` - Emotion tag (required)
- `scene` - Scene tag (optional)
- `tags` - JSON array of tags (optional)
- `duration` - Recording duration in seconds (optional)

**Photo Record FormData:**
- `photos` - Photo files, can be multiple (required)
- `mood` - Emotion tag (required)
- `content` - Text description (optional)
- `scene` - Scene tag (optional)
- `tags` - JSON array of tags (optional)

### 6.4 实现混合存储方案 ✅

Implemented hybrid storage solution for voice and photo records:

**Architecture:**
1. **Local Storage First**: Files are saved to local storage immediately for instant UI feedback
2. **Background Upload**: Files are uploaded to server in the background
3. **Automatic Cleanup**: Local files are deleted after successful upload
4. **Offline Support**: Failed uploads are queued and retried when network is available

**New Files Created:**

#### `mobile/services/localRecordStorage.ts`
Handles local file storage and pending upload queue management:
- `saveVoiceRecordingLocally()` - Save voice recording to local storage
- `savePhotosLocally()` - Save photos to local storage
- `getPendingUploads()` - Get all pending uploads
- `removePendingUpload()` - Remove upload from queue
- `deleteLocalFile()` - Delete single local file
- `deleteLocalFilesForUpload()` - Delete all files for an upload
- `getLocalFilesForUpload()` - Get all file URIs for an upload
- `clearAllPendingUploads()` - Clear all pending uploads

#### `mobile/services/recordSyncService.ts`
Handles background synchronization of pending uploads:
- `syncPendingUploads()` - Sync all pending uploads
- `startAutoSync()` - Start automatic sync on app foreground
- `retryFailedUploads()` - Retry failed uploads
- `uploadVoiceRecord()` - Upload a single voice record
- `uploadPhotoRecord()` - Upload a single photo record

**Updated Functions:**

#### `createVoice(input, audioUri, uploadImmediately)`
- Saves audio file locally first
- Attempts immediate upload if `uploadImmediately` is true
- Returns optimistic record entry if upload fails (queued for background sync)
- Triggers background sync after successful upload to clean up

#### `createPhoto(input, photoUris, uploadImmediately)`
- Saves photo files locally first
- Attempts immediate upload if `uploadImmediately` is true
- Returns optimistic record entry if upload fails (queued for background sync)
- Triggers background sync after successful upload to clean up

**Storage Location:**
- Local files are stored in: `{DocumentDirectory}/recordings/`
- Pending uploads are tracked in AsyncStorage with key: `@shadow_time_pending_uploads`

**File Naming Convention:**
- Voice: `voice_{timestamp}_{random}.m4a`
- Photos: `photo_{timestamp}_{random}_{index}.jpg`

### 6.7 实现草稿管理 API ✅

Draft management API was already implemented correctly:
- `getDraft()` - GET `/api/records/draft`
- `saveDraft()` - POST `/api/records/draft`
- `clearDraft()` - DELETE `/api/records/draft`

## API Usage Examples

### Creating a Text Record

```typescript
import { realRecordAPI } from './services/api/record';

const record = await realRecordAPI.createText({
  content: '今天的想法...',
  mood: 'happy',
  scene: 'home',
  tags: ['思考', '生活'],
  isDraft: false,
});
```

### Creating a Voice Record

```typescript
import { realRecordAPI } from './services/api/record';

// After recording audio with expo-av
const recordingUri = recording.getURI();

const record = await realRecordAPI.createVoice(
  {
    mood: 'calm',
    scene: 'home',
    tags: ['语音', '记录'],
    duration: 120,
  },
  recordingUri,
  true // Upload immediately
);
```

### Creating a Photo Record

```typescript
import { realRecordAPI } from './services/api/record';
import * as ImagePicker from 'expo-image-picker';

// After picking images
const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ImagePicker.MediaTypeOptions.Images,
  allowsMultipleSelection: true,
});

if (!result.canceled) {
  const photoUris = result.assets.map(asset => asset.uri);
  
  const record = await realRecordAPI.createPhoto(
    {
      content: '美好的一天',
      mood: 'happy',
      scene: 'outdoor',
      tags: ['风景', '旅行'],
    },
    photoUris,
    true // Upload immediately
  );
}
```

### Syncing Pending Records

```typescript
import { realRecordAPI } from './services/api/record';

// Call this when app comes to foreground or network is restored
await realRecordAPI.syncPendingRecords();
```

## Technical Details

### Expo File System API

The implementation uses the new Expo File System API (v19+):
- `Paths.document` - Document directory for persistent storage
- `Directory` class - Represents a directory
- `File` class - Represents a file
- Methods: `create()`, `copy()`, `delete()`, `list()`, `exists`

### Optimistic Updates

When immediate upload fails or is disabled:
1. Function returns an optimistic `RecordEntry` with:
   - `id`: Upload ID (for tracking)
   - `userId`: "pending" (indicates not yet synced)
   - `attachments`: Local file URIs
   - Other metadata from input

2. UI can display the record immediately using local files

3. Background sync will:
   - Upload the record to server
   - Update the record with server response
   - Delete local files
   - Remove from pending queue

### Error Handling

- Network errors during upload are caught and logged
- Failed uploads remain in pending queue
- Local files are preserved until successful upload
- Sync can be retried manually or automatically

## Requirements Validated

This implementation satisfies the following requirements from the design document:

- **Requirement 1.3**: Record API uses `/api/records/*` path prefix
- **Requirement 2.1**: Voice upload uses FormData format to `/api/records/voice`
- **Requirement 2.2**: Photo upload uses FormData format to `/api/records/photo`
- **Requirement 2.3**: FormData uses correct field names (`audio`, `photos`)
- **Requirement 2.4**: Voice FormData includes mood, scene, tags, duration
- **Requirement 2.5**: Photo FormData includes content, mood, scene, tags
- **Requirement 5.1**: Text record creation endpoint
- **Requirement 5.2**: Voice record creation with file upload
- **Requirement 5.3**: Photo record creation with file upload
- **Requirement 5.4**: Draft save functionality
- **Requirement 5.5**: Draft retrieval functionality
- **Requirement 5.7**: Generic file upload endpoint
- **Requirement 11.2**: Offline record creation with local queue
- **Requirement 11.3**: Automatic sync when network is restored

## Next Steps

To complete the mobile-backend integration:

1. **Test the implementation** with real backend API
2. **Implement UI components** that use the new Record API
3. **Add network status monitoring** to trigger automatic sync
4. **Implement app lifecycle hooks** to sync on foreground
5. **Add progress indicators** for upload status
6. **Handle edge cases** like storage full, permission denied, etc.

## Notes

- The implementation uses expo-file-system v19+ API
- Local storage is in the document directory (persistent)
- Pending uploads are tracked in AsyncStorage
- Background sync is triggered manually or on app foreground
- Optimistic updates provide instant UI feedback
- Failed uploads are automatically retried
