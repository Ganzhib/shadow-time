# Shadow-Time Web 导览系统 - 快速参考

## 🚀 快速开始

```bash
cd web
npm run dev
# 访问 http://localhost:3000
```

## 📁 文件位置

```
web/src/features/onboarding/
├── OnboardingTour.tsx      # 主组件
├── TourStep.tsx            # 步骤卡片
├── TourSpotlight.tsx       # 聚光灯
├── TourTrigger.tsx         # 触发器
├── useTourStore.ts         # 状态管理
└── index.ts                # 导出
```

## 🎯 使用方法

### 1. 在页面中集成

```tsx
import { OnboardingTour, TourTrigger } from "@/features/onboarding";

export default function Page() {
  return (
    <main>
      <OnboardingTour />
      <TourTrigger />
      {/* 页面内容 */}
    </main>
  );
}
```

### 2. 添加导览目标

```tsx
<section data-tour="my-section">
  {/* 这个区域会被高亮 */}
</section>
```

### 3. 配置步骤

```typescript
// 在 OnboardingTour.tsx 中
const tourSteps: TourStepConfig[] = [
  {
    id: "step-1",
    title: "标题",
    description: "描述",
    targetSelector: "[data-tour='my-section']",
    position: "top",
    mood: "happy",
    interactionRequired: true,
    interactionHint: "点击继续",
  },
];
```

## 🎨 情绪色彩

| 情绪 | 颜色 | 使用场景 |
|------|------|---------|
| happy | #FFE0B2 | 欢迎、完成 |
| calm | #C8E6C9 | 介绍、说明 |
| healing | #E1BEE7 | 回顾、总结 |
| excited | #FFF9C4 | 亮点、惊喜 |

## ⌨️ 快捷键

- `Enter` - 下一步
- `Esc` - 跳过导览

## 🔧 API

```typescript
import { useTourStore } from "@/features/onboarding";

const {
  isActive,         // 是否激活
  currentStep,      // 当前步骤
  hasCompletedTour, // 是否完成
  startTour,        // 开始
  nextStep,         // 下一步
  prevStep,         // 上一步
  skipTour,         // 跳过
  completeTour,     // 完成
  resetTour,        // 重置
} = useTourStore();
```

## 📊 配置选项

```typescript
type TourStepConfig = {
  id: string;                    // 唯一标识
  title: string;                 // 标题
  description: string;           // 描述
  targetSelector: string;        // CSS 选择器
  position: Position;            // 位置
  mood: Mood;                    // 情绪
  interactionRequired?: boolean; // 需要交互
  interactionHint?: string;      // 交互提示
};

type Position = "top" | "bottom" | "left" | "right" | "center";
type Mood = "happy" | "calm" | "healing" | "excited";
```

## 🐛 常见问题

### Q: 导览不显示？
A: 检查是否添加了 `<OnboardingTour />` 和 `<TourTrigger />`

### Q: 聚光灯位置不对？
A: 确保目标元素已渲染，检查 CSS 定位

### Q: 如何重置导览？
A: 调用 `useTourStore().resetTour()`

## 📚 完整文档

- [详细文档](./src/features/onboarding/README.md)
- [使用指南](./ONBOARDING_GUIDE.md)
- [总结文档](./COMPONENT_CLEANUP_SUMMARY.md)

---

快速参考 | Shadow-Time Web
