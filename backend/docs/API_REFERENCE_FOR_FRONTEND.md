# Shadow-Time API 前端集成参考

> 本文档专为前端（Mobile）开发者编写，提供清晰的 API 接口说明和使用示例。

## 📋 目录

- [基础信息](#基础信息)
- [认证方式](#认证方式)
- [数据模型](#数据模型)
- [API 端点详解](#api-端点详解)
- [错误处理](#错误处理)
- [最佳实践](#最佳实践)

## 🔧 基础信息

### 服务器地址

- **开发环境**: `http://localhost:4000`
- **生产环境**: `https://api.shadowtime.com`

### 请求格式

所有请求使用 JSON 格式：

```http
Content-Type: application/json
```

文件上传使用 `multipart/form-data`。

### 响应格式

成功响应直接返回数据：

```json
{
  "id": "uuid",
  "title": "日记标题",
  ...
}
```

错误响应包含 error 对象：

```json
{
  "error": {
    "message": "错误描述",
    "code": "ERROR_CODE",
    "status": 400
  }
}
```

## 🔐 认证方式

### 请求头

大多数 API 需要在请求头中包含用户 ID：

```http
x-user-id: <your-user-id>
```

部分端点还需要 JWT token：

```http
Authorization: Bearer <your-jwt-token>
```

### 获取认证信息

通过登录接口获取：

```typescript
const response = await fetch('http://localhost:4000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'password123'
  })
});

const { user, token } = await response.json();
// 保存 user.id 和 token 用于后续请求
```


## 📦 数据模型

### Diary（日记）

```typescript
interface Diary {
  id: string;                    // UUID
  user_id: string;               // 用户 ID
  title: string;                 // 标题
  content: string;               // 内容（支持 Markdown）
  mood?: string;                 // 情绪标签
  scene?: string;                // 场景标签
  tags: string[];                // 自定义标签数组
  attachments: string[];         // 附件 URL 数组
  weather?: WeatherInfo;         // 天气信息
  visibility: 'private' | 'public';  // 可见性
  created_at: string;            // 创建时间（ISO 8601）
  updated_at: string;            // 更新时间（ISO 8601）
}
```

**情绪标签 (mood)**：
- `happy` - 开心
- `sad` - 难过
- `calm` - 平静
- `anxious` - 焦虑
- `excited` - 兴奋
- `angry` - 生气
- `peaceful` - 安宁
- `melancholic` - 忧郁

**场景标签 (scene)**：
- `home` - 家里
- `outdoor` - 户外
- `work` - 工作
- `travel` - 旅行
- `social` - 社交

### Record（记录）

```typescript
interface Record {
  id: string;                    // UUID
  user_id: string;               // 用户 ID
  type: 'text' | 'voice' | 'photo';  // 记录类型
  content?: string;              // 文字内容
  mood: string;                  // 情绪（必需）
  scene?: string;                // 场景
  tags: string[];                // 标签数组
  attachments: string[];         // 附件 URL 数组
  metadata?: {                   // 元数据
    duration?: number;           // 语音时长（秒）
    [key: string]: any;
  };
  is_draft: boolean;             // 是否为草稿
  created_at: string;            // 创建时间
  updated_at: string;            // 更新时间
}
```

### Theme（主题）

```typescript
interface Theme {
  id: string;                    // UUID
  name: string;                  // 主题名称
  time: string;                  // 时间段（morning/afternoon/evening/night）
  weather: string;               // 天气（sunny/cloudy/rainy/clear）
  mood: string;                  // 关联情绪
  gradient: [string, string];    // 渐变色 [起始色, 结束色]
  texture: string;               // 纹理图片 URL
  preview?: string;              // 预览图 URL
  created_at: string;            // 创建时间
}
```

### WeatherInfo（天气信息）

```typescript
interface WeatherInfo {
  temperature: number;           // 温度（摄氏度）
  condition: string;             // 天气状况
  location: string;              // 位置名称
  humidity?: number;             // 湿度（百分比）
  windSpeed?: number;            // 风速（km/h）
}
```


### Template（模板）

```typescript
interface Template {
  id: string;                    // UUID
  name: string;                  // 模板名称
  description?: string;          // 描述
  category: string;              // 分类（daily/travel/gratitude/dream/reading/work）
  preview?: string;              // 预览图 URL
  content: string;               // 模板内容（Markdown）
  created_at: string;            // 创建时间
}
```

### Sticker（贴纸）

```typescript
interface Sticker {
  id: string;                    // UUID
  name: string;                  // 贴纸名称
  url: string;                   // 贴纸图片 URL
  category: string;              // 分类（emoji/nature/food/activity）
  tags: string[];                // 标签数组
  created_at: string;            // 创建时间
}
```

### Analytics（分析数据）

```typescript
// 情绪分布
interface MoodDistribution {
  distribution: Array<{
    mood: string;                // 情绪类型
    count: number;               // 数量
    percentage: number;          // 百分比
  }>;
}

// 记录频率
interface RecordFrequency {
  frequency: Array<{
    date: string;                // 日期（YYYY-MM-DD）
    count: number;               // 记录数量
  }>;
}

// 关键词
interface Keywords {
  keywords: Array<{
    word: string;                // 关键词
    count: number;               // 出现次数
    weight: number;              // 权重（0-1）
  }>;
}

// 统计摘要
interface Statistics {
  totalDiaries: number;          // 总日记数
  currentStreak: number;         // 当前连续天数
  longestStreak: number;         // 最长连续天数
  totalRecords: number;          // 总记录数
  averagePerDay: number;         // 日均记录数
}

// 情绪趋势
interface MoodTrends {
  trends: Array<{
    date: string;                // 日期
    mood: string;                // 主要情绪
    score: number;               // 情绪分数（0-10）
  }>;
}

// 活动热力图
interface ActivityHeatmap {
  heatmap: Array<{
    date: string;                // 日期（YYYY-MM-DD）
    count: number;               // 活动数量
    intensity: number;           // 强度（0-1）
  }>;
}
```


## 🔌 API 端点详解

### 1. 认证 (Auth)

#### 1.1 用户注册

```http
POST /api/auth/register
```

**请求体：**

```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "用户名"
}
```

**响应：**

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "用户名"
  },
  "token": "jwt-token"
}
```

#### 1.2 用户登录

```http
POST /api/auth/login
```

**请求体：**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**响应：**

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "用户名"
  },
  "token": "jwt-token"
}
```

#### 1.3 获取用户信息

```http
GET /api/auth/profile
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "用户名",
  "avatar": "avatar-url",
  "created_at": "2025-01-01T00:00:00.000Z"
}
```

#### 1.4 更新用户信息

```http
PUT /api/auth/profile
Headers: x-user-id: <user-id>
```

**请求体：**

```json
{
  "name": "新用户名",
  "avatar": "new-avatar-url"
}
```

**响应：**

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "新用户名",
  "avatar": "new-avatar-url"
}
```


### 2. 日记 (Diaries)

#### 2.1 获取日记列表（分页）

```http
GET /api/diaries?page=1&pageSize=20&mood=happy&search=关键词
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `page` | number | 否 | 页码（默认 1） |
| `pageSize` | number | 否 | 每页数量（默认 20） |
| `mood` | string | 否 | 情绪过滤 |
| `scene` | string | 否 | 场景过滤 |
| `search` | string | 否 | 搜索关键词 |
| `startDate` | string | 否 | 开始日期（YYYY-MM-DD） |
| `endDate` | string | 否 | 结束日期（YYYY-MM-DD） |

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "title": "今天的心情",
      "content": "今天天气很好...",
      "mood": "happy",
      "scene": "outdoor",
      "tags": ["阳光", "散步"],
      "attachments": [],
      "weather": {
        "temperature": 25,
        "condition": "晴朗",
        "location": "北京"
      },
      "visibility": "private",
      "created_at": "2025-01-20T10:00:00.000Z",
      "updated_at": "2025-01-20T10:00:00.000Z"
    }
  ],
  "total": 100,
  "page": 1,
  "pageSize": 20
}
```

#### 2.2 获取时间线

```http
GET /api/diaries/timeline?startDate=2025-01-01&endDate=2025-01-31
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `startDate` | string | 是 | 开始日期（YYYY-MM-DD） |
| `endDate` | string | 是 | 结束日期（YYYY-MM-DD） |

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "title": "日记标题",
      "mood": "happy",
      "created_at": "2025-01-20T10:00:00.000Z"
    }
  ]
}
```

#### 2.3 获取日历视图

```http
GET /api/diaries/calendar?year=2025&month=1
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `year` | number | 是 | 年份 |
| `month` | number | 是 | 月份（1-12） |

