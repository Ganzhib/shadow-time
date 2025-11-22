# Shadow Time 导览系统架构图

## 📐 整体架构

```
┌─────────────────────────────────────────────────────────┐
│                    OnboardingScreen                      │
│                    (app/index.tsx)                       │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │         OnboardingFlow Component                │    │
│  │                                                  │    │
│  │  ┌──────────────────────────────────────────┐  │    │
│  │  │  Header (Progress + Skip Button)         │  │    │
│  │  └──────────────────────────────────────────┘  │    │
│  │                                                  │    │
│  │  ┌──────────────────────────────────────────┐  │    │
│  │  │  Content (Current Step Component)        │  │    │
│  │  │                                           │  │    │
│  │  │  Step 1: WelcomeStep      (Tap)         │  │    │
│  │  │  Step 2: SwipeStep        (Swipe)       │  │    │
│  │  │  Step 3: LongPressStep    (Long Press)  │  │    │
│  │  │  Step 4: DragStep         (Drag)        │  │    │
│  │  │  Step 5: CompletionStep   (Tap)         │  │    │
│  │  └──────────────────────────────────────────┘  │    │
│  │                                                  │    │
│  │  ┌──────────────────────────────────────────┐  │    │
│  │  │  Footer (Step Indicators)                │  │    │
│  │  └──────────────────────────────────────────┘  │    │
│  └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

## 🔄 数据流

```
┌──────────────────┐
│  AsyncStorage    │  ← 持久化存储
└────────┬─────────┘
         │
         ↓
┌──────────────────┐
│ OnboardingStore  │  ← Zustand 状态管理
│                  │
│ • currentStep    │
│ • completedSteps │
│ • isCompleted    │
│ • progress       │
└────────┬─────────┘
         │
         ↓
┌──────────────────┐
│ OnboardingFlow   │  ← 主控制器
└────────┬─────────┘
         │
         ↓
┌──────────────────┐
│  Step Component  │  ← 交互步骤
│                  │
│ • onInteraction  │
│ • isActive       │
└──────────────────┘
```

## 🎭 交互流程

```
用户启动应用
    ↓
检查 isCompleted
    ↓
┌───────────────┐
│ 未完成？      │
└───┬───────┬───┘
    │       │
   是       否
    ↓       ↓
导览流程   主应用
    ↓
┌─────────────────────────────────────┐
│  Step 1: 欢迎 (Surprised)           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  交互：点击卡片                      │
│  动画：脉冲 + 滑入                   │
│  反馈：成功徽章                      │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│  Step 2: 滑动探索 (Happy/Calm/Heal) │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  交互：左右滑动卡片                  │
│  动画：跟随 + 旋转                   │
│  反馈：指示器 + 成功提示             │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│  Step 3: 长按记录 (Healing)         │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  交互：长按 2 秒                     │
│  动画：缩放 + 进度条                 │
│  反馈：成功卡片 + 小贴士             │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│  Step 4: 拖动整理 (Calm)            │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  交互：拖动到目标区域                │
│  动画：跟随 + 目标放大               │
│  反馈：自动吸附 + 成功提示           │
└─────────────────────────────────────┘
    ↓
┌─────────────────────────────────────┐
│  Step 5: 完成 (Surprised)           │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  交互：点击开始按钮                  │
│  动画：庆祝 + 淡入                   │
│  反馈：功能卡片展示                  │
└─────────────────────────────────────┘
    ↓
保存完成状态
    ↓
