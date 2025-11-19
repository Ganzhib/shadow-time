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

import { timelineMonths, todayTimeline } from "../../data/mockData";

export default function TimelinePage() {
  const [activeMonth, setActiveMonth] = useState(timelineMonths[2]?.id ?? "");
  const [activeEntry, setActiveEntry] = useState(todayTimeline[0]?.id ?? "");

  return (
    <main className="min-h-screen space-y-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-8 py-12 text-white">
      <section className="space-y-3">
        <p className="text-sm uppercase tracking-[0.25em] text-brand-light">Timeline</p>
        <h1 className="text-3xl font-semibold">垂直视图 · 情绪曲线</h1>
        <p className="text-white/70">对齐移动端的分层视图，示意「按月份切换 + 情绪分布」。</p>
      </section>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {timelineMonths.map((month) => {
          const active = month.id === activeMonth;
          return (
            <button
              key={month.id}
              onClick={() => setActiveMonth(month.id)}
              className="rounded-2xl border px-4 py-2 text-left text-sm transition"
              style={{
                borderColor: active ? "#7B6EF6" : "rgba(255,255,255,0.15)",
                backgroundColor: active ? "rgba(123,110,246,0.15)" : "transparent",
              }}
            >
              <p className="font-semibold">{month.label}</p>
              <p className="text-white/70">{month.insight}</p>
            </button>
          );
        })}
      </div>

      <section className="rounded-3xl border border-white/10 p-6">
        <ol className="relative border-l border-white/15 pl-8">
          {todayTimeline.map((item, index) => {
            const active = item.id === activeEntry;
            return (
              <li
                key={item.id}
                className="mb-10 ml-3 cursor-pointer"
                onClick={() => setActiveEntry(item.id)}
              >
                <span
                  className="absolute -left-4 flex h-5 w-5 items-center justify-center rounded-full border-2"
                  style={{
                    borderColor: active ? "#7B6EF6" : "rgba(255,255,255,0.4)",
                    backgroundColor: active ? "#7B6EF6" : "#05060f",
                  }}
                />
                <time className="text-xs uppercase tracking-[0.3em] text-white/60">{item.time}</time>
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-white/70">
                  <span>情绪 {item.mood}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    指数 {item.sentiment}
                  </span>
                  {active && item.location ? <span>地点 · {item.location}</span> : null}
                </div>
                {index !== todayTimeline.length - 1 ? (
                  <div className="absolute left-[-1px] top-5 h-full w-px bg-white/10" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="rounded-3xl border border-white/10 p-6 text-sm text-white/80">
        <h2 className="text-xl font-semibold text-white">交互惊喜</h2>
        <p className="mt-2">
          长按节点会出现 README 提到的情绪小气泡动画（当前为示意）。滑动到「去年今日」时会提示「卡片自动加时光滤镜」并弹出提醒。
        </p>
      </section>
    </main>
  );
}