**响应：**

```json
{
  "2025-01-20": [
    {
      "id": "uuid",
      "title": "日记标题",
      "mood": "happy"
    }
  ],
  "2025-01-21": [
    {
      "id": "uuid",
      "title": "另一篇日记",
      "mood": "calm"
    }
  ]
}
```


#### 2.4 获取日记详情

```http
GET /api/diaries/:id
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "id": "uuid",
  "user_id": "user-uuid",
  "title": "今天的心情",
  "content": "今天天气很好，心情也很好...",
  "mood": "happy",
  "scene": "outdoor",
  "tags": ["阳光", "散步"],
  "attachments": ["https://oss.example.com/image1.jpg"],
  "weather": {
    "temperature": 25,
    "condition": "晴朗",
    "location": "北京"
  },
  "visibility": "private",
  "created_at": "2025-01-20T10:00:00.000Z",
  "updated_at": "2025-01-20T10:00:00.000Z"
}
```

#### 2.5 创建日记

```http
POST /api/diaries
Headers: x-user-id: <user-id>
```

**请求体：**

```json
{
  "title": "今天的心情",
  "content": "今天天气很好...",
  "mood": "happy",
  "scene": "outdoor",
  "tags": ["阳光", "散步"],
  "attachments": [],
  "weather": {
    "temperature": 25,
    "condition": "晴朗",
    "location": "北京"
  },
  "visibility": "private"
}
```

