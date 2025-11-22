# 交互式导览系统

## 概述

Shadow-Time 的导览系统采用现代化、高交互性的设计，为新用户提供沉浸式的引导体验。

## 核心特性

### 1. 氛围化设计
- **情绪色彩**：每个步骤都有对应的情绪色（开心、平静、治愈、兴奋）
- **光晕效果**：卡片周围有柔和的光晕，增强氛围感
- **流畅动画**：使用 Framer Motion 实现丝滑的过渡效果

### 2. 聚光灯效果
- **智能定位**：自动计算目标元素位置
- **镂空遮罩**：使用 SVG mask 创建精确的镂空效果
- **脉冲动画**：高亮边框带有呼吸般的脉冲动画
- **自适应**：响应窗口大小和滚动变化

### 3. 交互要求
- **主动参与**：某些步骤要求用户完成特定交互才能继续
- **实时反馈**：交互完成后立即解锁"下一步"按钮
- **视觉提示**：未完成交互时显示黄色提示框

### 4. 键盘支持
- **Enter**：进入下一步
- **Esc**：跳过导览
- **方向键**：前进/后退（可扩展）

### 5. 持久化
- 使用 Zustand + persist 保存导览状态
- 记录用户是否完成过导览
- 支持重新开始导览

## 文件结构

```
onboarding/
├── OnboardingTour.tsx      # 主导览组件
├── TourStep.tsx            # 步骤卡片组件
├── TourSpotlight.tsx       # 聚光灯效果
├── TourTrigger.tsx         # 触发器和帮助按钮
├── useTourStore.ts         # 状态管理
├── index.ts                # 统一导出
└── README.md               # 本文档
```

## 使用方法

### 1. 在页面中集成

```tsx
import { OnboardingTour, TourTrigger } from "@/features/onboarding";

export default function Page() {
  return (
    <main>
      {/* 导览系统 */}
      <OnboardingTour />
      <TourTrigger />
      
      {/* 页面内容 */}
      <section data-tour="my-section">
        {/* ... */}
      </section>
    </main>
  );
}
```

### 2. 添加导览目标

在需要高亮的元素上添加 `data-tour` 属性：

```tsx
<div data-tour="record-section">
  {/* 这个区域会被高亮 */}
</div>
```

### 3. 配置导览步骤

在 `OnboardingTour.tsx` 中修改 `tourSteps` 数组：

```typescript
const tourSteps: TourStepConfig[] = [
  {
    id: "welcome",
    title: "欢迎 🌙",
    description: "这是一段引导文字...",
    targetSelector: "body",
    position: "center",
    mood: "excited",
  },
  {
    id: "feature-1",
    title: "核心功能",
    description: "点击卡片体验",
    targetSelector: "[data-tour='my-section']",
    position: "top",
    mood: "happy",
    interactionRequired: true,
    interactionHint: "点击任意卡片继续",
  },
  // ...更多步骤
];
```

### 4. 手动控制导览

```tsx
import { useTourStore } from "@/features/onboarding";

function MyComponent() {
  const { startTour, skipTour, resetTour } = useTourStore();
  
  return (
    <div>
      <button onClick={startTour}>开始导览</button>
      <button onClick={skipTour}>跳过</button>
      <button onClick={resetTour}>重置</button>
    </div>
  );
}
```

## 配置选项

### TourStepConfig

| 属性 | 类型 | 说明 |
|------|------|------|
| `id` | string | 步骤唯一标识 |
| `title` | string | 步骤标题 |
| `description` | string | 步骤描述 |
| `targetSelector` | string | CSS 选择器，指向目标元素 |
| `position` | "top" \| "bottom" \| "left" \| "right" \| "center" | 卡片位置 |
| `mood` | "happy" \| "calm" \| "healing" \| "excited" | 情绪色彩 |
| `interactionRequired` | boolean? | 是否需要用户交互 |
| `interactionHint` | string? | 交互提示文字 |

### 情绪色彩

| 情绪 | 颜色 | 使用场景 |
|------|------|---------|
| happy | #FFE0B2 | 欢迎、完成 |
| calm | #C8E6C9 | 介绍、说明 |
| healing | #E1BEE7 | 回顾、总结 |
| excited | #FFF9C4 | 亮点、惊喜 |

## 最佳实践

### 1. 步骤设计
- **简洁明了**：每个步骤只介绍一个核心功能
- **循序渐进**：从简单到复杂，逐步引导
- **适当互动**：关键步骤要求用户参与，增强记忆

### 2. 文案撰写
- **友好亲切**：使用第一人称，像朋友一样交流
- **简短有力**：标题不超过 15 字，描述不超过 50 字
- **emoji 点缀**：适当使用 emoji 增加趣味性

### 3. 视觉设计
- **情绪匹配**：根据内容选择合适的情绪色
- **留白充足**：避免信息过载
- **动画流畅**：过渡时间控制在 300-500ms

### 4. 性能优化
- **懒加载**：导览组件按需加载
- **防抖节流**：窗口 resize 和 scroll 事件需要优化
- **内存管理**：及时清理事件监听器

## 扩展功能

### 1. 添加视频教程

```tsx
<TourStep
  step={{
    ...step,
    videoUrl: "https://example.com/tutorial.mp4"
  }}
/>
```

### 2. 添加进度保存

```typescript
// 在 useTourStore 中添加
saveProgress: () => {
  localStorage.setItem('tour-progress', JSON.stringify({
    step: get().currentStep,
    timestamp: Date.now()
  }));
}
```

### 3. 添加分支导览

```typescript
// 根据用户选择跳转到不同步骤
const handleChoice = (choice: string) => {
  if (choice === 'advanced') {
    jumpToStep(5);
  } else {
    nextStep();
  }
};
```

## 故障排除

### 问题 1: 聚光灯位置不准确
**原因**：目标元素使用了 transform 或 position: fixed
**解决**：调整 padding 值或使用 getBoundingClientRect() 重新计算

### 问题 2: 动画卡顿
**原因**：过多的 DOM 操作或复杂的 CSS
**解决**：使用 `will-change` 属性，减少重绘

### 问题 3: 移动端适配问题
**原因**：卡片宽度固定，超出屏幕
**解决**：使用响应式宽度，添加媒体查询

## 依赖

- `framer-motion`: 动画库
- `zustand`: 状态管理
- `zustand/middleware`: 持久化中间件

## 未来计划

- [ ] 支持多语言
- [ ] 添加语音导览
- [ ] 支持自定义主题
- [ ] 添加导览分析（完成率、跳过率等）
- [ ] 支持条件导览（根据用户行为动态调整）

---

更新时间：2025-11-22
作者：Kiro AI Assistant
