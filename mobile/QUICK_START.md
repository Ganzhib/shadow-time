# Shadow-Time Mobile 快速启动指南

## 运行应用

### 1. 安装依赖（如果还没安装）
```bash
cd mobile
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 在设备/模拟器上运行

#### iOS (需要 Mac)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Web 浏览器
```bash
npm run web
```

## 常见问题

### 问题 1: Metro bundler 缓存问题
如果遇到模块找不到的错误，尝试清除缓存：
```bash
npm start -- --clear
```

### 问题 2: TypeScript 错误
重启 TypeScript 服务器：
- VS Code: `Cmd/Ctrl + Shift + P` -> "TypeScript: Restart TS Server"

### 问题 3: 依赖问题
重新安装依赖：
```bash
rm -rf node_modules
npm install
```

## 项目结构

```
mobile/
├── app/(tabs)/          # 4 个主要 Tab 页面
│   ├── record.tsx       # 记录 Tab
│   ├── my-diary.tsx     # 我的日记 Tab
│   ├── atmosphere.tsx   # 氛围馆 Tab
│   └── profile.tsx      # 我的 Tab
├── features/            # 功能模块
│   ├── record/          # 记录功能（3种模式）
│   ├── diary/           # 日记功能
│   ├── atmosphere/      # 氛围馆功能
│   └── profile/         # 个人资料功能
├── components/          # 通用组件
│   └── ui/              # UI 组件库
├── constants/           # 常量和配置
│   ├── theme.ts         # 设计系统
│   └── mockData.ts      # 模拟数据
└── utils/               # 工具函数
    └── animations.ts    # 动画工具
```

## 功能概览

### 记录 Tab
- ✅ 文字速记模式
- ✅ 图文组合模式
- ✅ 语音日记模式
- ✅ 情绪标签选择
- ✅ 场景标签
- ✅ 自动保存草稿

### 我的日记 Tab
- ✅ 时间轴视图
- ✅ 日历视图（开发中）
- ✅ 情绪筛选
- ✅ 场景筛选
- ✅ 关键词搜索

### 氛围馆 Tab
- ✅ 日记模板
- ✅ 氛围素材（贴纸）
- ✅ 公开日记

### 我的 Tab
- ✅ 个人资料
- ✅ 情绪统计
- ✅ 记录频率
- ✅ 关键词云
- ✅ 设置选项

## 下一步开发

### 高优先级
1. 实现相机和相册功能
2. 集成语音录制和转写
3. 添加位置服务
4. 集成天气 API
5. 实现本地存储

### 中优先级
1. 完善日历视图
2. 实现搜索功能
3. 添加数据统计图表
4. 扩展模板系统
5. 增加更多素材

## 技术栈

- **框架**: React Native 0.81.5
- **路由**: Expo Router 6.0.15
- **语言**: TypeScript 5.9.2
- **包管理**: npm
- **开发工具**: Expo 54.0.24

## 相关文档

- [UI 逻辑更新文档](./UI_LOGIC_UPDATE.md)
- [设计系统文档](./constants/DESIGN_SYSTEM.md)
- [设计更新总结](./DESIGN_UPDATE_SUMMARY.md)

## 调试技巧

### 查看日志
开发服务器会显示所有 console.log 输出

### React DevTools
```bash
npm install -g react-devtools
react-devtools
```

### 性能监控
在应用中按 `Cmd/Ctrl + M` 打开开发菜单，选择 "Show Perf Monitor"

## 需要帮助？

查看 [Expo 文档](https://docs.expo.dev/) 获取更多信息。