跳转到主应用
```

## 🎨 组件层级

```
OnboardingFlow
├── SafeAreaView
│   ├── Header
│   │   ├── ProgressContainer
│   │   │   ├── ProgressBar
│   │   │   │   └── ProgressFill (Animated)
│   │   │   └── ProgressText
│   │   └── SkipButton
│   │
│   ├── Content (Animated)
│   │   └── CurrentStepComponent
│   │       ├── WelcomeStep
│   │       │   ├── Header (emoji + title + subtitle)
│   │       │   └── InteractiveCard
│   │       │       ├── Ripple Animation
│   │       │       └── Success Badge
│   │       │
│   │       ├── SwipeStep
│   │       │   ├── Header (title + hint)
│   │       │   ├── Card (PanResponder)
│   │       │   ├── Indicators
│   │       │   └── Success Badge
│   │       │
│   │       ├── LongPressStep
│   │       │   ├── Header (title + hint)
│   │       │   ├── Button (Pressable)
│   │       │   │   ├── Content
│   │       │   │   └── Progress Bar
│   │       │   ├── Success Card
│   │       │   └── Tip Card
│   │       │
│   │       ├── DragStep
│   │       │   ├── Header (title + hint)
│   │       │   ├── Drag Area
│   │       │   │   ├── Draggable Card
│   │       │   │   └── Target Zone
│   │       │   ├── Success Card
│   │       │   └── Tip Card
│   │       │
│   │       └── CompletionStep
│   │           ├── Celebration (emoji + title + subtitle)
│   │           ├── Features (3 cards)
│   │           ├── Start Button
│   │           └── Footer
│   │
│   └── Footer
│       └── Dots (Step Indicators)
```

## 🔧 工具函数

```
animations.ts
├── createPulseAnimation()      → 脉冲效果
├── createBounceAnimation()     → 弹跳效果
├── createSlideInAnimation()    → 滑入效果
├── createFadeInAnimation()     → 淡入效果
├── createRippleAnimation()     → 涟漪效果
├── createShakeAnimation()      → 抖动效果
└── createProgressAnimation()   → 进度效果
```

## 💾 状态管理

```
useOnboardingStore (Zustand)
├── State
│   ├── currentStep: number
│   ├── completedSteps: string[]
│   ├── isCompleted: boolean
│   └── interactionProgress: number
│
└── Actions
    ├── nextStep()
    ├── prevStep()
    ├── completeStep(stepId)
    ├── setInteractionProgress(progress)
    ├── skipOnboarding()
    └── resetOnboarding()
```

## 🎯 情绪色映射

```
MoodColors (from theme.ts)
├── happy: #FFE0B2       → Step 2 (滑动)
├── calm: #C8E6C9        → Step 2, 4 (滑动, 拖动)
├── healing: #E1BEE7     → Step 2, 3 (滑动, 长按)
├── surprised: #FFF9C4   → Step 1, 5 (欢迎, 完成)
├── irritated: #FFCDD2   → (未使用)
├── sad: #BBDEFB         → (未使用)
├── tired: #D7CCC8       → (未使用)
└── normal: #F5F5F5      → (未使用)
```

## 📱 屏幕流转

```
┌──────────────┐
│ Splash Screen│
└──────┬───────┘
       │
       ↓
┌──────────────┐
│ Check Store  │
└──────┬───────┘
       │
   ┌───┴───┐
   │       │
  已完成  未完成
   │       │
   ↓       ↓
┌─────┐ ┌──────────────┐
│Tabs │ │ Onboarding   │
│     │ │              │
│记录 │ │ Step 1 → 2   │
│日记 │ │   ↓     ↓    │
│氛围 │ │ Step 3 → 4   │
│我的 │ │   ↓     ↓    │
└─────┘ │   Step 5     │
        └──────┬───────┘
               │
               ↓
        ┌──────────────┐
        │ Save & Jump  │
        └──────┬───────┘
               │
               ↓
        ┌──────────────┐
        │  Main Tabs   │
        └──────────────┘
```

## 🚀 性能优化

```
优化策略
├── 动画
│   ├── useNativeDriver: true
│   ├── 避免布局属性动画
│   └── 使用 transform 和 opacity
│
├── 状态
│   ├── Zustand (轻量级)
│   ├── 选择性订阅
│   └── 持久化异步加载
│
├── 组件
│   ├── 懒加载步骤组件
│   ├── 避免不必要的重渲染
│   └── 及时清理动画资源
│
└── 存储
    ├── AsyncStorage 批量操作
    ├── 最小化存储数据
    └── 错误处理和降级
```

## 📊 数据统计点

```
可追踪的用户行为
├── onboarding_started
├── step_completed (step_id, duration)
├── step_skipped (step_id)
├── interaction_attempted (type, success)
├── onboarding_completed (total_duration)
└── onboarding_abandoned (last_step)
```

---

更新时间：2025-11-22
作者：Kiro AI Assistant
