# Service Layer (服务层)

统一的 API 服务层，提供类型安全的接口封装，支持 Mock 和真实 API 无缝切换。

## 🎯 重要更新

**Record → Diary 自动转换机制已实现！** 

用户创建记录（文字/语音/照片）时，系统会自动创建对应的日记条目。详见：
- 📖 [快速开始指南](./QUICK_START.md) - 5分钟快速理解
- 📚 [完整集成文档](./RECORD_DIARY_INTEGRATION.md) - 详细的技术说明
- 📝 [实现总结](./IMPLEMENTATION_SUMMARY.md) - 实现细节和后续建议

## 特性

- ✅ **双模式支持**: Mock 数据和真实 API 自动切换
- ✅ **类型安全**: 完整的 TypeScript 类型定义
- ✅ **自动认证**: 自动注入 Token 和用户 ID
- ✅ **统一错误处理**: 标准化的错误格式
- ✅ **模块化设计**: 按功能模块组织（Auth, Diary, Record 等）
- ✅ **环境配置**: 支持全局和模块级别的配置
- ✨ **Record-Diary 集成**: 记录自动转换为日记

## 快速开始

### 基础使用

```typescript
import api from '@/services';

// 所有 API 调用都通过统一的 api 对象
const diaries = await api.diary.list({ page: 1, pageSize: 20 });
const user = await api.auth.login({ email: 'user@example.com', password: 'password' });
```

### 环境配置

在 `.env` 文件中配置：

```env
# API 基础 URL
EXPO_PUBLIC_API_URL=http://localhost:4000

# 全局 Mock 模式（默认: true）
EXPO_PUBLIC_USE_MOCK=true

# 模块级别 Mock 配置（可选，覆盖全局设置）
EXPO_PUBLIC_USE_MOCK_AUTH=false
EXPO_PUBLIC_USE_MOCK_DIARY=true
EXPO_PUBLIC_USE_MOCK_RECORD=true
EXPO_PUBLIC_USE_MOCK_ANALYTICS=true
EXPO_PUBLIC_USE_MOCK_THEME=true
EXPO_PUBLIC_USE_MOCK_WEATHER=false
EXPO_PUBLIC_USE_MOCK_ATMOSPHERE=true
```

### 模式切换

服务层会根据环境变量自动选择 Mock 或真实 API：

- **Mock 模式**: 使用本地生成的假数据，无需后端服务
- **真实模式**: 向配置的 API URL 发送 HTTP 请求

模块级别的配置优先级高于全局配置，例如：
- 全局设置 `EXPO_PUBLIC_USE_MOCK=true`
- 但 `EXPO_PUBLIC_USE_MOCK_AUTH=false`
- 结果：Auth 模块使用真实 API，其他模块使用 Mock

## 架构设计

```
mobile/services/
├── index.ts              # 统一入口，模式切换逻辑
├── config.ts             # 环境配置管理
├── base.ts               # 共享工具函数
├── types.ts              # TypeScript 类型定义
├── api/                  # 真实 API 实现
│   ├── index.ts          # HTTP 客户端
│   ├── auth.ts
│   ├── diary.ts
│   ├── record.ts
│   ├── analytics.ts
│   ├── theme.ts
│   ├── weather.ts
│   └── atmosphere.ts
└── mock/                 # Mock 实现
    ├── index.ts          # Mock 聚合器
    ├── auth/
    ├── diary/
    ├── record/
    ├── analytics/
    ├── theme/
    ├── weather/
    └── atmosphere/
```

## HTTP 客户端

真实 API 模式下，所有请求通过统一的 HTTP 客户端处理：

### 自动功能
- ✅ 从 AsyncStorage 读取并注入 `Authorization: Bearer <token>`
- ✅ 自动添加 `x-user-id` 请求头
- ✅ 统一错误处理（包含状态码和响应体）
- ✅ 自动处理 401 认证失败
- ✅ 网络错误的友好提示

### 核心函数
```typescript
// 通用 JSON 请求
request<T>(endpoint: string, options?: RequestOptions): Promise<T>

// 文件上传（FormData）
uploadRequest<T>(endpoint: string, formData: FormData): Promise<T>
```

## API 模块

### 🔐 认证模块 (`authAPI`)

```typescript
// 注册
authAPI.register({ email, password, nickname? })

// 登录
authAPI.login({ email, password })

// 刷新 Token
authAPI.refreshToken(refreshToken)

// 获取个人资料
authAPI.getProfile()

// 更新个人资料
authAPI.updateProfile({ nickname?, avatar?, signature? })

// 登出
authAPI.logout()
```

### 📔 日记模块 (`diaryAPI`)

```typescript
// 列表查询（支持分页、筛选、搜索）
diaryAPI.list({ page?, pageSize?, mood?, scene?, search? })

// 时间线
diaryAPI.timeline({ startDate?, endDate?, mood?, scene? })

// 日历视图
diaryAPI.calendar(year, month)

// 详情
diaryAPI.detail(id)

// 创建
diaryAPI.create({ title, content, mood?, scene?, tags?, attachments?, weather?, visibility? })

// 更新
diaryAPI.update(id, { ... })

// 删除
diaryAPI.delete(id)

// 公开日记列表
diaryAPI.publicDiaries({ page?, pageSize? })
```