**响应：** 返回创建的日记对象（同 2.4）

#### 2.6 更新日记

```http
PUT /api/diaries/:id
Headers: x-user-id: <user-id>
```

**请求体：** 只需包含要更新的字段

```json
{
  "title": "新标题",
  "content": "更新的内容",
  "mood": "calm"
}
```

**响应：** 返回更新后的日记对象

#### 2.7 删除日记

```http
DELETE /api/diaries/:id
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "message": "Diary deleted successfully"
}
```


### 3. 记录 (Records)

#### 3.1 创建文字记录

```http
POST /api/records/text
Headers: x-user-id: <user-id>
```

**请求体：**

```json
{
  "content": "今天的想法...",
  "mood": "happy",
  "scene": "home",
  "tags": ["思考", "生活"],
  "isDraft": false
}
```

**响应：** 返回创建的记录对象

**注意：** 如果 `isDraft` 为 `false`，系统会自动创建对应的日记。

#### 3.2 创建语音记录

```http
POST /api/records/voice
Headers: x-user-id: <user-id>
Content-Type: multipart/form-data
```

**表单数据：**

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `audio` | File | 是 | 音频文件 |
| `mood` | string | 是 | 情绪 |
| `scene` | string | 否 | 场景 |
| `tags` | string | 否 | 标签（JSON 数组字符串） |
| `duration` | number | 否 | 时长（秒） |

**示例代码：**

```typescript
const formData = new FormData();
formData.append('audio', audioFile);
formData.append('mood', 'calm');
formData.append('scene', 'home');
formData.append('tags', JSON.stringify(['语音', '记录']));
formData.append('duration', '120');

const response = await fetch('http://localhost:4000/api/records/voice', {
  method: 'POST',
  headers: {
    'x-user-id': userId,
  },
  body: formData,
});
```

**响应：**

```json
{
  "id": "uuid",
  "type": "voice",
  "mood": "calm",
  "attachments": ["https://oss.example.com/voice/audio.mp3"],
  "metadata": {
    "duration": 120
  },
  "created_at": "2025-01-20T10:00:00.000Z"
}
```

#### 3.3 创建图片记录

```http
POST /api/records/photo
Headers: x-user-id: <user-id>
Content-Type: multipart/form-data
```

**表单数据：**

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `photos` | File[] | 是 | 图片文件（可多个） |
| `content` | string | 否 | 文字描述 |
| `mood` | string | 是 | 情绪 |
| `scene` | string | 否 | 场景 |
| `tags` | string | 否 | 标签（JSON 数组字符串） |

**示例代码：**

```typescript
const formData = new FormData();
photoFiles.forEach(file => {
  formData.append('photos', file);
});
formData.append('content', '美好的一天');
formData.append('mood', 'happy');
formData.append('scene', 'outdoor');
formData.append('tags', JSON.stringify(['风景', '旅行']));

const response = await fetch('http://localhost:4000/api/records/photo', {
  method: 'POST',
  headers: {
    'x-user-id': userId,
  },
  body: formData,
});
```

**响应：**

