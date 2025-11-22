# Shadow-Time Web 端重新设计方案

## 🎯 定位

**Web 端 = 数据管理和分析中心**

Mobile 端专注于**轻量记录**，Web 端专注于**深度整理和洞察**。

## 📊 核心功能

### 1. 数据仪表板（Dashboard）
**路由**: `/`

**功能**:
- 📈 情绪趋势分析（周/月/年）
- 📊 记录统计概览
- 🔥 活跃度热力图
- 💡 AI 洞察摘要
- ⚡ 快速操作入口

**特色**:
- 大屏可视化图表
- 实时数据同步
- 自定义仪表板布局

### 2. 日记管理中心（Diary Manager）
**路由**: `/diary`

**功能**:
- 📝 批量编辑和整理
- 🏷️ 标签管理系统
- 📁 合集创建和管理
- 🔍 高级搜索和筛选
- 📤 导出功能（PDF/Markdown/JSON）

**特色**:
- 表格视图 + 卡片视图切换
- 拖拽排序
- 批量操作（标签、删除、归档）

### 3. 时间线分析（Timeline Analytics）
**路由**: `/timeline`

**功能**:
- 📅 日历热力图
- ⏰ 时间分布分析
- 🎭 情绪波动曲线
- 📍 地点足迹地图
- 🌤️ 天气关联分析

**特色**:
- 交互式时间轴
- 多维度筛选
- 时间段对比

### 4. 记忆图谱（Memory Map）
**路由**: `/memory-map`

**功能**:
- 🕸️ 关系网络图
- ☁️ 关键词云
- 🎨 情绪分布饼图
- 📊 场景统计柱状图
- 🔗 关联发现

**特色**:
- 3D 可视化
- 智能推荐
- 导出分享

### 5. 设置和同步（Settings & Sync）
**路由**: `/settings`

**功能**:
- ☁️ 云同步管理
- 🔐 隐私和安全
- 🎨 主题定制
- 📱 设备管理
- 💾 数据备份和恢复

## 🎨 设计系统

### 配色方案（与 Mobile 一致）

```typescript
// 主色调
primary: '#B3C6E7'  // 雾霾蓝

// 情绪色
MoodColors = {
  happy: '#FFE0B2',      // 开心：浅橙
  calm: '#C8E6C9',       // 平静：浅绿
  healing: '#E1BEE7',    // 治愈：浅紫
  irritated: '#FFCDD2',  // 烦躁：浅红
  sad: '#BBDEFB',        // 难过：浅灰蓝
  tired: '#D7CCC8',      // 疲惫：浅棕
  surprised: '#FFF9C4',  // 惊喜：浅黄
  normal: '#F5F5F5',     // 普通：浅灰
}

// 中性色
NeutralColors = {
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  darkGray: '#616161',
  black: '#212121',
}
```

### 布局结构

```
┌─────────────────────────────────────────┐
│  Sidebar Navigation                     │
│  ┌─────┐                               │
│  │ 📊 │ Dashboard                      │
│  │ 📝 │ Diary Manager                  │
│  │ ⏰ │ Timeline                       │
│  │ 🗺️ │ Memory Map                     │
│  │ ⚙️ │ Settings                       │
│  └─────┘                               │
│                                         │
│  Main Content Area                     │
│  ┌───────────────────────────────────┐ │
│  │                                   │ │
│  │   Dynamic Content                 │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## 🔄 与 Mobile 的协同

### Mobile → Web
- 📱 移动端记录数据
- ☁️ 自动同步到云端
- 💻 Web 端实时更新

### Web → Mobile
- 🏷️ Web 端整理标签
- 📁 创建合集
- 🔄 同步回移动端

## 📁 新的文件结构

```
web/src/
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx              # 数据仪表板
│   │   └── layout.tsx
│   ├── diary/
│   │   ├── page.tsx              # 日记管理
│   │   ├── [id]/page.tsx         # 日记详情
│   │   └── collections/page.tsx  # 合集管理
│   ├── timeline/
│   │   ├── page.tsx              # 时间线分析
│   │   └── calendar/page.tsx     # 日历视图
│   ├── memory-map/
│   │   ├── page.tsx              # 记忆图谱
│   │   └── insights/page.tsx     # AI 洞察
│   └── settings/
│       ├── page.tsx              # 设置中心
│       ├── sync/page.tsx         # 同步管理
│       └── privacy/page.tsx      # 隐私设置
├── features/
│   ├── dashboard/
│   │   ├── EmotionTrendChart.tsx
│   │   ├── ActivityHeatmap.tsx
│   │   ├── QuickStats.tsx
│   │   └── AIInsights.tsx
│   ├── diary-manager/
│   │   ├── DiaryTable.tsx
│   │   ├── DiaryCard.tsx
│   │   ├── BatchActions.tsx
│   │   ├── TagManager.tsx
│   │   └── CollectionEditor.tsx
│   ├── timeline/
│   │   ├── TimelineChart.tsx
│   │   ├── CalendarHeatmap.tsx
│   │   ├── MoodCurve.tsx
│   │   └── LocationMap.tsx
│   ├── memory-map/
│   │   ├── NetworkGraph.tsx
│   │   ├── KeywordCloud.tsx
│   │   ├── MoodDistribution.tsx
│   │   └── SceneStats.tsx
│   └── shared/
│       ├── Sidebar.tsx
│       ├── Header.tsx
│       ├── MoodBadge.tsx
│       └── DateRangePicker.tsx
├── components/
│   └── ui/
│       ├── Card.tsx
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Modal.tsx
│       └── Table.tsx
├── constants/
│   ├── theme.ts                  # 与 Mobile 一致
│   ├── mockData.ts               # 与 Mobile 一致
│   └── chartConfig.ts            # 图表配置
├── hooks/
│   ├── useDiaryData.ts
│   ├── useTimelineData.ts
│   ├── useSync.ts
│   └── useAnalytics.ts
└── utils/
    ├── dataProcessing.ts
    ├── export.ts
    └── sync.ts
```

## 🎯 核心差异化功能

### 1. 批量操作
- 多选日记
- 批量添加标签
- 批量导出
- 批量归档/删除

### 2. 高级筛选
- 多条件组合筛选
- 保存筛选方案
- 智能筛选建议

### 3. 数据可视化
- ECharts 图表库
- D3.js 自定义图表
- 交互式探索

### 4. 导出功能
- PDF 报告
- Markdown 文档
- JSON 数据
- 图片拼图

### 5. AI 分析
- 情绪趋势预测
- 关键词提取
- 关联发现
- 个性化建议

## 🚀 实施计划

### Phase 1: 基础架构（Week 1）
- [ ] 创建新的路由结构
- [ ] 实现侧边栏导航
- [ ] 统一主题系统
- [ ] 数据模型同步

### Phase 2: 核心功能（Week 2-3）
- [ ] 数据仪表板
- [ ] 日记管理中心
- [ ] 时间线分析
- [ ] 记忆图谱

### Phase 3: 高级功能（Week 4）
- [ ] 批量操作
- [ ] 高级筛选
- [ ] 导出功能
- [ ] AI 分析

### Phase 4: 优化和测试（Week 5）
- [ ] 性能优化
- [ ] 响应式适配
- [ ] 用户测试
- [ ] Bug 修复

## 📊 技术栈

- **框架**: Next.js 14
- **UI**: Tailwind CSS + Shadcn UI
- **图表**: ECharts + D3.js
- **状态**: Zustand
- **数据**: React Query
- **动画**: Framer Motion

---

更新时间：2025-11-22
作者：Kiro AI Assistant
