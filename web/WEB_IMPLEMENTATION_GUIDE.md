# Shadow-Time Web 端实施指南

## ✅ 已完成

### 1. 基础架构
- ✅ 统一主题系统 (`src/constants/theme.ts`)
- ✅ 侧边栏导航 (`src/components/layout/Sidebar.tsx`)
- ✅ 主布局组件 (`src/components/layout/MainLayout.tsx`)
- ✅ 重新设计主页为数据仪表板

### 2. 设计系统
- ✅ 与 Mobile 端保持一致的配色
- ✅ 情绪色系统（8种情绪）
- ✅ 中性色系统
- ✅ 文字层级定义

## 🚧 待实施组件

### Dashboard 组件

```tsx
// src/features/dashboard/EmotionTrendChart.tsx
export function EmotionTrendChart() {
  // 使用 ECharts 显示情绪趋势折线图
  // 数据：过去30天的情绪评分
  // 交互：hover 显示详情，点击查看当天日记
}

// src/features/dashboard/ActivityHeatmap.tsx
export function ActivityHeatmap() {
  // 使用 D3.js 或 ECharts 显示活跃度热力图
  // 数据：每天的记录次数
  // 样式：类似 GitHub 贡献图
}

// src/features/dashboard/QuickActions.tsx
export function QuickActions() {
  // 快速操作按钮组
  // - 批量导出
  // - 数据备份
  // - 同步状态
  // - 创建合集
}

// src/features/dashboard/RecentDiaries.tsx
export function RecentDiaries() {
  // 最近的日记列表
  // 显示：标题、情绪、时间、预览
  // 交互：点击查看详情
}

// src/features/dashboard/AIInsights.tsx
export function AIInsights() {
  // AI 生成的洞察
  // - 情绪趋势分析
  // - 关键词提取
  // - 个性化建议
}
```

### Diary Manager 组件

```tsx
// src/features/diary-manager/DiaryTable.tsx
export function DiaryTable() {
  // 表格视图
  // 列：日期、标题、情绪、场景、操作
  // 功能：排序、筛选、多选
}

// src/features/diary-manager/DiaryCard.tsx
export function DiaryCard() {
  // 卡片视图
  // 显示：情绪色背景、标题、预览、标签
  // 交互：hover 显示更多信息
}

// src/features/diary-manager/BatchActions.tsx
export function BatchActions() {
  // 批量操作工具栏
  // 功能：批量标签、删除、导出、归档
}

// src/features/diary-manager/TagManager.tsx
export function TagManager() {
  // 标签管理器
  // 功能：创建、编辑、删除、合并标签
}

// src/features/diary-manager/CollectionEditor.tsx
export function CollectionEditor() {
  // 合集编辑器
  // 功能：创建合集、添加日记、排序
}
```

### Timeline 组件

```tsx
// src/features/timeline/TimelineChart.tsx
export function TimelineChart() {
  // 交互式时间轴
  // 显示：按时间排列的日记
  // 交互：缩放、拖拽、筛选
}

// src/features/timeline/CalendarHeatmap.tsx
export function CalendarHeatmap() {
  // 日历热力图
  // 显示：每天的记录数量和情绪
  // 交互：点击查看当天日记
}

// src/features/timeline/MoodCurve.tsx
export function MoodCurve() {
  // 情绪波动曲线
  // 显示：情绪评分随时间变化
  // 交互：选择时间范围
}

// src/features/timeline/LocationMap.tsx
export function LocationMap() {
  // 地点足迹地图
  // 显示：记录的地理位置
  // 交互：点击查看该地点的日记
}
```

### Memory Map 组件

```tsx
// src/features/memory-map/NetworkGraph.tsx
export function NetworkGraph() {
  // 关系网络图
  // 显示：人物、地点、事件的关联
  // 交互：拖拽节点、缩放、筛选
}

// src/features/memory-map/KeywordCloud.tsx
export function KeywordCloud() {
  // 关键词云
  // 显示：高频词汇
  // 交互：点击查看相关日记
}

// src/features/memory-map/MoodDistribution.tsx
export function MoodDistribution() {
  // 情绪分布饼图
  // 显示：各情绪占比
  // 交互：点击查看该情绪的日记
}

// src/features/memory-map/SceneStats.tsx
export function SceneStats() {
  // 场景统计柱状图
  // 显示：各场景的记录次数
  // 交互：点击查看该场景的日记
}
```

## 📁 完整文件结构

