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

import { useState } from "react";

import { EmotionTrend } from "../../features/ai-analytics/EmotionTrend";
import { KeywordCloud } from "../../features/ai-analytics/KeywordCloud";
import { AssociationGraph } from "../../features/ai-analytics/AssociationGraph";
import { memoryInsights } from "../../data/mockData";

const tabs = [
  { id: "trend", label: "情绪趋势", component: EmotionTrend },
  { id: "keywords", label: "关键词云", component: KeywordCloud },
  { id: "graph", label: "关联图谱", component: AssociationGraph },
];

export default function MemoryMapPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("trend");
  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component ?? EmotionTrend;

  return (
    <main className="min-h-screen space-y-10 bg-slate-950 px-8 py-12 text-white">
      <section className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-light">Memory Map</p>
        <h1 className="text-3xl font-semibold">情绪趋势 / 关键词 / 关联图</h1>
        <p className="text-white/70">移动端的三段式体验在 Web 端也可以一站式浏览。</p>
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

      <section className="space-y-4">
        <div className="flex gap-3">
          {tabs.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-sm ${
                  active ? "bg-brand-light text-slate-900" : "bg-white/10 text-white/80"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="rounded-3xl border border-white/10 p-4">
          <ActiveComponent />
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 p-6 text-sm text-white/80">
        <h2 className="text-xl font-semibold text-white">可视化说明</h2>
        <p className="mt-2">
          完整方案会调用后端 AI 接口实时更新图表。当前以静态数据呈现文案逻辑，后续接入 Supabase + WebSocket
          后可实现 README 中提到的 1 秒内同步。
        </p>
      </section>
    </main>
  );
}