### 📝 记录模块 (`recordAPI`)

```typescript
// 创建文本记录
recordAPI.createText({ content, mood, scene?, tags?, isDraft? })

// 创建语音记录
recordAPI.createVoice(audioFile, { mood, scene?, tags?, duration? })

// 创建照片记录
recordAPI.createPhoto(photoFiles[], { content?, mood, scene?, tags? })

// 文件上传
recordAPI.uploadFile(file, bucket?)

// 获取草稿
recordAPI.getDraft()

// 保存草稿
recordAPI.saveDraft({ content, mood?, attachments? })
```

### 📊 分析模块 (`analyticsAPI`)

```typescript
// 心情分布
analyticsAPI.getMoodDistribution()

// 记录频率
analyticsAPI.getRecordFrequency()

// 关键词
analyticsAPI.getKeywords()

// 统计数据
analyticsAPI.getStatistics()

// 心情趋势
analyticsAPI.getMoodTrends({ startDate?, endDate? })

// 活动热力图
analyticsAPI.getActivityHeatmap()

// 洞察分析
analyticsAPI.getInsights()
```

### 🎨 主题模块 (`themeAPI`)

```typescript
// 主题列表
themeAPI.list()

// 主题详情
themeAPI.detail(id)

// 应用主题
themeAPI.apply(themeId)

// 获取用户当前主题
themeAPI.getUserTheme()
```

### 🌤️ 天气模块 (`weatherAPI`)

```typescript
// 获取当前天气
weatherAPI.getCurrent({ location?, latitude?, longitude? })
```

### 🎭 氛围模块 (`atmosphereAPI`)

```typescript
// 获取模板列表
atmosphereAPI.getTemplates(category?)

// 获取模板详情
atmosphereAPI.getTemplateDetail(id)

// 获取贴纸列表
atmosphereAPI.getStickers(category?)

// 获取贴纸分类
atmosphereAPI.getStickerCategories()

// 获取公开日记
atmosphereAPI.getPublicDiaries({ page?, pageSize?, mood?, sortBy? })

// 点赞公开日记
atmosphereAPI.likePublicDiary(id)
```

## 使用示例

### 认证流程

```typescript
import api from '@/services';

// 注册新用户
try {
  const { user, accessToken, refreshToken } = await api.auth.register({
    email: 'user@example.com',
    password: 'password123',
    nickname: 'John'
  });
  console.log('注册成功:', user);
} catch (error) {
  console.error('注册失败:', error.message);
}

// 登录
const { user, accessToken } = await api.auth.login({
  email: 'user@example.com',
  password: 'password123'
});

// 获取个人资料
const profile = await api.auth.getProfile(user.id);

// 更新个人资料
const updatedUser = await api.auth.updateProfile(user.id, {
  nickname: 'New Name',
  signature: '新的个性签名'
});

// 登出
await api.auth.logout();
```

### 日记操作

```typescript
// 创建日记
const diary = await api.diary.create({
  title: '今日心情',
  content: '今天天气真好，心情也很愉快',
  mood: 'joy',
  scene: 'sunrise',
  tags: ['开心', '天气'],
  visibility: 'private',
  weather: {
    temperature: 22,
    condition: '晴',
    location: '杭州'
  }
});

// 获取日记列表（带筛选）
const { items, total, page, pageSize } = await api.diary.list({
  page: 1,
  pageSize: 20,
  mood: 'joy',
  search: '天气'
});

// 获取日历视图
const calendar = await api.diary.calendar(2025, 11);
// 返回: { '2025-11-18': [{ id, title, mood, createdAt }], ... }

// 更新日记
const updated = await api.diary.update(diary.id, {
  title: '更新后的标题',
  content: '更新后的内容'
});

// 删除日记
await api.diary.delete(diary.id);
```

### 记录创建

```typescript
// 创建文本记录
const textRecord = await api.record.createText({
  content: '今天学习了 TypeScript',
  mood: 'focus',
  scene: 'study',
  tags: ['学习', 'TypeScript']
});

// 创建语音记录（带文件上传）
const audioFile = new File([audioBlob], 'voice.m4a', { type: 'audio/m4a' });
const voiceRecord = await api.record.createVoice(
  { mood: 'calm', duration: 120 },
  audioFile
);

// 创建照片记录（带多张照片）
const photoFiles = [photo1, photo2, photo3];
const photoRecord = await api.record.createPhoto(
  { mood: 'joy', content: '美丽的风景', tags: ['旅行'] },
  photoFiles
);

// 单独上传文件
const uploadResult = await api.record.uploadFile(file);
console.log('文件 URL:', uploadResult.url);

// 草稿管理
await api.record.saveDraft({
  type: 'text',
  content: '未完成的内容...',
  mood: 'calm',
  savedAt: new Date().toISOString()
});

const draft = await api.record.getDraft();
```

### 数据分析

