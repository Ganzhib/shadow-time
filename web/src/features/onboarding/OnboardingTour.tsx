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
 * @fileoverview 交互式导览系统 - 氛围化引导体验
 * @author 甘智斌
 * @created 2025
 */

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { TourStep } from "./TourStep";
import { TourSpotlight } from "./TourSpotlight";
import { useTourStore } from "./useTourStore";

export type TourStepConfig = {
  id: string;
  title: string;
  description: string;
  targetSelector: string;
  position: "top" | "bottom" | "left" | "right" | "center";
  mood: "happy" | "calm" | "healing" | "excited";
  interactionRequired?: boolean;
  interactionHint?: string;
};

const tourSteps: TourStepConfig[] = [
  {
    id: "welcome",
    title: "欢迎来到 Shadow Time 🌙",
    description: "一个用氛围记录生活的沉浸式日记应用。让我们开始一段简短的旅程，了解如何捕捉每一个值得回味的瞬间。",
    targetSelector: "body",
    position: "center",
    mood: "excited",
  },
  {
    id: "record-modes",
    title: "三种记录方式 ✍️",
    description: "文字速记、图文组合、情绪脉冲 - 选择最适合当下心情的表达方式。每种方式都有独特的氛围感。",
    targetSelector: "[data-tour='record-section']",
    position: "top",
    mood: "happy",
    interactionRequired: true,
    interactionHint: "点击任意卡片体验",
  },
  {
    id: "theme-system",
    title: "智能主题系统 🎨",
    description: "根据时间、天气和情绪自动匹配场景皮肤。每个主题都经过精心设计，让你的日记更有氛围感。",
    targetSelector: "[data-tour='theme-section']",
    position: "top",
    mood: "calm",
    interactionRequired: true,
    interactionHint: "滑动查看不同主题",
  },
  {
    id: "timeline",
    title: "时光轴回顾 ⏰",
    description: "在时间线上回顾你的情绪变化，看见生活的节奏。每一天都值得被记住。",
    targetSelector: "[data-tour='timeline-link']",
    position: "left",
    mood: "healing",
  },
  {
    id: "memory-map",
    title: "记忆图谱 🗺️",
    description: "通过 AI 分析，发现你的情绪趋势、关键词云和记忆关联。让数据讲述你的故事。",
    targetSelector: "[data-tour='memory-map-link']",
    position: "left",
    mood: "excited",
  },
  {
    id: "complete",
    title: "准备好了吗？✨",
    description: "现在你已经了解了 Shadow Time 的核心功能。开始记录你的第一篇日记，让每个瞬间都留下痕迹。",
    targetSelector: "body",
    position: "center",
    mood: "happy",
  },
];

export function OnboardingTour() {
  const { isActive, currentStep, nextStep, prevStep, skipTour, completeTour } = useTourStore();
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const currentStepConfig = tourSteps[currentStep];

  useEffect(() => {
    if (!isActive || !currentStepConfig) return;

    const element = document.querySelector(currentStepConfig.targetSelector) as HTMLElement;
    setTargetElement(element);
    setHasInteracted(false);

    // 滚动到目标元素
    if (element && currentStepConfig.position !== "center") {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    // 监听交互
    if (currentStepConfig.interactionRequired && element) {
      const handleInteraction = () => {
        setHasInteracted(true);
      };

      element.addEventListener("click", handleInteraction);
      return () => element.removeEventListener("click", handleInteraction);
    }
  }, [isActive, currentStep, currentStepConfig]);

  const handleNext = () => {
    if (currentStep === tourSteps.length - 1) {
      completeTour();
    } else {
      nextStep();
    }
  };

  const canProceed = !currentStepConfig?.interactionRequired || hasInteracted;

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
      >
        {/* 背景遮罩 */}
        <motion.div
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* 聚光灯效果 */}
        {targetElement && currentStepConfig.position !== "center" && (
          <TourSpotlight targetElement={targetElement} />
        )}

        {/* 导览步骤卡片 */}
        <TourStep
          step={currentStepConfig}
          currentIndex={currentStep}
          totalSteps={tourSteps.length}
          targetElement={targetElement}
          canProceed={canProceed}
          onNext={handleNext}
          onPrev={currentStep > 0 ? prevStep : undefined}
          onSkip={skipTour}
        />

        {/* 进度指示器 */}
        <div className="fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 gap-2">
          {tourSteps.map((_, index) => (
            <motion.div
              key={index}
              className="h-2 rounded-full"
              style={{
                width: index === currentStep ? 32 : 8,
                backgroundColor: index === currentStep ? "#B3C6E7" : "rgba(255,255,255,0.3)",
              }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
