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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

"use client";

const keywords = [
  { text: "代码", weight: 24 },
  { text: "朋友", weight: 18 },
  { text: "旅行", weight: 20 },
  { text: "咖啡", weight: 16 },
  { text: "雨夜", weight: 14 },
];

export function KeywordCloud() {
  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold">关键词云</h3>
      <div className="flex flex-wrap gap-3">
        {keywords.map((keyword) => (
          <span
            key={keyword.text}
            className="rounded-full border border-white/10 px-4 py-2 text-white/90"
            style={{ fontSize: `${keyword.weight}px` }}
          >
            {keyword.text}
          </span>
        ))}
      </div>
    </div>
  );
}