```typescript
// 获取心情分布
const moodDist = await api.analytics.getMoodDistribution();
// [{ mood: 'joy', count: 15, percentage: 30 }, ...]

// 获取记录频率
const frequency = await api.analytics.getRecordFrequency({
  startDate: '2025-11-01',
  endDate: '2025-11-30'
});

// 获取统计数据
const stats = await api.analytics.getStatistics();
// { totalDiaries: 42, currentStreak: 7, ... }

// 获取洞察
const insights = await api.analytics.getInsights();
```

### 主题和天气

```typescript
// 获取主题列表
const themes = await api.theme.list();

// 应用主题
await api.theme.apply('dawn');

// 获取当前天气
const weather = await api.weather.getCurrent({ location: '杭州' });
// { temperature: 22, condition: '晴', location: '杭州', ... }
```

### 氛围内容

```typescript
// 获取模板
const templates = await api.atmosphere.getTemplates('日常');

// 获取贴纸
const stickers = await api.atmosphere.getStickers('情绪');

// 获取公开日记
const publicDiaries = await api.atmosphere.getPublicDiaries({
  page: 1,
  sortBy: 'popular'
});

// 点赞
await api.atmosphere.likePublicDiary(diaryId);
```

## 错误处理

所有 API 调用都可能抛出 `APIError`，建议使用 try-catch：

```typescript
import api, { APIError } from '@/services';

try {
  const diary = await api.diary.create({ ... });
} catch (error) {
  if (error instanceof Error) {
    const apiError = error as APIError;
    console.error('错误信息:', apiError.message);
    console.error('状态码:', apiError.status);
    console.error('响应体:', apiError.body);
    
    // 处理特定错误
    if (apiError.status === 401) {
      // 认证失败，跳转到登录页
    } else if (apiError.code === 'NETWORK_ERROR') {
      // 网络错误，显示提示
    }
  }
}
```

## TypeScript 类型

所有类型定义都在 `services/types.ts` 中，可以直接导入使用：

```typescript
import type {
  User,
  Diary,
  DiaryInput,
  DiaryListQuery,
  DiaryListResponse,
  RecordEntry,
  TextRecordInput,
  // ... 更多类型
} from '@/services';
```

主要类型包括：
- **实体类型**: `User`, `Diary`, `RecordEntry`, `Theme` 等
- **输入类型**: `RegisterInput`, `DiaryInput`, `TextRecordInput` 等
- **响应类型**: `AuthResponse`, `DiaryListResponse`, `PaginatedResponse<T>` 等
- **查询类型**: `DiaryListQuery`, `AnalyticsQuery`, `WeatherQuery` 等

## Mock 数据说明

Mock 模式下的特点：

1. **数据持久化**: 在会话期间，Mock 数据会保存在内存中
2. **网络延迟模拟**: 自动添加 150-300ms 的延迟，模拟真实网络
3. **唯一 ID 生成**: 使用时间戳 + 随机字符串生成唯一 ID
4. **文件 URL**: Mock 文件使用 `mock://` 协议，不依赖 CDN
5. **默认用户**: 提供默认测试用户（email: demo@shadowtime.app, password: password123）

## 迁移指南

### 从旧代码迁移

如果你的代码之前直接使用 mock 数据或单独的 API 调用：

**之前:**
```typescript
import { mockDiaries } from '@/constants/mockData';
// 或
import { getDiaries } from '@/api/diary';
```

**现在:**
```typescript
import api from '@/services';

const diaries = await api.diary.list();
```

### 开发流程建议

1. **开发初期**: 使用 Mock 模式（`EXPO_PUBLIC_USE_MOCK=true`）
2. **联调阶段**: 逐个模块切换到真实 API
3. **生产环境**: 全部使用真实 API（`EXPO_PUBLIC_USE_MOCK=false`）

## 注意事项

1. **Token 存储**: 认证 Token 自动存储在 AsyncStorage 的 `@shadow_time_token` 键
2. **用户 ID 存储**: 用户 ID 存储在 `@shadow_time_user_id` 键
3. **自动注入**: HTTP 客户端会自动读取并注入这些值到请求头
4. **文件上传**: 使用 FormData 时，不要手动设置 Content-Type，让浏览器自动处理
5. **错误处理**: 始终使用 try-catch 包裹 API 调用
6. **类型安全**: 充分利用 TypeScript 类型检查，避免运行时错误

## 常见问题

**Q: 如何切换单个模块的模式？**
A: 在 `.env` 中设置模块级别的环境变量，例如 `EXPO_PUBLIC_USE_MOCK_AUTH=false`

**Q: Mock 数据会持久化吗？**
A: Mock 数据只在内存中，刷新应用后会重置

**Q: 如何添加新的 API 模块？**
A: 
1. 在 `services/types.ts` 添加类型定义
2. 在 `services/mock/` 创建 mock 实现
3. 在 `services/api/` 创建真实 API 实现
4. 在 `services/index.ts` 添加模块导出

**Q: 401 错误如何处理？**
A: HTTP 客户端会自动抛出包含状态码的错误，你可以在 catch 块中检查 `error.status === 401` 并跳转到登录页

