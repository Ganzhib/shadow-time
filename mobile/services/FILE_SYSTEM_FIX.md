# File System API Fix

## Issues Encountered

### Issue 1: URI Not Absolute

When trying to save voice recordings locally, the application threw an error:

```
ERROR: Call to function 'FileSystemFile.copy' has been rejected.
→ Caused by: java.lang.IllegalArgumentException: URI is not absolute
```

### Issue 2: Type Casting Error

After fixing Issue 1, another error occurred:

```
ERROR: Call to function 'ExponentFileSystem.copyAsync' has been rejected.
→ Caused by: The 1st argument cannot be cast to type expo.modules.filesystem.legacy.RelocatingOptions
→ Caused by: Cannot cast 'Map' for field 'from' ('kotlin.String').
→ Caused by: Value for from cannot be cast from ReadableNativeMap to String
```

## Root Causes

### Issue 1: New API URI Requirements

The new expo-file-system API (v19+) requires absolute URIs when creating `File` objects. When we tried to create a `File` from a relative URI or content URI (like those returned from expo-av recordings), it failed because:

1. The `File` constructor expects absolute `file://` URIs
2. Content URIs (like `content://...`) from Android media providers are not supported by the new API's `copy()` method
3. The new API is stricter about URI formats

### Issue 2: Object vs String Parameter

The calling code was passing an expo-av Recording object instead of just the URI string. The `copyAsync` function expects a string URI, but received a JavaScript object (ReadableNativeMap on the native side).

## Solutions

### Solution 1: Use Legacy API

We switched to using the **legacy expo-file-system API** for file copying operations:

```typescript
// Import the legacy copyAsync function
import { copyAsync } from 'expo-file-system/legacy';

// Use it instead of the new File.copy() method
await copyAsync({
  from: audioUri,  // Can be file://, content://, or other URI schemes
  to: localFile.uri,  // Absolute file:// URI
});
```

### Solution 2: Extract URI String from Objects

We added type checking and URI extraction to handle both string URIs and Recording objects:

```typescript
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

// Now use the extracted string
await copyAsync({
  from: uriString,
  to: localFile.uri,
});
```

## Why This Works

The legacy `copyAsync` function:
- Handles various URI schemes (file://, content://, etc.)
- Works with both absolute and relative paths
- Is more forgiving with URI formats
- Properly handles Android content providers
- Still supported in expo-file-system v19+ via the `/legacy` export

## Changes Made

### `mobile/services/localRecordStorage.ts`

1. **Import Change:**
   ```typescript
   // Before
   import * as FileSystem from 'expo-file-system';
   
   // After
   import { copyAsync } from 'expo-file-system/legacy';
   ```

2. **Copy Operation in `saveVoiceRecordingLocally()`:**
   ```typescript
   // Before
   const sourceFile = new File(audioUri);
   await sourceFile.copy(localFile);
   
   // After - Extract URI string first
   let uriString: string;
   if (typeof audioUri === 'string') {
     uriString = audioUri;
   } else if (audioUri && typeof audioUri === 'object') {
     uriString = audioUri.uri || audioUri.getURI?.() || audioUri.toString();
   } else {
     throw new Error('Invalid audio URI provided');
   }
   
   await copyAsync({
     from: uriString,
     to: localFile.uri,
   });
   ```

3. **Copy Operation in `savePhotosLocally()`:**
   ```typescript
   // Before
   const sourceFile = new File(photoUris[i]);
   await sourceFile.copy(localFile);
   
   // After - Extract URI string first
   let uriString: string;
   const photoUri = photoUris[i];
   
   if (typeof photoUri === 'string') {
     uriString = photoUri;
   } else if (photoUri && typeof photoUri === 'object') {
     uriString = photoUri.uri || photoUri.toString();
   } else {
     continue; // Skip invalid URIs
   }
   
   await copyAsync({
     from: uriString,
     to: localFile.uri,
   });
   ```

4. **Fixed deprecated `substr()` calls:**
   ```typescript
   // Before
   Math.random().toString(36).substr(2, 9)
   
   // After
   Math.random().toString(36).substring(2, 11)
   ```

## Testing

After this fix, the voice recording save operation should work correctly with:
- URIs from expo-av recordings
- URIs from expo-image-picker
- Content URIs from Android
- File URIs from iOS

## Future Considerations

The legacy API is marked as deprecated but still fully functional. In the future, if expo-file-system removes the legacy API, we may need to:

1. Convert content URIs to file URIs before copying
2. Use a different file handling library
3. Implement platform-specific native modules

For now, the legacy API is the recommended approach for handling various URI schemes.

## Related Files

- `mobile/services/localRecordStorage.ts` - Fixed file copying
- `mobile/services/recordSyncService.ts` - Uses the fixed storage functions
- `mobile/services/api/record.ts` - Calls the storage functions

## References

- [Expo File System Documentation](https://docs.expo.dev/versions/latest/sdk/filesystem/)
- [Expo File System Legacy API](https://docs.expo.dev/versions/latest/sdk/filesystem/#legacy-api)
