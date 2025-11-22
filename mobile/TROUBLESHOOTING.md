# Shadow-Time Mobile 故障排除指南

## 常见运行错误及解决方案

### 错误 1: "Unable to resolve module"

**症状**: 
```
Error: Unable to resolve module @/components/...
```

**解决方案**:
1. 清除 Metro bundler 缓存：
```bash
npm start -- --clear
```

2. 重新安装依赖：
```bash
rm -rf node_modules
npm install
```

3. 重启开发服务器：
```bash
npm run dev
```

### 错误 2: "Element type is invalid"

**症状**:
```
Error: Element type is invalid: expected a string or a class/function
```

**可能原因**: 组件导入路径错误或组件未正确导出

**解决方案**:
1. 检查导入语句是否正确
2. 确认组件是否正确导出
3. 清除缓存并重启

### 错误 3: TypeScript 类型错误

**症状**:
```
Type 'X' is not assignable to type 'Y'
```

**解决方案**:
1. 重启 TypeScript 服务器（VS Code）:
   - `Cmd/Ctrl + Shift + P`
   - 输入 "TypeScript: Restart TS Server"

2. 检查 `tsconfig.json` 配置

3. 确保所有依赖都已安装

### 错误 4: "Invariant Violation: requireNativeComponent"

**症状**:
```
Invariant Violation: requireNativeComponent: "RNSScreen" was not found
```

**解决方案**:
1. 重新构建原生代码（iOS）:
```bash
cd ios
pod install
cd ..
npm run ios
```

2. 重新构建原生代码（Android）:
```bash
npm run android
```

### 错误 5: Metro bundler 端口被占用

**症状**:
```
Error: listen EADDRINUSE: address already in use :::8081
```

**解决方案**:
1. 杀死占用端口的进程：

**macOS/Linux**:
```bash
lsof -ti:8081 | xargs kill -9
```

**Windows**:
```bash
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

2. 或使用不同端口：
```bash
npm start -- --port 8082
```

### 错误 6: 模拟器/设备连接问题

**iOS 模拟器**:
1. 确保 Xcode 已安装
2. 打开 Xcode 并接受许可协议
3. 运行 `xcode-select --install`

**Android 模拟器**:
1. 确保 Android Studio 已安装
2. 配置 ANDROID_HOME 环境变量
3. 启动 AVD（Android Virtual Device）

### 错误 7: "Cannot find module 'react-native'"

**解决方案**:
```bash
npm install react-native
```

如果问题持续，删除 node_modules 并重新安装：
```bash
rm -rf node_modules package-lock.json
npm install
```

## 性能问题

### 应用启动慢

**解决方案**:
1. 使用生产构建测试性能
2. 检查是否有大量的 console.log
3. 优化图片资源大小

### 动画卡顿

**解决方案**:
1. 确保使用 `useNativeDriver: true`
2. 避免在动画期间进行复杂计算
3. 使用 React.memo 优化组件渲染

### 内存泄漏

**解决方案**:
1. 检查是否正确清理定时器和监听器
2. 使用 useEffect 的清理函数
3. 避免在组件卸载后更新状态

## 开发工具

### React DevTools

安装并使用 React DevTools 调试组件：
```bash
npm install -g react-devtools
react-devtools
```

### Flipper

使用 Flipper 进行高级调试：
1. 下载 [Flipper](https://fbflipper.com/)
2. 启动 Flipper
3. 运行应用，Flipper 会自动连接

### 日志查看

**查看所有日志**:
```bash
npm start
```

**仅查看错误**:
```bash
npm start 2>&1 | grep -i error
```

## 特定功能问题

### 相机功能不工作

**检查清单**:
1. 确保已安装 `expo-camera`
2. 检查权限配置（app.json）
3. 在真机上测试（模拟器可能不支持）

### 位置服务不工作

**检查清单**:
1. 确保已安装 `expo-location`
2. 请求位置权限
3. 在真机上测试

### 语音录制不工作

**检查清单**:
1. 确保已安装 `expo-av`
2. 请求麦克风权限
3. 在真机上测试

## 构建问题

### iOS 构建失败

**常见原因**:
1. CocoaPods 版本问题
2. Xcode 版本不兼容
3. 证书配置问题

**解决方案**:
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Android 构建失败

**常见原因**:
1. Gradle 版本问题
2. SDK 版本不匹配
3. 内存不足

**解决方案**:
```bash
cd android
./gradlew clean
cd ..
npm run android
```

## 获取帮助

如果以上方案都无法解决问题：

1. **查看日志**: 仔细阅读完整的错误信息
2. **搜索问题**: 在 GitHub Issues 或 Stack Overflow 搜索类似问题
3. **查看文档**: 
   - [Expo 文档](https://docs.expo.dev/)
   - [React Native 文档](https://reactnative.dev/)
4. **提交 Issue**: 在项目仓库提交详细的问题报告

## 调试技巧

### 1. 使用 console.log

在关键位置添加日志：
```typescript
console.log('组件渲染:', { props, state });
```

### 2. 使用 React DevTools

检查组件树和 props/state

### 3. 使用断点调试

在 Chrome DevTools 中设置断点

### 4. 检查网络请求

使用 Flipper 或 Chrome DevTools 查看网络请求

### 5. 性能分析

使用 React Profiler 分析渲染性能：
```typescript
import { Profiler } from 'react';

<Profiler id="MyComponent" onRender={callback}>
  <MyComponent />
</Profiler>
```

## 预防措施

1. **定期更新依赖**: 保持依赖包最新
2. **代码审查**: 在合并前审查代码
3. **自动化测试**: 编写单元测试和集成测试
4. **错误边界**: 使用 Error Boundary 捕获错误
5. **日志记录**: 实现完善的日志系统

---

如果遇到本文档未涵盖的问题，请查看项目文档或联系开发团队。
