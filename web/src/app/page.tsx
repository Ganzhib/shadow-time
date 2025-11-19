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

import Link from "next/link";

import { EmotionPulseCard } from "../components/record/EmotionPulseCard";
import { PhotoStoryCard } from "../components/record/PhotoStoryCard";
import { SceneComposerCard } from "../components/record/SceneComposerCard";
import { ThemeCarousel } from "../components/themes/ThemeCarousel";
import {
  emotionPresets,
  memoryInsights,
  photoStories,
  scenePresets,
  themePresets,
  todayTimeline,
} from "../data/mockData";

export default function HomePage() {
  return (
    <main className="min-h-screen space-y-10 bg-slate-950 px-8 py-16 text-white">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-light">Shadow Time</p>
        <h1 className="text-4xl font-semibold">跨端氛围日记 · Web 控制台</h1>
        <p className="max-w-3xl text-slate-300">
          参考移动端的三种随手记方式、主题系统与图谱洞察，在桌面端获得同样沉浸的体验。
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {memoryInsights.map((insight) => (
          <article
            key={insight.label}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">{insight.label}</p>
            <p className="text-2xl font-semibold">{insight.value}</p>
            <p className="text-sm text-white/70">{insight.description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-5">
        <header>
          <h2 className="text-2xl font-semibold">随手记 · 三种方式</h2>
          <p className="text-white/70">文字 / 图文 / 情绪速记，接口暂未接入，当前为静态演示。</p>
        </header>
        <div className="grid gap-5 lg:grid-cols-3">
          <SceneComposerCard presets={scenePresets} />
          <PhotoStoryCard stories={photoStories} />
          <EmotionPulseCard presets={emotionPresets} />
        </div>
      </section>

      <section className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold">主题推荐</h2>
          <p className="text-white/70">根据时间 / 天气 / 情绪自动匹配场景皮肤</p>
        </header>
        <ThemeCarousel themes={themePresets} />
      </section>

      <section className="space-y-4">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">模块入口</h2>
            <p className="text-white/70">与移动端保持一致的三大核心</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/diary"
              className="rounded-full bg-brand-light px-5 py-2 text-sm font-semibold text-slate-900"
            >
              去编辑
            </Link>
            <Link
              href="/memory-map"
              className="rounded-full border border-white/20 px-5 py-2 text-sm text-white/80"
            >
              查看图谱
            </Link>
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { href: "/diary", title: "日记编辑", desc: "富文本 + 场景皮肤 + 合集管理" },
            { href: "/timeline", title: "时光轴", desc: "垂直时间线与情绪分布一览" },
            { href: "/memory-map", title: "记忆图谱", desc: "情绪趋势 / 关键词云 / 关联图" },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-light hover:bg-white/10"
            >
              <h3 className="text-xl font-medium">{card.title}</h3>
              <p className="text-slate-300">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold">今日节奏</h2>
          <p className="text-white/70">纵览时间线与情绪评分</p>
        </header>
        <div className="rounded-3xl border border-white/10 p-6">
          {todayTimeline.map((item) => (
            <article
              key={item.id}
              className="flex flex-wrap items-center gap-6 border-b border-white/10 py-4 last:border-none"
            >
              <div className="text-sm uppercase tracking-[0.3em] text-white/60">{item.time}</div>
              <div className="flex-1">
                <p className="text-lg font-semibold">{item.title}</p>
                <p className="text-sm text-white/70">
                  情绪 {item.mood} · 指数 {item.sentiment}
                </p>
              </div>
              {item.location ? (
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">
                  {item.location}
                </span>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

