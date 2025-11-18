"use client";

import { useState } from "react";

import type { ThemePreset } from "../../data/mockData";

type ThemeCarouselProps = {
  themes: ThemePreset[];
};

export function ThemeCarousel({ themes }: ThemeCarouselProps) {
  const [activeId, setActiveId] = useState(themes[0]?.id ?? "");

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {themes.map((theme) => {
        const active = theme.id === activeId;
        return (
          <button
            key={theme.id}
            onClick={() => setActiveId(theme.id)}
            className="w-60 flex-shrink-0 rounded-3xl border border-white/10 p-5 text-left transition hover:border-brand-light/80"
            style={{
              background: `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})`,
              opacity: active ? 1 : 0.8,
            }}
          >
            <div className="mb-3 flex gap-2 text-xs text-white/80">
              <span className="rounded-full bg-white/20 px-2 py-0.5">
                {theme.time} · {theme.weather}
              </span>
              <span className="rounded-full bg-white/20 px-2 py-0.5">{theme.mood}</span>
            </div>
            <h4 className="text-xl font-semibold text-white">{theme.name}</h4>
            <p className="text-sm text-white/80">{theme.texture}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/70">
              点击应用到 Web & 移动端
            </p>
          </button>
        );
      })}
    </div>
  );
}


