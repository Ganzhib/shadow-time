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
 * @fileoverview Record data models and TypeScript interfaces
 * @author 甘智斌
 * @created 2025
 */

/**
 * Record type enumeration
 */
export type RecordType = 'text' | 'voice' | 'photo';

/**
 * Record entity representing a record entry in the database
 */
export interface RecordEntry {
  id: string;
  user_id: string;
  type: RecordType;
  content?: string;
  mood: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  metadata?: Record<string, any>;
  is_draft: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Base input data for creating a record
 */
export interface BaseRecordInput {
  mood: string;
  scene?: string;
  tags?: string[];
  is_draft?: boolean;
}

/**
 * Input data for creating a text record
 */
export interface TextRecordInput extends BaseRecordInput {
  content: string;
}

/**
 * Input data for creating a voice record
 */
export interface VoiceRecordInput extends BaseRecordInput {
  duration?: number;
}

/**
 * Input data for creating a photo record
 */
export interface PhotoRecordInput extends BaseRecordInput {
  content?: string;
}

/**
 * Draft input data for saving a draft
 */
export interface DraftInput {
  type: RecordType;
  content?: string;
  mood: string;
  scene?: string;
  tags?: string[];
  attachments?: string[];
  metadata?: Record<string, any>;
}
