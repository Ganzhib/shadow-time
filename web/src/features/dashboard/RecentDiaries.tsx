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
 * @fileoverview 最近的日记列表
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";
import { MoodColors, MoodIcons, MoodLabels, type MoodType } from "../../constants/theme";

type Diary = {
  id: string;
  title: string;
  preview: string;
  mood: MoodType;
  time: string;
  location?: string;
};

const recentDiaries: Diary[] = [
  {
    id: "1",
    title: "今天很开心",
    preview: "代码调通了，和朋友一起吃了顿好吃的...",
    mood: "happy",
    time: "2 小时前",
    location: "杭州 · 西湖",
  },
  {
    id: "2",
    title: "雨夜散步",
    preview: "雨点在人行道上打出节拍，屏幕里的光更显沉静...",
    mood: "calm",
    time: "5 小时前",
  },
  {
    id: "3",
    title: "晨间冥想",
    preview: "今天早上做了冥想，感觉很平静...",
    mood: "healing",
    time: "昨天",
  },
  {
    id: "4",
    title: "工作压力",
    preview: "今天的工作有点多，需要调整一下节奏...",
    mood: "tired",
    time: "昨天",
  },
];

export function RecentDiaries() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">最近的日记</h3>
        <button className="text-sm text-brand-light hover:underline">
          查看全部 →
        </button>
      </div>
      <div className="space-y-3">
        {recentDiaries.map((diary, index) => (
          <motion.div
            key={diary.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer rounded-xl border border-white/10 p-4 transition-all hover:border-white/20 hover:bg-white/5"
            style={{
              background: `linear-gradient(135deg, ${MoodColors[diary.mood]}10 0%, transparent 100%)`,
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-xl"
                style={{ backgroundColor: `${MoodColors[diary.mood]}40` }}
              >
                {MoodIcons[diary.mood]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="mb-1 flex items-center gap-2">
                  <h4 className="font-medium text-white truncate">{diary.title}</h4>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs"
                    style={{
                      backgroundColor: `${MoodColors[diary.mood]}40`,
                      color: "#fff",
                    }}
                  >
                    {MoodLabels[diary.mood]}
                  </span>
                </div>
                <p className="mb-2 text-sm text-white/60 line-clamp-1">{diary.preview}</p>
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <span>{diary.time}</span>
                  {diary.location && <span>📍 {diary.location}</span>}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
