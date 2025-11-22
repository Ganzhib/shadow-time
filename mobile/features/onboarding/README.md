# Shadow Time 移动端交互式导览系统

## 🎯 设计理念

基于「轻量化、场景化、情绪化」的核心设计原则，打造**高度交互性**的导览体验，让用户通过实际操作来学习应用的核心功能。

## ✨ 核心特性

### 1. 强交互性设计
- **必须完成交互**：每个步骤都要求用户完成特定的交互操作才能继续
- **即时反馈**：交互完成后立即给予视觉和动画反馈
- **渐进式学习**：从简单到复杂，循序渐进地引导用户

### 2. 情绪化视觉
- **情绪色彩系统**：每个步骤都有对应的情绪色（开心、平静、治愈、兴奋）
- **流畅动画**：使用 React Native Animated API 实现丝滑的过渡效果
- **氛围营造**：通过颜色、动画、文案共同营造温暖的氛围

### 3. 多样化交互
- **点击（Tap）**：基础交互，建立信心
- **滑动（Swipe）**：探索不同情绪，体验流畅感
- **长按（Long Press）**：模拟语音录制，感受沉淀
- **拖动（Drag）**：学习整理功能，掌握管理技巧

### 4. 状态持久化
- 使用 Zustand + AsyncStorage 保存导览进度
- 记录用户是否完成过导览
- 支持跳过和重新开始

## 📁 文件结构

```
onboarding/
├── types.ts                    # TypeScript 类型定义
├── useOnboardingStore.ts       # Zustand 状态管理
├── animations.ts               # 动画工具函数
├── InteractiveCard.tsx         # 可复用的交互卡片组件
├── OnboardingFlow.tsx          # 主导览流程组件
├── index.ts                    # 统一导出
├── README.md                   # 本文档
└── steps/                      # 各个步骤组件
    ├── WelcomeStep.tsx         # 欢迎步骤（点击）
    ├── SwipeStep.tsx           # 滑动步骤
    ├── LongPressStep.tsx       # 长按步骤
    ├── DragStep.tsx            # 拖动步骤
    └── CompletionStep.tsx      # 完成步骤
```

## 🚀 使用方法

### 1. 基础集成

```tsx
import { OnboardingFlow, useOnboardingStore } from '@/features/onboarding';
import { useRouter } from 'expo-router';

export default function OnboardingScreen() {
  const router = useRouter();
  const { isCompleted } = useOnboardingStore();

  // 如果已完成，直接跳转
  useEffect(() => {
    if (isCompleted) {
      router.replace('/(tabs)/record');
    }
  }, [isCompleted]);

  const handleComplete = () => {
    router.replace('/(tabs)/record');
  };

  return <OnboardingFlow onComplete={handleComplete} />;
}
```

### 2. 检查导览状态

```tsx
import { useOnboardingStore } from '@/features/onboarding';

function App() {
  const { isCompleted } = useOnboardingStore();
  
  if (!isCompleted) {
    return <OnboardingScreen />;
  }
  
  return <MainApp />;
}
```

### 3. 手动控制

```tsx
import { useOnboardingStore } from '@/features/onboarding';

function SettingsScreen() {
  const { resetOnboarding } = useOnboardingStore();
  
  return (
    <Button onPress={resetOnboarding}>
      重新观看导览
    </Button>
  );
}
```

## 🎨 导览步骤详解

### Step 1: 欢迎（Welcome）
- **交互类型**：点击
- **情绪色**：兴奋（Excited）
- **学习目标**：建立信心，了解应用定位
- **交互要求**：点击卡片继续
- **动画效果**：
  - 滑入动画
  - 脉冲动画提示可点击
  - 点击后显示成功徽章

### Step 2: 滑动探索（Swipe）
- **交互类型**：滑动
- **情绪色**：开心（Happy）、平静（Calm）、治愈（Healing）
- **学习目标**：体验不同情绪氛围
- **交互要求**：左右滑动卡片，浏览所有情绪
- **动画效果**：
  - 卡片跟随手指移动
  - 旋转效果增强真实感
  - 指示器显示当前位置

### Step 3: 长按记录（Long Press）
- **交互类型**：长按
- **情绪色**：治愈（Healing）
- **学习目标**：模拟语音录制操作
- **交互要求**：按住按钮 2 秒
- **动画效果**：
  - 按下时缩放反馈
  - 进度条实时显示
  - 完成后弹出成功卡片

### Step 4: 拖动整理（Drag）
- **交互类型**：拖动
- **情绪色**：平静（Calm）
- **学习目标**：学习日记整理功能
- **交互要求**：将卡片拖到目标区域
- **动画效果**：
  - 卡片跟随手指移动
  - 接近目标时放大提示
  - 成功后自动吸附

### Step 5: 完成（Completion）
- **交互类型**：点击
- **情绪色**：兴奋（Excited）
- **学习目标**：总结功能，鼓励开始使用
- **交互要求**：点击开始按钮
- **动画效果**：
  - 庆祝动画
  - 功能卡片展示
  - 淡入淡出过渡

## 🎭 动画系统

### 预设动画