```json
{
  "id": "uuid",
  "type": "photo",
  "content": "美好的一天",
  "mood": "happy",
  "attachments": [
    "https://oss.example.com/photos/photo1.jpg",
    "https://oss.example.com/photos/photo2.jpg"
  ],
  "created_at": "2025-01-20T10:00:00.000Z"
}
```


#### 3.4 获取草稿

```http
GET /api/records/draft
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "id": "uuid",
  "type": "text",
  "content": "草稿内容...",
  "mood": "calm",
  "is_draft": true,
  "created_at": "2025-01-20T10:00:00.000Z"
}
```

如果没有草稿，返回 `null`。

#### 3.5 保存草稿

```http
POST /api/records/draft
Headers: x-user-id: <user-id>
```

**请求体：**

```json
{
  "type": "text",
  "content": "草稿内容...",
  "mood": "calm",
  "scene": "home",
  "tags": []
}
```

**响应：** 返回保存的草稿对象

**注意：** 保存新草稿会替换旧草稿（每个用户只能有一个草稿）。

#### 3.6 上传文件

```http
POST /api/records/upload
Headers: x-user-id: <user-id>
Content-Type: multipart/form-data
```

**表单数据：**

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `file` | File | 是 | 文件 |
| `type` | string | 否 | 文件类型（image/audio） |

**响应：**

```json
{
  "url": "https://oss.example.com/uploads/file.jpg",
  "filename": "file.jpg",
  "size": 102400,
  "mimeType": "image/jpeg"
}
```

### 4. 分析 (Analytics)

#### 4.1 获取情绪分布

```http
GET /api/analytics/mood-distribution?startDate=2025-01-01&endDate=2025-01-31
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `startDate` | string | 否 | 开始日期（YYYY-MM-DD） |
| `endDate` | string | 否 | 结束日期（YYYY-MM-DD） |

**响应：**

```json
{
  "distribution": [
    {
      "mood": "happy",
      "count": 15,
      "percentage": 50
    },
    {
      "mood": "calm",
      "count": 10,
      "percentage": 33.3
    },
    {
      "mood": "sad",
      "count": 5,
      "percentage": 16.7
    }
  ]
}
```


#### 4.2 获取记录频率

```http
GET /api/analytics/record-frequency?startDate=2025-01-01&endDate=2025-01-31&period=day
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `startDate` | string | 否 | 开始日期 |
| `endDate` | string | 否 | 结束日期 |
| `period` | string | 否 | 时间粒度（day/week/month） |

**响应：**

```json
{
  "frequency": [
    {
      "date": "2025-01-20",
      "count": 3
    },
    {
      "date": "2025-01-21",
      "count": 5
    }
  ]
}
```

#### 4.3 获取关键词分析

```http
GET /api/analytics/keywords?limit=20
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `limit` | number | 否 | 返回数量（默认 20） |
| `startDate` | string | 否 | 开始日期 |
| `endDate` | string | 否 | 结束日期 |

**响应：**

```json
{
  "keywords": [
    {
      "word": "阳光",
      "count": 15,
      "weight": 1.0
    },
    {
      "word": "散步",
      "count": 12,
      "weight": 0.8
    }
  ]
}
```

#### 4.4 获取统计摘要

```http
GET /api/analytics/statistics
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "totalDiaries": 100,
  "currentStreak": 7,
  "longestStreak": 30,
  "totalRecords": 150,
  "averagePerDay": 2.5
}
```

#### 4.5 获取情绪趋势

```http
GET /api/analytics/mood-trends?startDate=2025-01-01&endDate=2025-01-31
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "trends": [
    {
      "date": "2025-01-20",
      "mood": "happy",
      "score": 8.5
    },
    {
      "date": "2025-01-21",
      "mood": "calm",
      "score": 7.0
    }
  ]
}
```

#### 4.6 获取活动热力图

```http
GET /api/analytics/activity-heatmap?year=2025
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "heatmap": [
    {
      "date": "2025-01-20",
      "count": 3,
      "intensity": 0.6
    },
    {
      "date": "2025-01-21",
      "count": 5,
      "intensity": 1.0
    }
  ]
}
```


### 5. 主题 (Themes)

#### 5.1 获取主题列表

```http
GET /api/themes
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "name": "晨曦微光",
      "time": "morning",
      "weather": "sunny",
      "mood": "energetic",
      "gradient": ["#FFE5B4", "#FFA07A"],
      "texture": "https://oss.example.com/textures/morning.jpg",
      "preview": "https://oss.example.com/previews/morning.jpg",
      "created_at": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

