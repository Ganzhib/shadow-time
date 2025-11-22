# 🚀 导览系统快速参考

## 📦 安装

```bash
cd mobile
npm install zustand @react-native-async-storage/async-storage
npm start -- --clear
```

## 🎯 5 个交互步骤

| # | 名称 | 交互 | 情绪色 | 时长 |
|---|------|------|--------|------|
| 1 | 欢迎 | 点击卡片 | Surprised 🌟 | 5s |
| 2 | 滑动探索 | 左右滑动 | Happy/Calm/Healing 😊 | 15s |
| 3 | 长按记录 | 长按 2 秒 | Healing 🌸 | 10s |
| 4 | 拖动整理 | 拖动到目标 | Calm 😌 | 10s |
| 5 | 完成 | 点击开始 | Surprised 🎉 | 5s |

**总时长：** ~45 秒

## 🎨 情绪色系统

```typescript
MoodColors = {
  happy: '#FFE0B2',      // 开心：浅橙
  calm: '#C8E6C9',       // 平静：浅绿
  healing: '#E1BEE7',    // 治愈：浅紫
  surprised: '#FFF9C4',  // 惊喜：浅黄
  irritated: '#FFCDD2',  // 烦躁：浅红
  sad: '#BBDEFB',        // 难过：浅灰蓝
  tired: '#D7CCC8',      // 疲惫：浅棕
  normal: '#F5F5F5',     // 普通：浅灰
}
```

## 🎭 7 种动画

```typescript
createPulseAnimation()      // 脉冲 - 提示可交互
createBounceAnimation()     // 弹跳 - 成功反馈
createSlideInAnimation()    // 滑入 - 步骤切换
createFadeInAnimation()     // 淡入 - 内容显示
createRippleAnimation()     // 涟漪 - 强调效果
createShakeAnimation()      // 抖动 - 错误提示
createProgressAnimation()   // 进度 - 进度条
```

## 💾 状态管理

```typescript
// 获取状态
const { currentStep, isCompleted } = useOnboardingStore();

// 操作
const { nextStep, skipOnboarding, resetOnboarding } = useOnboardingStore();

// 使用
nextStep();              // 下一步
skipOnboarding();        // 跳过导览
resetOnboarding();       // 重新开始
```

## 📁 文件结构

```
features/onboarding/
├── types.ts                    # 类型定义
├── useOnboardingStore.ts       # 状态管理
├── animations.ts               # 动画工具
├── InteractiveCard.tsx         # 交互卡片
├── OnboardingFlow.tsx          # 主控制器
├── index.ts                    # 统一导出
└── steps/
    ├── WelcomeStep.tsx         # 步骤 1
    ├── SwipeStep.tsx           # 步骤 2
    ├── LongPressStep.tsx       # 步骤 3
    ├── DragStep.tsx            # 步骤 4
    └── CompletionStep.tsx      # 步骤 5
```

## 🔧 常用代码片段

### 基础集成

```tsx
import { OnboardingFlow, useOnboardingStore } from '@/features/onboarding';

export default function OnboardingScreen() {
  const router = useRouter();
  const { isCompleted } = useOnboardingStore();

  useEffect(() => {
    if (isCompleted) {
      router.replace('/(tabs)/record');
    }
  }, [isCompleted]);

  return <OnboardingFlow onComplete={() => router.replace('/(tabs)/record')} />;
}
```

### 检查状态

```tsx
const { isCompleted } = useOnboardingStore();

if (!isCompleted) {
  return <OnboardingScreen />;
}
```

### 重置导览

```tsx
const { resetOnboarding } = useOnboardingStore();

<Button onPress={resetOnboarding}>
  重新观看导览
</Button>
```

### 自定义动画

```tsx
import { createPulseAnimation } from '@/features/onboarding/animations';

const pulseAnim = useRef(new Animated.Value(1)).current;

useEffect(() => {
  const animation = createPulseAnimation(pulseAnim);
  animation.start();
  return () => animation.stop();
}, []);
```

## 🐛 常见问题

### Q: Zustand 导入错误？
```bash
npm install zustand
npm start -- --clear
```

### Q: AsyncStorage 错误？
```bash
npm install @react-native-async-storage/async-storage
cd ios && pod install && cd ..  # iOS only
```

### Q: 如何跳过导览（开发用）？
```tsx
// 在 app/index.tsx 中
useEffect(() => {
  router.replace('/(tabs)/record');
}, []);
```

### Q: 如何调试状态？
```tsx
const store = useOnboardingStore();
console.log('Current Step:', store.currentStep);
console.log('Is Completed:', store.isCompleted);
```

## 📚 文档链接

- [完整文档](./features/onboarding/README.md)
- [安装指南](./ONBOARDING_INSTALLATION.md)
- [架构图](./ONBOARDING_ARCHITECTURE.md)
- [对比分析](./BEFORE_AFTER_COMPARISON.md)
- [最终总结](./FINAL_SUMMARY.md)

## 🎯 核心 API

### OnboardingFlow Props

```typescript
type OnboardingFlowProps = {
  onComplete: () => void;  // 完成回调
};
```

### StepComponent Props

```typescript
type StepComponentProps = {
  onInteractionComplete: () => void;  // 交互完成回调
  isActive: boolean;                  // 是否激活
};
```

### OnboardingStore

```typescript
type OnboardingStore = {
  // State
  currentStep: number;
  completedSteps: string[];
  isCompleted: boolean;
  interactionProgress: number;
  
  // Actions
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepId: string) => void;
  setInteractionProgress: (progress: number) => void;
  skipOnboarding: () => void;
  resetOnboarding: () => void;
};
```

## 🎨 设计原则

1. **渐进式学习** - 从简单到复杂
2. **即时反馈** - 每个交互都有反馈
3. **容错设计** - 允许重试和跳过
4. **情绪化表达** - 使用情绪色和动画

## 📊 性能优化

- ✅ 所有动画使用 `useNativeDriver: true`
- ✅ 避免布局属性动画
- ✅ 使用 `transform` 和 `opacity`
- ✅ 及时清理动画资源
- ✅ Zustand 选择性订阅

## 🎉 快速测试

```bash
# 1. 安装依赖
npm install zustand @react-native-async-storage/async-storage

# 2. 清理缓存
npm start -- --clear

# 3. 在模拟器中测试
# - 首次启动会进入导览
# - 完成 5 个交互步骤
# - 自动跳转到主应用

# 4. 重新测试
# - 删除应用重新安装
# - 或在代码中调用 resetOnboarding()
```

---

**快速参考卡** | 更新时间：2025-11-22 | Kiro AI Assistant