```typescript
// 脉冲动画 - 用于提示可交互元素
createPulseAnimation(animatedValue)

// 弹跳动画 - 用于成功反馈
createBounceAnimation(animatedValue)

// 滑入动画 - 用于步骤切换
createSlideInAnimation(animatedValue, fromValue)

// 淡入动画 - 用于内容显示
createFadeInAnimation(animatedValue)

// 涟漪动画 - 用于强调效果
createRippleAnimation(animatedValue)

// 抖动动画 - 用于错误提示
createShakeAnimation(animatedValue)

// 进度动画 - 用于进度条
createProgressAnimation(animatedValue, toValue, duration)
```

### 自定义动画

```tsx
import { Animated } from 'react-native';

const customAnim = useRef(new Animated.Value(0)).current;

Animated.timing(customAnim, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true,
}).start();
```

## 🔧 状态管理

### Store API

```typescript
type OnboardingStore = {
  // 状态
  currentStep: number;
  completedSteps: string[];
  isCompleted: boolean;
  interactionProgress: number;
  
  // 操作
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepId: string) => void;
  setInteractionProgress: (progress: number) => void;
  skipOnboarding: () => void;
  resetOnboarding: () => void;
};
```

### 使用示例

```tsx
const {
  currentStep,
  completedSteps,
  isCompleted,
  nextStep,
  skipOnboarding,
  resetOnboarding,
} = useOnboardingStore();
```

## 🎯 最佳实践

### 1. 交互设计
- **清晰的提示**：每个步骤都有明确的操作提示
- **即时反馈**：交互完成后立即给予视觉反馈
- **容错设计**：允许用户重试，不惩罚错误操作

### 2. 动画性能
- **使用 useNativeDriver**：尽可能使用原生驱动
- **避免过度动画**：保持动画简洁流畅
- **及时清理**：组件卸载时停止动画

### 3. 文案撰写
- **友好亲切**：使用第一人称，像朋友一样交流
- **简短有力**：标题不超过 10 字，描述不超过 30 字
- **emoji 点缀**：适当使用 emoji 增加趣味性

### 4. 可访问性
- **触摸区域**：确保可点击区域足够大（至少 44x44）
- **颜色对比**：确保文字和背景有足够的对比度
- **动画时长**：避免过长的动画影响体验

## 🔄 扩展功能

### 添加新步骤

1. 创建步骤组件：

```tsx
// steps/NewStep.tsx
import React from 'react';
import type { StepComponentProps } from '../types';

export const NewStep: React.FC<StepComponentProps> = ({
  onInteractionComplete,
  isActive,
}) => {
  // 实现你的交互逻辑
  return (
    <View>
      {/* 你的 UI */}
    </View>
  );
};
```

2. 在 OnboardingFlow.tsx 中注册：

```tsx
const ONBOARDING_STEPS: OnboardingStep[] = [
  // ...existing steps
  {
    id: 'new-step',
    title: '新功能',
    description: '学习新功能',
    mood: 'happy',
    interactionType: 'tap',
    interactionHint: '点击继续',
    component: NewStep,
    requiredInteraction: true,
  },
];
```

### 自定义主题

```tsx
// 在 InteractiveCard.tsx 中修改颜色
const moodColor = customMoodColors[mood] || MoodColors[mood];
```

### 添加音效

```tsx
import { Audio } from 'expo-av';

const playSound = async () => {
  const { sound } = await Audio.Sound.createAsync(
    require('@/assets/sounds/success.mp3')
  );
  await sound.playAsync();
};
```

## 📊 数据分析

### 跟踪用户行为

```tsx
import { useOnboardingStore } from '@/features/onboarding';

const { completedSteps } = useOnboardingStore();

// 发送分析数据
analytics.track('onboarding_step_completed', {
  step: completedSteps[completedSteps.length - 1],
  timestamp: Date.now(),
});
```

### 完成率统计

```tsx
const completionRate = (completedSteps.length / totalSteps) * 100;
```

## 🐛 故障排除

### 问题 1: 动画卡顿
**原因**：使用了 useNativeDriver: false
**解决**：检查动画属性，尽可能使用 transform 和 opacity

### 问题 2: 状态不持久化
**原因**：AsyncStorage 未正确配置
**解决**：确保已安装 @react-native-async-storage/async-storage

### 问题 3: 手势冲突
**原因**：多个 PanResponder 同时响应
**解决**：使用 onStartShouldSetPanResponder 控制优先级

## 📦 依赖

```json
{
  "zustand": "^4.x",
  "zustand/middleware": "^4.x",
  "@react-native-async-storage/async-storage": "^1.x",
  "react-native": "^0.x",
  "expo-router": "^3.x"
}
```

## 🎉 总结

这个导览系统的核心优势：

1. **高交互性** - 用户必须动手操作，而不是被动观看
2. **情绪化设计** - 每个步骤都有对应的情绪色和氛围
3. **流畅动画** - 使用原生动画 API，性能优秀
4. **易于扩展** - 模块化设计，方便添加新步骤
5. **状态持久化** - 记录用户进度，支持中断恢复

---

更新时间：2025-11-22
作者：Kiro AI Assistant
