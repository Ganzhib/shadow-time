# 导览系统安装指南

## 📦 安装依赖

新的导览系统需要以下额外依赖：

```bash
cd mobile

# 安装 Zustand（状态管理）
npm install zustand

# 安装 AsyncStorage（持久化存储）
npm install @react-native-async-storage/async-storage
```

## ✅ 验证安装

安装完成后，package.json 应该包含：

```json
{
  "dependencies": {
    "zustand": "^4.x",
    "@react-native-async-storage/async-storage": "^1.x"
  }
}
```

## 🚀 启动应用

```bash
# 清理缓存（推荐）
npm start -- --clear

# 或者直接启动
npm run dev
```

## 📱 测试导览

1. 首次启动应用会自动进入导览流程
2. 按照提示完成 5 个交互步骤
3. 完成后会自动跳转到主应用

## 🔄 重新观看导览

如果需要重新观看导览，可以：

1. **方法一**：清除应用数据
   ```bash
   # iOS
   在模拟器中长按应用图标 → 删除应用 → 重新安装
   
   # Android
   设置 → 应用 → Shadow Time → 清除数据
   ```

2. **方法二**：在代码中重置（开发用）
   ```tsx
   import { useOnboardingStore } from '@/features/onboarding';
   
   // 在任意组件中调用
   const { resetOnboarding } = useOnboardingStore();
   resetOnboarding();
   ```

## 🐛 常见问题

### 问题 1: Zustand 导入错误
```
Error: Cannot find module 'zustand'
```

**解决方案**：
```bash
npm install zustand
npm start -- --clear
```

### 问题 2: AsyncStorage 错误
```
Error: @react-native-async-storage/async-storage is not installed
```

**解决方案**：
```bash
npm install @react-native-async-storage/async-storage
# iOS 需要额外执行
cd ios && pod install && cd ..
```

### 问题 3: 动画卡顿

**原因**：可能是开发模式下的性能问题

**解决方案**：
- 使用生产模式构建测试
- 确保所有动画都使用了 `useNativeDriver: true`

### 问题 4: 导览不显示

**检查清单**：
1. 确认 `app/index.tsx` 已更新为新的导览系统
2. 检查 AsyncStorage 是否正确安装
3. 查看控制台是否有错误信息

## 📝 开发建议

### 调试导览状态

```tsx
import { useOnboardingStore } from '@/features/onboarding';

function DebugPanel() {
  const store = useOnboardingStore();
  
  console.log('Current Step:', store.currentStep);
  console.log('Completed Steps:', store.completedSteps);
  console.log('Is Completed:', store.isCompleted);
  
  return null;
}
```

### 跳过导览（开发用）

在 `app/index.tsx` 中临时添加：

```tsx
export default function OnboardingScreen() {
  const router = useRouter();
  
  // 开发时直接跳过
  useEffect(() => {
    router.replace('/(tabs)/record');
  }, []);
  
  return null;
}
```

## 🎉 完成

安装完成后，你就可以体验全新的交互式导览系统了！

如有问题，请查看：
- [导览系统 README](./features/onboarding/README.md)
- [重新设计总结](./ONBOARDING_REDESIGN_SUMMARY.md)

---

更新时间：2025-11-22
