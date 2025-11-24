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
 * @fileoverview Text utility functions
 * @author 甘智斌
 * @created 2025
 */

/**
 * Generate a title from content by taking the first N characters
 * @param content - The content string
 * @param maxLength - Maximum length of the title (default: 20)
 * @returns Generated title
 */
export function generateTitle(content: string, maxLength: number = 20): string {
  const trimmed = content.trim();
  if (trimmed.length === 0) {
    return 'Untitled';
  }
  return trimmed.substring(0, maxLength) + (trimmed.length > maxLength ? '...' : '');
}

/**
 * Extract words from text for keyword analysis
 * Removes punctuation and filters out single characters
 * @param text - The text to extract words from
 * @returns Array of words
 */
export function extractWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\u4e00-\u9fa5]/g, ' ') // Keep alphanumeric and Chinese characters
    .split(/\s+/)
    .filter(word => word.length > 1); // Filter out single characters
}