#### 5.2 获取主题详情

```http
GET /api/themes/:id
Headers: x-user-id: <user-id>
```

**响应：** 返回单个主题对象（同 5.1）

#### 5.3 应用主题

```http
POST /api/themes/apply
Headers: x-user-id: <user-id>
```

**请求体：**

```json
{
  "themeId": "theme-uuid"
}
```

**响应：**

```json
{
  "user_id": "user-uuid",
  "theme_id": "theme-uuid",
  "applied_at": "2025-01-20T10:00:00.000Z"
}
```

#### 5.4 获取用户当前主题

```http
GET /api/themes/user
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "id": "uuid",
  "name": "晨曦微光",
  "time": "morning",
  "weather": "sunny",
  "mood": "energetic",
  "gradient": ["#FFE5B4", "#FFA07A"],
  "texture": "https://oss.example.com/textures/morning.jpg",
  "preview": "https://oss.example.com/previews/morning.jpg"
}
```

如果用户未设置主题，返回默认主题。

### 6. 天气 (Weather)

#### 6.1 获取当前天气

```http
GET /api/weather/current?location=北京&lang=zh&unit=m
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `location` | string | 否 | 位置名称或城市代码（默认：北京） |
| `lat` | number | 否 | 纬度（与 lon 一起使用） |
| `lon` | number | 否 | 经度（与 lat 一起使用） |
| `lang` | string | 否 | 语言（zh/en，默认：zh） |
| `unit` | string | 否 | 单位（m=公制/i=英制，默认：m） |

**响应：**

```json
{
  "location": "北京",
  "temperature": 25,
  "condition": "晴朗",
  "humidity": 60,
  "windSpeed": 15,
  "fetchedAt": "2025-01-20T10:00:00.000Z"
}
```

**注意：** 如果天气 API 不可用，会返回降级数据。


### 7. 氛围 (Atmosphere)

#### 7.1 获取模板列表

```http
GET /api/atmosphere/templates?category=daily
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `category` | string | 否 | 分类过滤（daily/travel/gratitude/dream/reading/work） |

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "name": "每日记录",
      "description": "记录每天的生活点滴",
      "category": "daily",
      "preview": "https://oss.example.com/templates/daily.jpg",
      "content": "# 今天的日期\n\n## 今天做了什么\n\n## 今天的心情\n\n## 明天的计划",
      "created_at": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

#### 7.2 获取模板详情

```http
GET /api/atmosphere/templates/:id
Headers: x-user-id: <user-id>
```

**响应：** 返回单个模板对象（同 7.1）

#### 7.3 获取贴纸列表

