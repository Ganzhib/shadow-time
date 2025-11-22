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
 * @fileoverview 仪表板统计卡片
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";

type StatCard = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: string;
  color: string;
};

const stats: StatCard[] = [
  {
    label: "总记录数",
    value: "156",
    change: "+12 本周",
    trend: "up",
    icon: "📝",
    color: "#FFE0B2",
  },
  {
    label: "连续天数",
    value: "28",
    change: "保持中",
    trend: "neutral",
    icon: "🔥",
    color: "#C8E6C9",
  },
  {
    label: "平均情绪",
    value: "7.2",
    change: "+0.5 本月",
    trend: "up",
    icon: "😊",
    color: "#E1BEE7",
  },
  {
    label: "活跃时段",
    value: "晚间",
    change: "21:00-23:00",
    trend: "neutral",
    icon: "🌙",
    color: "#FFF9C4",
  },
];

export function DashboardStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-white/10"
        >
          {/* Background Glow */}
          <div
            className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-30"
            style={{ backgroundColor: stat.color }}
          />

          {/* Content */}
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-3xl">{stat.icon}</span>
              {stat.trend !== "neutral" && (
                <span
                  className={`text-xs ${
                    stat.trend === "up" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {stat.trend === "up" ? "↗" : "↘"}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-sm text-white/60">{stat.label}</p>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-white/50">{stat.change}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
