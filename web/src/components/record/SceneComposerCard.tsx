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

import type { ScenePreset } from "../../data/mockData";
import { cn } from "../../utils/cn";

type SceneComposerCardProps = {
  presets: ScenePreset[];
};

export function SceneComposerCard({ presets }: SceneComposerCardProps) {
  const fallbackPreset = presets[2] ?? presets[0];
  const [activeId, setActiveId] = useState(fallbackPreset.id);
  const [value, setValue] = useState(fallbackPreset.suggestion);

  const activePreset = useMemo(
    () => presets.find((preset) => preset.id === activeId) ?? fallbackPreset,
    [activeId, fallbackPreset, presets]
  );

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-light">快速文字</p>
          <p className="text-lg font-semibold">场景标签自动补全文案</p>
        </div>
        <button
          className="rounded-full border border-brand-light/70 px-4 py-1 text-sm text-brand-light transition hover:bg-brand-light/10"
          onClick={() => setValue(activePreset.suggestion)}
        >
          一键补全
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {presets.map((preset) => {
          const active = preset.id === activeId;
          return (
            <button
              key={preset.id}
              onClick={() => setActiveId(preset.id)}
              className={cn(
                "rounded-full border px-4 py-1 text-sm transition",
                active ? "border-brand-light/70 text-brand-light bg-brand-light/10" : "border-white/15 text-white/70"
              )}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-white/60">{activePreset.helperText}</p>

      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="2025.11.18 晚间，记录此刻的温度..."
        className="mt-4 h-48 w-full resize-none rounded-2xl border border-white/10 bg-white/10 p-4 text-base text-white outline-none ring-brand-light/60 placeholder:text-white/40 focus:ring-2"
      />
    </div>
  );
}


