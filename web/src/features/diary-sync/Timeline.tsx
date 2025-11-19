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

import { useEffect, useState } from "react";
import { fetchDiaries } from "../../services/diaryApi";

type TimelineItem = {
  id: string;
  date: string;
  title: string;
  mood?: string;
};

export function Timeline() {
  const [items, setItems] = useState<TimelineItem[]>([]);

  useEffect(() => {
    fetchDiaries().then(setItems);
  }, []);

  return (
    <ol className="border-l border-white/10 space-y-8">
      {items.map((item) => (
        <li key={item.id} className="ml-6">
          <div className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full border-2 border-brand-light bg-slate-950" />
          <time className="text-sm text-brand-light">{item.date}</time>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <p className="text-slate-300">情绪：{item.mood ?? '未知'}</p>
        </li>
      ))}
    </ol>
  );
}