```http
GET /api/atmosphere/stickers?category=emoji
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `category` | string | 否 | 分类过滤（emoji/nature/food/activity） |

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "name": "开心笑脸",
      "url": "https://oss.example.com/stickers/smile.png",
      "category": "emoji",
      "tags": ["开心", "笑脸"],
      "created_at": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

#### 7.4 获取贴纸分类

```http
GET /api/atmosphere/stickers/categories
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "categories": [
    {
      "name": "emoji",
      "displayName": "表情",
      "count": 8
    },
    {
      "name": "nature",
      "displayName": "自然",
      "count": 8
    },
    {
      "name": "food",
      "displayName": "食物",
      "count": 6
    },
    {
      "name": "activity",
      "displayName": "活动",
      "count": 6
    }
  ]
}
```

#### 7.5 获取公开日记

```http
GET /api/atmosphere/public-diaries?page=1&pageSize=20&mood=happy
Headers: x-user-id: <user-id>
```

**查询参数：**

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `page` | number | 否 | 页码（默认 1） |
| `pageSize` | number | 否 | 每页数量（默认 20） |
| `mood` | string | 否 | 情绪过滤 |
| `sortBy` | string | 否 | 排序方式（recent/popular） |

**响应：**

```json
{
  "items": [
    {
      "id": "uuid",
      "title": "美好的一天",
      "content": "今天天气很好...",
      "mood": "happy",
      "tags": ["阳光", "散步"],
      "attachments": ["https://oss.example.com/image.jpg"],
      "likes": 15,
      "created_at": "2025-01-20T10:00:00.000Z"
    }
  ],
  "total": 100,
  "page": 1,
  "pageSize": 20
}
```

#### 7.6 点赞公开日记

```http
POST /api/atmosphere/public-diaries/:id/like
Headers: x-user-id: <user-id>
```

**响应：**

```json
{
  "diaryId": "diary-uuid",
  "userId": "user-uuid",
  "likes": 16,
  "created_at": "2025-01-20T10:00:00.000Z"
}
```


## ❌ 错误处理

### 错误响应格式

所有错误响应遵循统一格式：

```json
{
  "error": {
    "message": "错误描述",
    "code": "ERROR_CODE",
    "status": 400,
    "details": []
  }
}
```

### 常见错误码

| 错误码 | HTTP 状态 | 说明 | 处理建议 |
|--------|-----------|------|----------|
| `VALIDATION_ERROR` | 400 | 输入验证失败 | 检查请求参数格式 |
| `UNAUTHORIZED` | 401 | 未授权访问 | 重新登录获取 token |
| `FORBIDDEN` | 403 | 权限不足 | 检查用户权限 |
| `NOT_FOUND` | 404 | 资源不存在 | 确认资源 ID 正确 |
| `DATABASE_ERROR` | 500 | 数据库操作失败 | 稍后重试 |
| `FILE_UPLOAD_ERROR` | 500 | 文件上传失败 | 检查文件大小和格式 |
| `CONFIGURATION_ERROR` | 500 | 配置错误 | 联系技术支持 |
| `INTERNAL_ERROR` | 500 | 内部服务器错误 | 稍后重试 |

### 错误处理示例

```typescript
try {
  const response = await fetch('http://localhost:4000/api/diaries', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
    },
    body: JSON.stringify(diaryData),
  });

  const data = await response.json();

  if (!response.ok) {
    // 处理错误
    const error = data.error;
    
    switch (error.code) {
      case 'VALIDATION_ERROR':
        console.error('验证失败:', error.details);
        // 显示表单验证错误
        break;
      
      case 'UNAUTHORIZED':
        console.error('未授权，需要重新登录');
        // 跳转到登录页
        break;
      
      case 'NOT_FOUND':
        console.error('资源不存在');
        // 显示 404 页面
        break;
      
      default:
        console.error('未知错误:', error.message);
        // 显示通用错误提示
    }
    
    return;
  }

  // 处理成功响应
  console.log('日记创建成功:', data);
} catch (error) {
  // 处理网络错误
  console.error('网络错误:', error);
}
```

### 验证错误详情

当 `code` 为 `VALIDATION_ERROR` 时，`details` 字段包含具体的验证错误：

```json
{
  "error": {
    "message": "Validation failed",
    "code": "VALIDATION_ERROR",
    "status": 400,
    "details": [
      {
        "path": ["title"],
        "message": "String must contain at least 1 character(s)"
      },
      {
        "path": ["mood"],
        "message": "Required"
      }
    ]
  }
}
```


## 💡 最佳实践

### 1. 请求封装

建议封装统一的请求函数：

```typescript
// api/client.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:4000';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: any;
  params?: Record<string, any>;
}

export async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', headers = {}, body, params } = options;

  // 获取认证信息
  const userId = await AsyncStorage.getItem('userId');
  const token = await AsyncStorage.getItem('token');

  // 构建请求头
  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  if (userId) {
    requestHeaders['x-user-id'] = userId;
  }

  if (token) {
    requestHeaders['Authorization'] = `Bearer ${token}`;
  }

  // 构建 URL
  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const queryString = new URLSearchParams(params).toString();
    url += `?${queryString}`;
  }

  // 发送请求
  const response = await fetch(url, {
    method,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'Request failed');
  }

  return data as T;
}

// 使用示例
const diaries = await request<DiaryListResponse>('/api/diaries', {
  params: { page: 1, pageSize: 20 },
});
```

### 2. 文件上传封装

```typescript
// api/upload.ts
export async function uploadFile(
  endpoint: string,
  file: File,
  additionalData?: Record<string, any>
): Promise<any> {
  const userId = await AsyncStorage.getItem('userId');

  const formData = new FormData();
  formData.append('file', file);

  if (additionalData) {
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, typeof value === 'object' ? JSON.stringify(value) : value);
    });
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'x-user-id': userId!,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'Upload failed');
  }

  return data;
}

// 使用示例
const result = await uploadFile('/api/records/voice', audioFile, {
  mood: 'calm',
  scene: 'home',
  duration: 120,
});
```


### 3. 分页处理

```typescript
// hooks/usePagination.ts
import { useState, useEffect } from 'react';

