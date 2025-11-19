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

import type { EmotionPreset } from "../../data/mockData";
import { MoodChips } from "./MoodChips";

type EmotionPulseCardProps = {
  presets: EmotionPreset[];
};

export function EmotionPulseCard({ presets }: EmotionPulseCardProps) {
  const [activeId, setActiveId] = useState(presets[0]?.id ?? "");
  const activePreset = useMemo(
    () => presets.find((preset) => preset.id === activeId) ?? presets[0],
    [activeId, presets]
  );

  if (!activePreset) return null;

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-light">情绪速记</p>
        <p className="text-lg font-semibold">挑图标 + 关键词即可</p>
      </div>

      <div className="mt-4">
        <MoodChips data={presets} activeId={activeId} onSelect={setActiveId} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {activePreset.keywords.map((keyword) => (
          <span key={keyword} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
            {keyword}
          </span>
        ))}
      </div>

      <p className="mt-4 rounded-2xl bg-brand-light/10 p-4 text-sm text-brand-light/90">
        2025.11.18 下午，带着「{activePreset.label}」的情绪，因为「{activePreset.keywords.join(" · ")}」，空气都变得轻快。
      </p>
    </div>
  );
}


