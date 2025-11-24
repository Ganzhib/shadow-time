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
 * @fileoverview OSS file storage service
 * @author 甘智斌
 * @created 2025
 */

import OSS from 'ali-oss';
import { ossClient } from '../config/oss.js';
import { ConfigurationError, FileUploadError, FileDeleteError } from '../utils/errors.js';

/**
 * OSS Service for handling file uploads, deletions, and listings
 */
export class OSSService {
  private client: OSS | null;

  constructor(client: OSS | null = ossClient) {
    this.client = client;
  }

  /**
   * Upload a file to OSS
   * @param file - File buffer or Express.Multer.File object
   * @param userId - User ID for generating unique file path
   * @param folder - Optional folder prefix (e.g., 'voice-records', 'photo-records')
   * @returns Public URL or signed URL of the uploaded file
   */
  async uploadFile(
    file: Buffer | Express.Multer.File,
    userId: string,
    folder: string = 'uploads'
  ): Promise<string> {
    if (!this.client) {
      throw new ConfigurationError(
        'OSS not configured. Please set OSS_REGION, OSS_ACCESS_KEY_ID, OSS_ACCESS_KEY_SECRET, and OSS_BUCKET environment variables.'
      );
    }

    try {
      // Extract buffer and filename
      const buffer = Buffer.isBuffer(file) ? file : file.buffer;
      const originalName = Buffer.isBuffer(file) ? 'file' : file.originalname;

      // Generate unique file path: folder/userId/timestamp-filename
      const timestamp = Date.now();
      const fileName = `${userId}/${timestamp}-${originalName}`;
      const filePath = `${folder}/${fileName}`;

      // Upload file to OSS
      const result = await this.client.put(filePath, buffer);

      // Return the URL
      // If the bucket is public, return the public URL
      // Otherwise, generate a signed URL (valid for 1 hour)
      if (result.url) {
        return result.url;
      } else {
        // Generate signed URL with 1 hour expiration
        const signedUrl = this.client.signatureUrl(filePath, { expires: 3600 });
        return signedUrl;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new FileUploadError(`Failed to upload file to OSS: ${errorMessage}`);
    }
  }

  /**
   * Delete a file from OSS
   * @param filePath - Full path of the file in OSS (e.g., 'uploads/userId/timestamp-filename')
   */
  async deleteFile(filePath: string): Promise<void> {
    if (!this.client) {
      throw new ConfigurationError(
        'OSS not configured. Please set OSS_REGION, OSS_ACCESS_KEY_ID, OSS_ACCESS_KEY_SECRET, and OSS_BUCKET environment variables.'
      );
    }

    try {
      // Check if file exists before deletion
      try {
        await this.client.head(filePath);
      } catch (error: any) {
        // If file doesn't exist (404), handle gracefully
        if (error.status === 404 || error.code === 'NoSuchKey') {
          console.warn(`File not found in OSS: ${filePath}`);
          return;
        }
        throw error;
      }

      // Delete the file
      await this.client.delete(filePath);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new FileDeleteError(`Failed to delete file from OSS: ${errorMessage}`);
    }
  }

  /**
   * List files in OSS with a given prefix
   * @param prefix - Prefix to filter files (e.g., 'uploads/userId/')
   * @param maxKeys - Maximum number of files to return (default: 100)
   * @returns Array of file paths
   */
  async listFiles(prefix: string, maxKeys: number = 100): Promise<string[]> {
    if (!this.client) {
      throw new ConfigurationError(
        'OSS not configured. Please set OSS_REGION, OSS_ACCESS_KEY_ID, OSS_ACCESS_KEY_SECRET, and OSS_BUCKET environment variables.'
      );
    }

    try {
      const result = await this.client.list({
        prefix,
        'max-keys': maxKeys,
      }, {});

      // Extract file names from the result
      if (result.objects) {
        return result.objects.map((obj) => obj.name);
      }

      return [];
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to list files from OSS: ${errorMessage}`);
    }
  }
}