interface PaginationOptions<T> {
  endpoint: string;
  pageSize?: number;
  params?: Record<string, any>;
}

interface PaginationResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  loading: boolean;
  error: Error | null;
  loadMore: () => void;
  refresh: () => void;
}

export function usePagination<T>({
  endpoint,
  pageSize = 20,
  params = {},
}: PaginationOptions<T>): PaginationResult<T> {
  const [items, setItems] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const loadData = async (pageNum: number, append: boolean = false) => {
    setLoading(true);
    setError(null);

    try {
      const response = await request<{
        items: T[];
        total: number;
        page: number;
        pageSize: number;
      }>(endpoint, {
        params: {
          ...params,
          page: pageNum,
          pageSize,
        },
      });

      setTotal(response.total);
      setItems(append ? [...items, ...response.items] : response.items);
      setPage(pageNum);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(1);
  }, [endpoint, JSON.stringify(params)]);

  const loadMore = () => {
    if (!loading && items.length < total) {
      loadData(page + 1, true);
    }
  };

  const refresh = () => {
    loadData(1);
  };

  return {
    items,
    total,
    page,
    pageSize,
    hasMore: items.length < total,
    loading,
    error,
    loadMore,
    refresh,
  };
}

// 使用示例
const {
  items: diaries,
  loading,
  hasMore,
  loadMore,
  refresh,
} = usePagination<Diary>({
  endpoint: '/api/diaries',
  pageSize: 20,
  params: { mood: 'happy' },
});
```

### 4. 缓存策略

```typescript
// utils/cache.ts
interface CacheItem<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

class APICache {
  private cache = new Map<string, CacheItem<any>>();

  set<T>(key: string, data: T, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl,
    });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }

    const isExpired = Date.now() - item.timestamp > item.ttl;
    
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  clear(): void {
    this.cache.clear();
  }

  delete(key: string): void {
    this.cache.delete(key);
  }
}

export const apiCache = new APICache();

// 使用示例
export async function getThemes(): Promise<Theme[]> {
  const cacheKey = 'themes';
  
  // 尝试从缓存获取
  const cached = apiCache.get<Theme[]>(cacheKey);
  if (cached) {
    return cached;
  }

  // 从 API 获取
  const response = await request<{ items: Theme[] }>('/api/themes');
  
  // 缓存结果（5分钟）
  apiCache.set(cacheKey, response.items, 5 * 60 * 1000);
  
  return response.items;
}
```


### 5. 错误重试

```typescript
// utils/retry.ts
interface RetryOptions {
  maxRetries?: number;
  delay?: number;
  backoff?: boolean;
}

export async function retryRequest<T>(
  requestFn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const { maxRetries = 3, delay = 1000, backoff = true } = options;

  let lastError: Error;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await requestFn();
    } catch (error) {
      lastError = error as Error;

      // 如果是最后一次重试，直接抛出错误
      if (i === maxRetries - 1) {
        throw lastError;
      }

      // 计算延迟时间（指数退避）
      const waitTime = backoff ? delay * Math.pow(2, i) : delay;

      // 等待后重试
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }

  throw lastError!;
}

// 使用示例
const diaries = await retryRequest(
  () => request<DiaryListResponse>('/api/diaries'),
  { maxRetries: 3, delay: 1000, backoff: true }
);
```

### 6. 乐观更新

```typescript
// hooks/useDiary.ts
import { useState } from 'react';

