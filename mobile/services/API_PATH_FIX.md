# API 路径前缀修复

## 问题描述

时间轴和日历无法请求到数据，经检查发现所有 API 模块的端点路径都缺少 `/api` 前缀。

## 根本原因

在之前的任务实现中，虽然 Auth 和 Record API 已经正确添加了 `/api` 前缀，但其他 API 模块（Diary、Analytics、Theme、Weather、Atmosphere）的端点路径仍然缺少这个前缀。

根据后端 API 文档和设计要求，所有端点都应该使用 `/api/<module>/*` 的路径格式。

## 修复内容

### 1. Diary API (`mobile/services/api/diary.ts`)

修复了所有端点路径：

| 功能 | 修复前 | 修复后 |
|------|--------|--------|
| 列表 | `/diaries` | `/api/diaries` |
| 时间轴 | `/diaries/timeline` | `/api/diaries/timeline` |
| 日历 | `/diaries/calendar` | `/api/diaries/calendar` |
| 详情 | `/diaries/:id` | `/api/diaries/:id` |
| 创建 | `/diaries` | `/api/diaries` |
| 更新 | `/diaries/:id` | `/api/diaries/:id` |
| 删除 | `/diaries/:id` | `/api/diaries/:id` |
| 公开日记 | `/diaries/public` | `/api/diaries/public` |

### 2. Analytics API (`mobile/services/api/analytics.ts`)

修复了所有端点路径：

| 功能 | 修复前 | 修复后 |
|------|--------|--------|
| 情绪分布 | `/analytics/mood-distribution` | `/api/analytics/mood-distribution` |
| 记录频率 | `/analytics/record-frequency` | `/api/analytics/record-frequency` |
| 关键词 | `/analytics/keywords` | `/api/analytics/keywords` |
| 统计摘要 | `/analytics/statistics` | `/api/analytics/statistics` |
| 情绪趋势 | `/analytics/mood-trends` | `/api/analytics/mood-trends` |
| 活动热力图 | `/analytics/activity-heatmap` | `/api/analytics/activity-heatmap` |
| AI 洞察 | `/analytics/insights` | `/api/analytics/insights` |

### 3. Theme API (`mobile/services/api/theme.ts`)

修复了所有端点路径：

| 功能 | 修复前 | 修复后 |
|------|--------|--------|
| 主题列表 | `/theme` | `/api/themes` |
| 主题详情 | `/theme/:id` | `/api/themes/:id` |
| 应用主题 | `/theme/apply` | `/api/themes/apply` |
| 用户主题 | `/theme/user/:userId` | `/api/themes/user` |

**额外修复：**
- `getUserTheme()` 函数不再需要 `userId` 参数，改为从请求头的认证信息中获取

### 4. Weather API (`mobile/services/api/weather.ts`)

修复了端点路径：

| 功能 | 修复前 | 修复后 |
|------|--------|--------|
| 当前天气 | `/weather/current` | `/api/weather/current` |

### 5. Atmosphere API (`mobile/services/api/atmosphere.ts`)

修复了所有端点路径：

| 功能 | 修复前 | 修复后 |
|------|--------|--------|
| 模板列表 | `/atmosphere/templates` | `/api/atmosphere/templates` |
| 模板详情 | `/atmosphere/templates/:id` | `/api/atmosphere/templates/:id` |
| 贴纸列表 | `/atmosphere/stickers` | `/api/atmosphere/stickers` |
| 贴纸分类 | `/atmosphere/stickers/categories` | `/api/atmosphere/stickers/categories` |
| 公开日记 | `/atmosphere/public-diaries` | `/api/atmosphere/public-diaries` |
| 点赞日记 | `/atmosphere/public-diaries/:id/like` | `/api/atmosphere/public-diaries/:id/like` |

## 验证

所有修复后的文件都通过了 TypeScript 类型检查，没有诊断错误。

## 影响范围

此修复影响以下功能：

✅ **日记功能**
- 日记列表加载
- 时间轴视图
- 日历视图
- 日记详情查看
- 日记创建/编辑/删除

✅ **数据分析功能**
- 情绪分布图表
- 记录频率统计
- 关键词云
- 统计摘要
- 情绪趋势
- 活动热力图
- AI 洞察

✅ **主题功能**
- 主题列表浏览
- 主题详情查看
- 主题应用
- 用户当前主题获取

✅ **天气功能**
- 当前天气获取

✅ **氛围功能**
- 模板浏览和使用
- 贴纸浏览和使用
- 公开日记浏览
- 日记点赞

## 测试建议

修复后，建议测试以下场景：

1. **时间轴和日历**：确认可以正常加载数据
2. **日记列表**：确认分页和筛选功能正常
3. **数据分析**：确认各种图表和统计数据正常显示
4. **主题切换**：确认可以正常浏览和应用主题
5. **天气显示**：确认创建记录时可以获取天气信息
6. **模板和贴纸**：确认可以正常浏览和使用

## 相关文件

- `mobile/services/api/diary.ts` - 日记 API
- `mobile/services/api/analytics.ts` - 分析 API
- `mobile/services/api/theme.ts` - 主题 API
- `mobile/services/api/weather.ts` - 天气 API
- `mobile/services/api/atmosphere.ts` - 氛围 API

## 参考

- 后端 API 文档：`backend/docs/API_REFERENCE_FOR_FRONTEND.md`
- 设计文档：`.kiro/specs/mobile-backend-integration/design.md`
- 需求文档：`.kiro/specs/mobile-backend-integration/requirements.md`
