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
 * @fileoverview 导览步骤卡片组件
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import type { TourStepConfig } from "./OnboardingTour";

type TourStepProps = {
  step: TourStepConfig;
  currentIndex: number;
  totalSteps: number;
  targetElement: HTMLElement | null;
  canProceed: boolean;
  onNext: () => void;
  onPrev?: () => void;
  onSkip: () => void;
};

const moodColors = {
  happy: "#FFE0B2",
  calm: "#C8E6C9",
  healing: "#E1BEE7",
  excited: "#FFF9C4",
};

export function TourStep({
  step,
  currentIndex,
  totalSteps,
  targetElement,
  canProceed,
  onNext,
  onPrev,
  onSkip,
}: TourStepProps) {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!targetElement || step.position === "center") {
      // 居中显示
      setPosition({
        top: window.innerHeight / 2,
        left: window.innerWidth / 2,
      });
      return;
    }

    const rect = targetElement.getBoundingClientRect();
    const cardWidth = 400;
    const cardHeight = 250;
    const gap = 24;

    let top = 0;
    let left = 0;

    switch (step.position) {
      case "top":
        top = rect.top - cardHeight - gap;
        left = rect.left + rect.width / 2;
        break;
      case "bottom":
        top = rect.bottom + gap;
        left = rect.left + rect.width / 2;
        break;
      case "left":
        top = rect.top + rect.height / 2;
        left = rect.left - cardWidth - gap;
        break;
      case "right":
        top = rect.top + rect.height / 2;
        left = rect.right + gap;
        break;
    }

    // 边界检查
    if (left < gap) left = gap;
    if (left + cardWidth > window.innerWidth - gap) {
      left = window.innerWidth - cardWidth - gap;
    }
    if (top < gap) top = gap;
    if (top + cardHeight > window.innerHeight - gap) {
      top = window.innerHeight - cardHeight - gap;
    }

    setPosition({ top, left });
  }, [targetElement, step.position]);

  const isCenter = step.position === "center";

  return (
    <motion.div
      className="fixed z-50"
      style={{
        top: isCenter ? "50%" : position.top,
        left: isCenter ? "50%" : position.left,
        transform: isCenter ? "translate(-50%, -50%)" : "translate(-50%, 0)",
      }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div
        className="relative w-[400px] rounded-3xl border border-white/20 p-8 shadow-2xl backdrop-blur-xl"
        style={{
          backgroundColor: `${moodColors[step.mood]}15`,
          borderColor: `${moodColors[step.mood]}40`,
        }}
      >
        {/* 装饰性光晕 */}
        <div
          className="absolute -inset-4 -z-10 rounded-3xl opacity-30 blur-3xl"
          style={{ backgroundColor: moodColors[step.mood] }}
        />

        {/* 步骤指示 */}
        <div className="mb-4 flex items-center justify-between">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: moodColors[step.mood],
              color: "#212121",
            }}
          >
            {currentIndex + 1} / {totalSteps}
          </span>
          <button
            onClick={onSkip}
            className="text-sm text-white/60 transition hover:text-white"
          >
            跳过导览
          </button>
        </div>

        {/* 标题 */}
        <h3 className="mb-3 text-2xl font-bold text-white">{step.title}</h3>

        {/* 描述 */}
        <p className="mb-6 leading-relaxed text-white/80">{step.description}</p>

        {/* 交互提示 */}
        {step.interactionRequired && !canProceed && (
          <motion.div
            className="mb-4 rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-sm text-yellow-200">
              💡 {step.interactionHint || "请完成交互后继续"}
            </p>
          </motion.div>
        )}

        {/* 按钮组 */}
        <div className="flex gap-3">
          {onPrev && (
            <button
              onClick={onPrev}
              className="rounded-full border border-white/20 px-6 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              上一步
            </button>
          )}
          <button
            onClick={onNext}
            disabled={!canProceed}
            className="flex-1 rounded-full px-6 py-2 text-sm font-semibold text-slate-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: canProceed ? moodColors[step.mood] : "#666",
            }}
          >
            {currentIndex === totalSteps - 1 ? "开始使用" : "下一步"}
          </button>
        </div>

        {/* 键盘提示 */}
        {canProceed && (
          <motion.p
            className="mt-3 text-center text-xs text-white/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            按 Enter 继续 · 按 Esc 跳过
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