export function useDiary() {
  const [diaries, setDiaries] = useState<Diary[]>([]);

  const createDiary = async (input: DiaryInput) => {
    // 生成临时 ID
    const tempId = `temp-${Date.now()}`;
    const tempDiary: Diary = {
      id: tempId,
      ...input,
      user_id: userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 乐观更新 UI
    setDiaries(prev => [tempDiary, ...prev]);

    try {
      // 发送请求
      const createdDiary = await request<Diary>('/api/diaries', {
        method: 'POST',
        body: input,
      });

      // 替换临时数据
      setDiaries(prev =>
        prev.map(d => (d.id === tempId ? createdDiary : d))
      );

      return createdDiary;
    } catch (error) {
      // 回滚乐观更新
      setDiaries(prev => prev.filter(d => d.id !== tempId));
      throw error;
    }
  };

  const deleteDiary = async (id: string) => {
    // 保存原始数据
    const originalDiaries = [...diaries];

    // 乐观更新 UI
    setDiaries(prev => prev.filter(d => d.id !== id));

    try {
      // 发送请求
      await request(`/api/diaries/${id}`, { method: 'DELETE' });
    } catch (error) {
      // 回滚乐观更新
      setDiaries(originalDiaries);
      throw error;
    }
  };

  return {
    diaries,
    createDiary,
    deleteDiary,
  };
}
```

### 7. 请求取消

```typescript
// utils/cancelable.ts
export class CancelableRequest<T> {
  private controller = new AbortController();
  private promise: Promise<T>;

  constructor(requestFn: (signal: AbortSignal) => Promise<T>) {
    this.promise = requestFn(this.controller.signal);
  }

  cancel(): void {
    this.controller.abort();
  }

  getPromise(): Promise<T> {
    return this.promise;
  }
}

// 使用示例
const cancelableRequest = new CancelableRequest<DiaryListResponse>(
  signal =>
    fetch('http://localhost:4000/api/diaries', {
      signal,
      headers: { 'x-user-id': userId },
    }).then(res => res.json())
);

// 取消请求
cancelableRequest.cancel();
```


### 8. 类型安全

建议在前端项目中定义与后端一致的类型：

```typescript
// types/api.ts

// 基础类型
export interface Diary {
  id: string;
  user_id: string;
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  weather?: WeatherInfo;
  visibility: 'private' | 'public';
  created_at: string;
  updated_at: string;
}

export interface Record {
  id: string;
  user_id: string;
  type: 'text' | 'voice' | 'photo';
  content?: string;
  mood: string;
  scene?: string;
  tags: string[];
  attachments: string[];
  metadata?: Record<string, any>;
  is_draft: boolean;
  created_at: string;
  updated_at: string;
}

// 请求类型
export interface DiaryInput {
  title: string;
  content: string;
  mood?: string;
  scene?: string;
  tags?: string[];
  attachments?: string[];
  weather?: WeatherInfo;
  visibility?: 'private' | 'public';
}

export interface TextRecordInput {
  content: string;
  mood: string;
  scene?: string;
  tags?: string[];
  isDraft?: boolean;
}

// 响应类型
export interface DiaryListResponse {
  items: Diary[];
  total: number;
  page: number;
  pageSize: number;
}

export interface MoodDistributionResponse {
  distribution: Array<{
    mood: string;
    count: number;
    percentage: number;
  }>;
}

// API 错误类型
export interface APIError {
  error: {
    message: string;
    code: string;
    status: number;
    details?: any[];
  };
}
```

### 9. 环境配置

```typescript
// config/api.ts
const API_URLS = {
  development: 'http://localhost:4000',
  staging: 'https://staging-api.shadowtime.com',
  production: 'https://api.shadowtime.com',
};

export const getApiUrl = (): string => {
  const env = process.env.NODE_ENV || 'development';
  return API_URLS[env as keyof typeof API_URLS] || API_URLS.development;
};

// 使用示例
const API_BASE_URL = getApiUrl();
```

### 10. 调试技巧

```typescript
// utils/logger.ts
const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
  request: (method: string, url: string, data?: any) => {
    if (isDevelopment) {
      console.log(`[API Request] ${method} ${url}`, data);
    }
  },

  response: (method: string, url: string, data: any) => {
    if (isDevelopment) {
      console.log(`[API Response] ${method} ${url}`, data);
    }
  },

  error: (method: string, url: string, error: any) => {
    if (isDevelopment) {
      console.error(`[API Error] ${method} ${url}`, error);
    }
  },
};

// 在请求函数中使用
export async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body } = options;
  const url = `${API_BASE_URL}${endpoint}`;

  logger.request(method, url, body);

  try {
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json();

    if (!response.ok) {
      logger.error(method, url, data);
      throw new Error(data.error?.message || 'Request failed');
    }

    logger.response(method, url, data);
    return data as T;
  } catch (error) {
    logger.error(method, url, error);
    throw error;
  }
}
```

## 📞 技术支持

如有问题，请参考：

- **Swagger 文档**: `http://localhost:4000/api-docs`
- **后端 README**: [README.md](./README.md)
- **架构文档**: [ARCHITECTURE.md](./ARCHITECTURE.md)
- **数据库文档**: [DATABASE_SETUP.md](./DATABASE_SETUP.md)

---

**Shadow-Time (流影时光)** - 前后端协作，共创美好体验 ✨
