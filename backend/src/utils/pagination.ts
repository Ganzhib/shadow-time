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
 * @fileoverview Pagination utility functions
 * @author 甘智斌
 * @created 2025
 */

/**
 * Build a paginated response
 * @param items - Array of items
 * @param total - Total count of items
 * @param page - Current page number
 * @param pageSize - Number of items per page
 * @returns Paginated response object
 */
export function buildPaginatedResponse<T>(
  items: T[],
  total: number,
  page?: number,
  pageSize?: number
): {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
} {
  return {
    items,
    total,
    page: page || 1,
    pageSize: pageSize || 20,
  };
}
