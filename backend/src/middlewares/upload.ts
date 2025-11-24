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
 * @fileoverview File upload middleware using multer
 * @author 甘智斌
 * @created 2025
 */

import multer from 'multer';
import { ValidationError } from '../utils/errors.js';

/**
 * File size limit: 10MB
 */
const FILE_SIZE_LIMIT = 10 * 1024 * 1024; // 10MB in bytes

/**
 * Allowed MIME types for audio files
 */
const AUDIO_MIME_TYPES = [
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/ogg',
  'audio/webm',
  'audio/aac',
  'audio/m4a',
  'audio/x-m4a',
];

/**
 * Allowed MIME types for image files
 */
const IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/heic',
  'image/heif',
];

/**
 * File filter for audio files
 */
const audioFileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (AUDIO_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError(`Invalid audio file type: ${file.mimetype}. Allowed types: ${AUDIO_MIME_TYPES.join(', ')}`));
  }
};

/**
 * File filter for image files
 */
const imageFileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (IMAGE_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError(`Invalid image file type: ${file.mimetype}. Allowed types: ${IMAGE_MIME_TYPES.join(', ')}`));
  }
};

/**
 * File filter for both audio and image files
 */
const audioOrImageFileFilter = (
  req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (AUDIO_MIME_TYPES.includes(file.mimetype) || IMAGE_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError(`Invalid file type: ${file.mimetype}. Allowed types: audio or image files`));
  }
};

/**
 * Multer configuration for audio file uploads
 * - Memory storage (files stored in memory as Buffer)
 * - 10MB file size limit
 * - Audio file type filtering
 */
export const uploadAudio = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: FILE_SIZE_LIMIT,
  },
  fileFilter: audioFileFilter,
});

/**
 * Multer configuration for image file uploads
 * - Memory storage (files stored in memory as Buffer)
 * - 10MB file size limit
 * - Image file type filtering
 */
export const uploadImage = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: FILE_SIZE_LIMIT,
  },
  fileFilter: imageFileFilter,
});

/**
 * Multer configuration for general file uploads (audio or image)
 * - Memory storage (files stored in memory as Buffer)
 * - 10MB file size limit
 * - Audio or image file type filtering
 */
export const uploadFile = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: FILE_SIZE_LIMIT,
  },
  fileFilter: audioOrImageFileFilter,
});
