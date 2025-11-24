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
 * @fileoverview Date utility functions
 * @author 甘智斌
 * @created 2025
 */

/**
 * Extract date part from ISO timestamp (YYYY-MM-DD)
 * @param isoString - ISO 8601 timestamp string
 * @returns Date string in YYYY-MM-DD format
 */
export function extractDate(isoString: string): string {
  return isoString.split('T')[0];
}

/**
 * Calculate the difference in days between two dates
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Number of days between the dates
 */
export function daysDifference(date1: Date, date2: Date): number {
  return Math.floor((date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Get start and end dates for a given month
 * @param year - Year
 * @param month - Month (1-12)
 * @returns Object with startDate and endDate as ISO strings
 */
export function getMonthRange(year: number, month: number): { startDate: string; endDate: string } {
  const startDate = new Date(year, month - 1, 1).toISOString();
  const endDate = new Date(year, month, 0, 23, 59, 59, 999).toISOString();
  return { startDate, endDate };
}
