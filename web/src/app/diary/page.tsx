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

import { EmotionPulseCard } from "../../components/record/EmotionPulseCard";
import { MoodChips } from "../../components/record/MoodChips";
import { PhotoStoryCard } from "../../components/record/PhotoStoryCard";
import { SceneComposerCard } from "../../components/record/SceneComposerCard";
import {
  diaryCollections,
  emotionPresets,
  photoStories,
  scenePresets,
} from "../../data/mockData";

const quickActions = [
  { id: "voice", title: "语音转文字", hint: "离线可用" },
  { id: "photo", title: "拍照 + 滤镜", hint: "自动带地理位" },
  { id: "canvas", title: "涂鸦标注", hint: "跟随主题配色" },
];

export default function DiaryPage() {
  const [activeEmotion, setActiveEmotion] = useState(emotionPresets[0]?.id ?? "");
  const [selectedCollection, setSelectedCollection] = useState(diaryCollections[0]?.id ?? "");
  const [note, setNote] = useState("今天在杭州的雨夜，调通了一个顽固的 bug。");

  const activePreset = useMemo(
    () => emotionPresets.find((preset) => preset.id === activeEmotion) ?? emotionPresets[0],
    [activeEmotion]
  );

  return (
    <main className="min-h-screen space-y-10 bg-slate-950 px-8 py-12 text-white">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-light">Diary Studio</p>
        <h1 className="text-3xl font-semibold">记录情绪 · 自由排版 · Web</h1>
        <p className="text-white/70">结合移动端的模板语气，在桌面端完成深度整理。</p>
      </header>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">富文本草稿</h2>
        <SceneComposerCard presets={scenePresets} />
        <div className="flex flex-wrap gap-4">
          {quickActions.map((action) => (
            <div
              key={action.id}
              className="min-w-[180px] flex-1 rounded-2xl border border-white/10 p-4 text-left"
            >
              <p className="text-lg font-semibold">{action.title}</p>
              <p className="text-sm text-white/70">{action.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">情绪速记</h2>
        <MoodChips data={emotionPresets} activeId={activeEmotion} onSelect={setActiveEmotion} />
        {activePreset ? (
          <p className="rounded-3xl border border-white/10 p-5 text-sm text-white/80">
            2025.11.18 下午，带着「{activePreset.label}」的情绪，因为「{activePreset.keywords.join(" · ")}」
            ，系统自动生成氛围文案。
          </p>
        ) : null}
        <EmotionPulseCard presets={emotionPresets} />
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold">合集整理</h2>
          <p className="text-sm text-white/60">拖拽组合 / 同步 Web 控制台</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {diaryCollections.map((collection) => {
            const active = collection.id === selectedCollection;
            return (
              <button
                key={collection.id}
                onClick={() => setSelectedCollection(collection.id)}
                className="w-64 flex-shrink-0 rounded-3xl border p-5 text-left transition"
                style={{
                  borderColor: active ? collection.accent : "rgba(255,255,255,0.15)",
                  backgroundColor: active ? `${collection.accent}20` : "transparent",
                }}
              >
                <p className="text-xl font-semibold">{collection.title}</p>
                <p className="text-sm text-white/70">{collection.snippet}</p>
                <p className="mt-4 text-sm text-white/80">{collection.count} 篇记录</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <PhotoStoryCard stories={photoStories} />
        <div className="space-y-4 rounded-3xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold">本地缓存</h3>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className="h-40 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:ring-2 focus:ring-brand-light/70"
            placeholder="写下要提醒同步的内容"
          />
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/70">
            <p>弱网场景下优先保存在本地，网络恢复后自动同步。</p>
            <button
              className="rounded-full border border-white/20 px-4 py-1 text-xs text-white/80"
              onClick={() => setNote("")}
            >
              清空
            </button>
          </div>
          <button className="w-full rounded-full bg-brand-light/90 py-3 text-sm font-semibold text-slate-900">
            立即同步
          </button>
        </div>
      </section>
    </main>
  );
}

