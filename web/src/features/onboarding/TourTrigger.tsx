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
 * @fileoverview 导览触发器组件
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { useTourStore } from "./useTourStore";

export function TourTrigger() {
  const { hasCompletedTour, startTour } = useTourStore();
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // 首次访问时显示提示
    if (!hasCompletedTour) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [hasCompletedTour]);

  const handleStartTour = () => {
    setShowPrompt(false);
    startTour();
  };

  return (
    <>
      {/* 首次访问提示 */}
      {showPrompt && !hasCompletedTour && (
        <motion.div
          className="fixed bottom-8 right-8 z-40 max-w-sm rounded-2xl border border-brand-light/30 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-xl"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
        >
          <div className="mb-4">
            <h3 className="mb-2 text-lg font-semibold text-white">
              👋 第一次来？
            </h3>
            <p className="text-sm text-white/70">
              让我们用 2 分钟带你了解 Shadow Time 的核心功能
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowPrompt(false)}
              className="flex-1 rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10"
            >
              稍后再说
            </button>
            <button
              onClick={handleStartTour}
              className="flex-1 rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-brand-light/90"
            >
              开始导览
            </button>
          </div>
        </motion.div>
      )}

      {/* 固定的帮助按钮 */}
      <motion.button
        onClick={handleStartTour}
        className="fixed bottom-8 right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-2xl shadow-lg transition hover:scale-110 hover:shadow-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="重新开始导览"
      >
        <span className="text-slate-900">?</span>
      </motion.button>
    </>
  );
}