```
web/src/
├── app/
│   ├── layout.tsx                    # 根布局
│   ├── page.tsx                      # ✅ 数据仪表板
│   ├── diary/
│   │   ├── page.tsx                  # 日记管理主页
│   │   ├── [id]/page.tsx             # 日记详情
│   │   └── collections/
│   │       ├── page.tsx              # 合集列表
│   │       └── [id]/page.tsx         # 合集详情
│   ├── timeline/
│   │   ├── page.tsx                  # 时间线主页
│   │   └── calendar/page.tsx         # 日历视图
│   ├── memory-map/
│   │   ├── page.tsx                  # 记忆图谱主页
│   │   └── insights/page.tsx         # AI 洞察
│   └── settings/
│       ├── page.tsx                  # 设置主页
│       ├── sync/page.tsx             # 同步管理
│       └── privacy/page.tsx          # 隐私设置
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx               # ✅ 侧边栏
│   │   ├── MainLayout.tsx            # ✅ 主布局
│   │   └── Header.tsx                # 顶部栏
│   └── ui/
│       ├── Card.tsx                  # 卡片组件
│       ├── Button.tsx                # 按钮组件
│       ├── Input.tsx                 # 输入框
│       ├── Select.tsx                # 选择器
│       ├── Modal.tsx                 # 模态框
│       ├── Table.tsx                 # 表格
│       └── MoodBadge.tsx             # 情绪徽章
│
├── features/
│   ├── dashboard/
│   │   ├── DashboardStats.tsx        # ✅ 统计卡片
│   │   ├── EmotionTrendChart.tsx     # 情绪趋势图
│   │   ├── ActivityHeatmap.tsx       # 活跃度热力图
│   │   ├── QuickActions.tsx          # 快速操作
│   │   ├── RecentDiaries.tsx         # 最近日记
│   │   └── AIInsights.tsx            # AI 洞察
│   ├── diary-manager/
│   │   ├── DiaryTable.tsx            # 表格视图
│   │   ├── DiaryCard.tsx             # 卡片视图
│   │   ├── BatchActions.tsx          # 批量操作
│   │   ├── TagManager.tsx            # 标签管理
│   │   └── CollectionEditor.tsx      # 合集编辑
│   ├── timeline/
│   │   ├── TimelineChart.tsx         # 时间轴图表
│   │   ├── CalendarHeatmap.tsx       # 日历热力图
│   │   ├── MoodCurve.tsx             # 情绪曲线
│   │   └── LocationMap.tsx           # 地点地图
│   ├── memory-map/
│   │   ├── NetworkGraph.tsx          # 网络图
│   │   ├── KeywordCloud.tsx          # 关键词云
│   │   ├── MoodDistribution.tsx      # 情绪分布
│   │   └── SceneStats.tsx            # 场景统计
│   └── onboarding/                   # ✅ 导览系统
│
├── constants/
│   ├── theme.ts                      # ✅ 主题配置
│   ├── mockData.ts                   # 模拟数据
│   └── chartConfig.ts                # 图表配置
│
├── hooks/
│   ├── useDiaryData.ts               # 日记数据
│   ├── useTimelineData.ts            # 时间线数据
│   ├── useSync.ts                    # 同步管理
│   └── useAnalytics.ts               # 分析数据
│
└── utils/
    ├── dataProcessing.ts             # 数据处理
    ├── export.ts                     # 导出功能
    └── sync.ts                       # 同步工具
```

## 🎨 设计规范

### 配色使用

```tsx
import { MoodColors, NeutralColors, primaryColor } from "@/constants/theme";

// 情绪色背景
<div style={{ backgroundColor: MoodColors.happy }}>

// 主色调
<button style={{ backgroundColor: primaryColor }}>

// 中性色
<p style={{ color: NeutralColors.darkGray }}>
```

### 组件样式

```tsx
// 卡片
className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"

// 按钮
className="rounded-full bg-brand-light px-6 py-3 font-semibold text-slate-900"

// 输入框
className="rounded-xl border border-white/10 bg-white/5 px-4 py-2"
```

### 动画

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

## 📊 图表配置

### ECharts 示例

```tsx
import ReactECharts from "echarts-for-react";
import { MoodColors } from "@/constants/theme";

const option = {
  color: Object.values(MoodColors),
  backgroundColor: "transparent",
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "category",
    data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    axisLine: { lineStyle: { color: "#ffffff20" } },
    axisLabel: { color: "#ffffff60" },
  },
  yAxis: {
    type: "value",
    axisLine: { lineStyle: { color: "#ffffff20" } },
    axisLabel: { color: "#ffffff60" },
    splitLine: { lineStyle: { color: "#ffffff10" } },
  },
  series: [
    {
      data: [7.2, 6.8, 7.5, 8.1, 7.9, 8.3, 7.6],
      type: "line",
      smooth: true,
      areaStyle: { opacity: 0.3 },
    },
  ],
};

<ReactECharts option={option} style={{ height: "300px" }} />;
```

## 🔄 数据流

```
Mobile App
    ↓
  Cloud Sync
    ↓
Web Dashboard
    ↓
Data Processing
    ↓
Visualization
```

## 🚀 下一步

1. **完成 Dashboard 组件**
   - EmotionTrendChart
   - ActivityHeatmap
   - QuickActions
   - RecentDiaries
   - AIInsights

2. **创建 Diary Manager 页面**
   - 表格视图
   - 卡片视图
   - 批量操作
   - 标签管理

3. **实现 Timeline 分析**
   - 时间轴图表
   - 日历热力图
   - 情绪曲线

4. **构建 Memory Map**
   - 网络图
   - 关键词云
   - 统计图表

5. **添加 Settings 页面**
   - 同步管理
   - 隐私设置
   - 主题切换

## 📝 开发建议

1. **组件优先级**
   - 先完成核心可视化组件
   - 再实现交互功能
   - 最后优化性能

2. **数据处理**
   - 使用 React Query 管理数据
   - 实现乐观更新
   - 添加错误处理

3. **性能优化**
   - 图表懒加载
   - 虚拟滚动
   - 数据分页

4. **测试**
   - 单元测试
   - 集成测试
   - E2E 测试

---

更新时间：2025-11-22
作者：Kiro AI Assistant
