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
 * @fileoverview Aliyun OSS client configuration
 * @author 甘智斌
 * @created 2025
 */

import OSS from 'ali-oss';
import { env } from './env.js';

/**
 * Create and configure OSS client
 * Returns null if OSS credentials are not configured
 */
export function createOSSClient(): OSS | null {
  // Check if all required OSS credentials are present
  if (!env.OSS_REGION || !env.OSS_ACCESS_KEY_ID || !env.OSS_ACCESS_KEY_SECRET || !env.OSS_BUCKET) {
    console.warn('OSS credentials not fully configured. File upload features will be disabled.');
    return null;
  }

  try {
    const client = new OSS({
      region: env.OSS_REGION,
      accessKeyId: env.OSS_ACCESS_KEY_ID,
      accessKeySecret: env.OSS_ACCESS_KEY_SECRET,
      bucket: env.OSS_BUCKET,
    });

    console.log('OSS client initialized successfully');
    return client;
  } catch (error) {
    console.error('Failed to initialize OSS client:', error);
    return null;
  }
}

/**
 * Singleton OSS client instance
 */
export const ossClient = createOSSClient();
