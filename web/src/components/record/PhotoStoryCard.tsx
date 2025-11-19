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

import { useMemo, useState } from "react";

import type { PhotoStory } from "../../data/mockData";
import { cn } from "../../utils/cn";

type PhotoStoryCardProps = {
  stories: PhotoStory[];
};

export function PhotoStoryCard({ stories }: PhotoStoryCardProps) {
  const [activeId, setActiveId] = useState(stories[0]?.id ?? "");

  const story = useMemo(
    () => stories.find((item) => item.id === activeId) ?? stories[0],
    [activeId, stories]
  );

  if (!story) return null;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-light">图文组合</p>
          <p className="text-lg font-semibold">自动带入地点 / 时间与滤镜</p>
        </div>
        <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/70">{story.filter}</span>
      </div>

      <div
        className="mt-5 rounded-2xl p-6 text-slate-950 shadow-lg transition"
        style={{
          background: `linear-gradient(135deg, ${story.accent} 0%, #05060f 100%)`,
        }}
      >
        <div className="mb-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs text-white">
          {story.takenAt}
        </div>
        <h3 className="text-2xl font-semibold text-white">{story.title}</h3>
        <p className="text-sm text-white/80">{story.location}</p>
        <p className="mt-4 text-base text-white/90">{story.caption}</p>
      </div>

      <div className="mt-5 flex gap-2">
        {stories.map((item) => {
          const active = item.id === story.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "h-2.5 w-2.5 rounded-full border border-white/30",
                active ? "scale-125 border-transparent" : "opacity-50"
              )}
              style={{ backgroundColor: active ? item.accent : "transparent" }}
              aria-label={`展示 ${item.title}`}
            />
          );
        })}
      </div>
    </div>
  );
}


