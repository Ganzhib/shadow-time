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
 * @fileoverview 快速操作按钮组
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";

type Action = {
  label: string;
  icon: string;
  description: string;
  color: string;
  onClick: () => void;
};

const actions: Action[] = [
  {
    label: "批量导出",
    icon: "📤",
    description: "导出为 PDF 或 Markdown",
    color: "#FFE0B2",
    onClick: () => console.log("批量导出"),
  },
  {
    label: "数据备份",
    icon: "💾",
    description: "备份到云端或本地",
    color: "#C8E6C9",
    onClick: () => console.log("数据备份"),
  },
  {
    label: "同步状态",
    icon: "🔄",
    description: "查看移动端同步状态",
    color: "#E1BEE7",
    onClick: () => console.log("同步状态"),
  },
  {
    label: "创建合集",
    icon: "📁",
    description: "整理日记到合集",
    color: "#FFF9C4",
    onClick: () => console.log("创建合集"),
  },
];

export function QuickActions() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h3 className="mb-4 text-lg font-semibold text-white">快速操作</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {actions.map((action, index) => (
          <motion.button
            key={action.label}
            onClick={action.onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:border-white/20 hover:bg-white/10"
          >
            <div
              className="absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-30"
              style={{ backgroundColor: action.color }}
            />
            <div className="relative">
              <div className="mb-2 text-3xl">{action.icon}</div>
              <div className="mb-1 font-semibold text-white">{action.label}</div>
              <div className="text-xs text-white/60">{action.description}</div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
