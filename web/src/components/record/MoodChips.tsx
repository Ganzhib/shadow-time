"use client";

import type { EmotionPreset } from "../../data/mockData";
import { cn } from "../../utils/cn";

type MoodChipsProps = {
  data: EmotionPreset[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function MoodChips({ data, activeId, onSelect }: MoodChipsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {data.map((preset) => {
        const active = preset.id === activeId;
        return (
          <button
            key={preset.id}
            onClick={() => onSelect(preset.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light/80",
              active ? "border-transparent text-slate-900" : "border-white/15 text-white/80"
            )}
            style={{
              backgroundColor: active ? preset.tone : "transparent",
            }}
          >
            <span className="mr-1">{preset.icon}</span>
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}


