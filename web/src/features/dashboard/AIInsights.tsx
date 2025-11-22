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
 * @fileoverview AI 洞察卡片
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";

type Insight = {
  type: "trend" | "keyword" | "suggestion";
  icon: string;
  title: string;
  content: string;
  color: string;
};

const insights: Insight[] = [
  {
    type: "trend",
    icon: "📈",
    title: "情绪趋势",
    content: "本周情绪整体向好，周末达到峰值。建议保持当前的生活节奏。",
    color: "#C8E6C9",
  },
  {
    type: "keyword",
    icon: "🔑",
    title: "关键词发现",
    content: "「代码」「朋友」「咖啡」是本月高频词汇，反映了你的生活重心。",
    color: "#E1BEE7",
  },
  {
    type: "suggestion",
    icon: "💡",
    title: "个性化建议",
    content: "你在晚间 21:00-23:00 最活跃，这个时段适合深度思考和记录。",
    color: "#FFF9C4",
  },
];

export function AIInsights() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-lg font-semibold text-white">AI 洞察</h3>
        <span className="rounded-full bg-brand-light/20 px-2 py-0.5 text-xs text-brand-light">
          Beta
        </span>
      </div>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div
              className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl"
              style={{ backgroundColor: insight.color }}
            />
            <div className="relative">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-2xl">{insight.icon}</span>
                <span className="font-medium text-white">{insight.title}</span>
              </div>
              <p className="text-sm leading-relaxed text-white/70">{insight.content}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <button className="mt-4 w-full rounded-lg border border-white/10 py-2 text-sm text-white/60 transition hover:border-white/20 hover:bg-white/5 hover:text-white">
        查看更多洞察 →
      </button>
    </div>
  );
}
