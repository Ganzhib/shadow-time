# Shadow-Time (流影时光) 后端 API

[![License](http://img.shields.io/badge/license-Mulan%20PSL%20v2-blue.svg)](http://license.coscl.org.cn/MulanPSL2)
[![Node.js](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/typescript-%5E5.0.0-blue.svg)](https://www.typescriptlang.org/)

Shadow-Time 后端是一个基于 Node.js + TypeScript + Express 的 RESTful API 服务，采用三层架构设计，为情绪日记应用提供完整的后端支持。

## 📋 目录

- [快速开始](#快速开始)
- [架构设计](#架构设计)
- [环境配置](#环境配置)
- [开发指南](#开发指南)
- [API 文档](#api-文档)
- [数据库](#数据库)
- [部署指南](#部署指南)
- [故障排除](#故障排除)

## 🚀 快速开始

### 前置要求

- Node.js >= 20.0.0
- npm >= 9.0.0
- Supabase 账号（用于数据库）
- 阿里云 OSS 账号（可选，用于文件存储）
- 和风天气 API 账号（可选，用于天气服务）

### 安装步骤

1. **克隆项目并安装依赖**

```bash
cd backend
npm install
```

2. **配置环境变量**

```bash
cp .env.example .env
# 编辑 .env 文件，填入你的配置
```

3. **初始化数据库**

```bash
npm run db:setup
```


4. **启动开发服务器**

```bash
npm run dev
```

服务器将在 `http://localhost:4000` 启动。

5. **访问 API 文档**

打开浏览器访问 `http://localhost:4000/api-docs` 查看 Swagger API 文档。

## 🏗️ 架构设计

### 三层架构模式

本项目采用经典的三层架构（Three-Tier Architecture），实现清晰的职责分离：

```
┌─────────────────────────────────────────────────────────────┐
│                        HTTP Request                         │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   Controller Layer                          │
│  • 路由处理                                                  │
│  • 请求验证 (Zod)                                            │
│  • 响应格式化                                                │
│  • 错误处理                                                  │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer                            │
│  • 业务逻辑实现                                              │
│  • 多 Repository 协调                                        │
│  • 事务管理                                                  │
│  • 外部服务调用 (OSS, Weather API)                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Repository Layer                           │
│  • 数据库 CRUD 操作                                          │
│  • 查询构建                                                  │
│  • 数据模型转换                                              │
│  • Supabase 客户端封装                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Database (Supabase)                        │
└─────────────────────────────────────────────────────────────┘
```


### 目录结构

```
backend/
├── src/
│   ├── config/              # 配置文件
│   │   ├── env.ts          # 环境变量
│   │   ├── supabase.ts     # Supabase 客户端
│   │   ├── oss.ts          # OSS 配置
│   │   └── swagger.ts      # API 文档配置
│   ├── controllers/         # 控制器层 - HTTP 请求处理
│   │   ├── base.controller.ts
│   │   ├── auth.controller.ts
│   │   ├── diary.controller.ts
│   │   ├── record.controller.ts
│   │   ├── analytics.controller.ts
│   │   ├── theme.controller.ts
│   │   ├── weather.controller.ts
│   │   └── atmosphere.controller.ts
│   ├── services/            # 服务层 - 业务逻辑
│   │   ├── auth.service.ts
│   │   ├── diary.service.ts
│   │   ├── record.service.ts
│   │   ├── analytics.service.ts
│   │   ├── theme.service.ts
│   │   ├── weather.service.ts
│   │   ├── atmosphere.service.ts
│   │   ├── oss.service.ts
│   │   └── remind.service.ts
│   ├── repositories/        # 仓储层 - 数据访问
│   │   ├── base.repository.ts
│   │   ├── diary.repository.ts
│   │   ├── record.repository.ts
│   │   ├── theme.repository.ts
│   │   ├── user-theme.repository.ts
│   │   ├── template.repository.ts
│   │   ├── sticker.repository.ts
│   │   └── diary-like.repository.ts
│   ├── models/              # 数据模型
│   │   ├── diary.model.ts
│   │   ├── record.model.ts
│   │   ├── analytics.model.ts
│   │   ├── theme.model.ts
│   │   └── atmosphere.model.ts
│   ├── validators/          # 请求验证 (Zod)
│   │   ├── diary.validator.ts
│   │   ├── record.validator.ts
│   │   ├── analytics.validator.ts
│   │   ├── theme.validator.ts
│   │   └── atmosphere.validator.ts
│   ├── middlewares/         # 中间件
│   │   ├── errorHandler.ts
│   │   ├── validator.ts
│   │   └── upload.ts
│   ├── routes/              # 路由定义
│   │   ├── register.ts
│   │   └── *.route.ts
│   ├── utils/               # 工具函数
│   │   ├── errors.ts
│   │   ├── date.ts
│   │   ├── text.ts
│   │   └── pagination.ts
│   ├── ws/                  # WebSocket
│   │   └── realtimeGateway.ts
│   ├── jobs/                # 定时任务
│   │   └── scheduler.ts
│   └── server.ts            # 服务器入口
├── migrations/              # 数据库迁移脚本
├── scripts/                 # 工具脚本
│   ├── run-migrations.ts
│   └── seed-data.ts
├── .env.example             # 环境变量示例
├── package.json
└── tsconfig.json
```


### 核心模块

| 模块 | 功能 | 主要端点 |
|------|------|----------|
| **Auth** | 用户认证 | `/api/auth/*` |
| **Diary** | 日记管理 | `/api/diaries/*` |
| **Record** | 记录创建 | `/api/records/*` |
| **Analytics** | 数据分析 | `/api/analytics/*` |
| **Theme** | 主题管理 | `/api/themes/*` |
| **Weather** | 天气服务 | `/api/weather/*` |
| **Atmosphere** | 氛围内容 | `/api/atmosphere/*` |

## ⚙️ 环境配置

### 必需配置

创建 `.env` 文件并配置以下必需项：

```env
# 服务器配置
PORT=4000
NODE_ENV=development

# Supabase 配置（必需）
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_JWT_SECRET=your_jwt_secret
```

**获取 Supabase 配置：**

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择你的项目
3. 进入 Settings → API
4. 复制 Project URL 和 anon public key
5. 在 Settings → API → JWT Secret 中点击 "Reveal" 获取 JWT Secret

### 可选配置

#### 阿里云 OSS（文件存储）

用于存储用户上传的图片和语音文件：

```env
OSS_REGION=oss-cn-hangzhou
OSS_ACCESS_KEY_ID=your_access_key_id
OSS_ACCESS_KEY_SECRET=your_access_key_secret
OSS_BUCKET=your_bucket_name
```

**获取 OSS 配置：**

1. 登录[阿里云控制台](https://oss.console.aliyun.com/)
2. 创建 Bucket
3. 在 AccessKey 管理中创建 AccessKey
4. 配置 Bucket 权限（建议使用私有读写 + 签名 URL）


#### 和风天气 API

用于获取实时天气信息：

```env
QWEATHER_PROJECT_ID=your_project_id
QWEATHER_KEY_ID=your_key_id
QWEATHER_PRIVATE_KEY=your_private_key
WEATHER_API_URL=https://api.qweather.com
```

**获取和风天气配置：**

1. 访问[和风天气控制台](https://console.qweather.com/)
2. 创建项目并获取 Project ID
3. 创建 JWT 凭据，获取 Key ID 和私钥
4. 详见[官方文档](https://dev.qweather.com/docs/configuration/authentication/#json-web-token)

#### NLP API（可选）

```env
NLP_API_KEY=your_nlp_api_key
```

### 环境变量说明

| 变量名 | 必需 | 说明 | 默认值 |
|--------|------|------|--------|
| `PORT` | 否 | 服务器端口 | `4000` |
| `NODE_ENV` | 否 | 运行环境 | `development` |
| `SUPABASE_URL` | 是 | Supabase 项目 URL | - |
| `SUPABASE_KEY` | 是 | Supabase anon key | - |
| `SUPABASE_JWT_SECRET` | 是 | JWT 密钥 | - |
| `OSS_REGION` | 否 | OSS 区域 | - |
| `OSS_ACCESS_KEY_ID` | 否 | OSS Access Key ID | - |
| `OSS_ACCESS_KEY_SECRET` | 否 | OSS Access Key Secret | - |
| `OSS_BUCKET` | 否 | OSS Bucket 名称 | - |
| `QWEATHER_PROJECT_ID` | 否 | 和风天气项目 ID | - |
| `QWEATHER_KEY_ID` | 否 | 和风天气 Key ID | - |
| `QWEATHER_PRIVATE_KEY` | 否 | 和风天气私钥 | - |
| `WEATHER_API_URL` | 否 | 天气 API 地址 | `https://api.qweather.com` |
| `NLP_API_KEY` | 否 | NLP API 密钥 | - |

## 👨‍💻 开发指南

### 开发命令

```bash
# 开发模式（热重载）
npm run dev

# 构建项目
npm run build

# 生产模式
npm start

# 运行测试
npm test

# 代码检查
npm run lint

# 代码格式化
npm run format

# 数据库迁移
npm run migrate

# 插入种子数据
npm run seed

# 完整数据库设置（迁移 + 种子数据）
npm run db:setup
```


### 添加新功能模块

遵循三层架构模式添加新功能：

#### 1. 创建数据模型 (`src/models/`)

```typescript
// src/models/example.model.ts
export interface Example {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}
```

#### 2. 创建验证器 (`src/validators/`)

```typescript
// src/validators/example.validator.ts
import { z } from 'zod';

export const ExampleInputSchema = z.object({
  name: z.string().min(1).max(100),
});

export type ExampleInput = z.infer<typeof ExampleInputSchema>;
```

#### 3. 创建 Repository (`src/repositories/`)

```typescript
// src/repositories/example.repository.ts
import { BaseRepository } from './base.repository';
import type { Example } from '../models/example.model';

export class ExampleRepository extends BaseRepository<Example> {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'examples');
  }

  async findByUserId(userId: string): Promise<Example[]> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('user_id', userId);

    if (error) throw new DatabaseError(error.message);
    return data as Example[];
  }
}
```

#### 4. 创建 Service (`src/services/`)

```typescript
// src/services/example.service.ts
import { ExampleRepository } from '../repositories/example.repository';
import type { Example } from '../models/example.model';
import type { ExampleInput } from '../validators/example.validator';

export class ExampleService {
  constructor(private readonly exampleRepo: ExampleRepository) {}

  async list(userId: string): Promise<Example[]> {
    return await this.exampleRepo.findByUserId(userId);
  }

  async create(userId: string, input: ExampleInput): Promise<Example> {
    return await this.exampleRepo.create({
      userId,
      ...input,
    });
  }
}
```


#### 5. 创建 Controller (`src/controllers/`)

```typescript
// src/controllers/example.controller.ts
import { BaseController } from './base.controller';
import { ExampleService } from '../services/example.service';
import { ExampleInputSchema } from '../validators/example.validator';

export class ExampleController extends BaseController {
  constructor(private readonly exampleService: ExampleService) {
    super();
  }

  list = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    return await this.exampleService.list(userId);
  });

  create = this.handleRequest(async (req: Request) => {
    const userId = this.getUserId(req);
    const input = ExampleInputSchema.parse(req.body);
    return await this.exampleService.create(userId, input);
  });
}
```

#### 6. 创建路由 (`src/routes/`)

```typescript
// src/routes/example.route.ts
import { Router } from 'express';
import { ExampleController } from '../controllers/example.controller';
import { ExampleService } from '../services/example.service';
import { ExampleRepository } from '../repositories/example.repository';
import { supabase } from '../config/supabase';

const router = Router();

// 初始化依赖
const exampleRepo = new ExampleRepository(supabase);
const exampleService = new ExampleService(exampleRepo);
const exampleController = new ExampleController(exampleService);

// 定义路由
router.get('/', exampleController.list);
router.post('/', exampleController.create);

export default router;
```

#### 7. 注册路由 (`src/routes/register.ts`)

```typescript
import exampleRoutes from './example.route';

app.use('/api/examples', exampleRoutes);
```

### 代码规范

- **TypeScript 严格模式**：启用所有严格类型检查
- **命名规范**：
  - 文件名：`kebab-case.ts`
  - 类名：`PascalCase`
  - 函数/变量：`camelCase`
  - 常量：`UPPER_SNAKE_CASE`
- **注释**：为复杂逻辑添加清晰的注释
- **错误处理**：使用自定义错误类，提供有意义的错误信息
- **异步操作**：使用 `async/await`，避免回调地狱


## 📚 API 文档

### 访问 Swagger 文档

启动服务器后，访问 `http://localhost:4000/api-docs` 查看完整的交互式 API 文档。

### 认证

大多数 API 端点需要用户认证。在请求头中包含用户 ID：

```http
x-user-id: <your-user-id>
```

对于需要 JWT 认证的端点，还需要包含：

```http
Authorization: Bearer <your-jwt-token>
```

### 错误响应格式

所有错误响应遵循统一格式：

```json
{
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE",
    "status": 400,
    "details": []
  }
}
```

### 错误码说明

| 错误码 | HTTP 状态 | 说明 |
|--------|-----------|------|
| `VALIDATION_ERROR` | 400 | 输入验证失败 |
| `UNAUTHORIZED` | 401 | 未授权访问 |
| `FORBIDDEN` | 403 | 权限不足 |
| `NOT_FOUND` | 404 | 资源不存在 |
| `DATABASE_ERROR` | 500 | 数据库操作失败 |
| `FILE_UPLOAD_ERROR` | 500 | 文件上传失败 |
| `FILE_DELETE_ERROR` | 500 | 文件删除失败 |
| `CONFIGURATION_ERROR` | 500 | 配置错误 |
| `INTERNAL_ERROR` | 500 | 内部服务器错误 |


### 核心 API 端点

#### 认证 (Auth)

```http
POST   /api/auth/register          # 用户注册
POST   /api/auth/login             # 用户登录
POST   /api/auth/logout            # 用户登出
GET    /api/auth/profile           # 获取用户信息
PUT    /api/auth/profile           # 更新用户信息
```

#### 日记 (Diaries)

```http
GET    /api/diaries                # 获取日记列表（分页）
GET    /api/diaries/timeline       # 获取时间线
GET    /api/diaries/calendar       # 获取日历视图
GET    /api/diaries/:id            # 获取日记详情
POST   /api/diaries                # 创建日记
PUT    /api/diaries/:id            # 更新日记
DELETE /api/diaries/:id            # 删除日记
```

#### 记录 (Records)

```http
POST   /api/records/text           # 创建文字记录
POST   /api/records/voice          # 创建语音记录
POST   /api/records/photo          # 创建图片记录
GET    /api/records/draft          # 获取草稿
POST   /api/records/draft          # 保存草稿
POST   /api/records/upload         # 上传文件
```

#### 分析 (Analytics)

```http
GET    /api/analytics/mood-distribution    # 情绪分布
GET    /api/analytics/record-frequency     # 记录频率
GET    /api/analytics/keywords             # 关键词分析
GET    /api/analytics/statistics           # 统计摘要
GET    /api/analytics/mood-trends          # 情绪趋势
GET    /api/analytics/activity-heatmap     # 活动热力图
GET    /api/analytics/insights             # AI 洞察
```

#### 主题 (Themes)

```http
GET    /api/themes                 # 获取主题列表
GET    /api/themes/:id             # 获取主题详情
POST   /api/themes/apply           # 应用主题
GET    /api/themes/user            # 获取用户当前主题
```

#### 天气 (Weather)

```http
GET    /api/weather/current        # 获取当前天气
```

#### 氛围 (Atmosphere)

```http
GET    /api/atmosphere/templates           # 获取模板列表
GET    /api/atmosphere/templates/:id       # 获取模板详情
GET    /api/atmosphere/stickers            # 获取贴纸列表
GET    /api/atmosphere/stickers/categories # 获取贴纸分类
GET    /api/atmosphere/public-diaries      # 获取公开日记
POST   /api/atmosphere/public-diaries/:id/like  # 点赞公开日记
```


### 前端集成指南

#### 请求示例

**获取日记列表**

```typescript
// GET /api/diaries?page=1&pageSize=20&mood=happy
const response = await fetch('http://localhost:4000/api/diaries?page=1&pageSize=20&mood=happy', {
  headers: {
    'x-user-id': 'user-uuid',
    'Content-Type': 'application/json',
  },
});

const data = await response.json();
// {
//   items: [...],
//   total: 100,
//   page: 1,
//   pageSize: 20
// }
```

**创建日记**

```typescript
// POST /api/diaries
const response = await fetch('http://localhost:4000/api/diaries', {
  method: 'POST',
  headers: {
    'x-user-id': 'user-uuid',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: '今天的心情',
    content: '今天天气很好...',
    mood: 'happy',
    scene: 'outdoor',
    tags: ['阳光', '散步'],
    visibility: 'private',
  }),
});

const diary = await response.json();
```

**上传语音记录**

```typescript
// POST /api/records/voice
const formData = new FormData();
formData.append('audio', audioFile);
formData.append('mood', 'calm');
formData.append('scene', 'home');
formData.append('duration', '120');

const response = await fetch('http://localhost:4000/api/records/voice', {
  method: 'POST',
  headers: {
    'x-user-id': 'user-uuid',
  },
  body: formData,
});

const record = await response.json();
```

**获取情绪分布**

```typescript
// GET /api/analytics/mood-distribution?startDate=2025-01-01&endDate=2025-01-31
const response = await fetch(
  'http://localhost:4000/api/analytics/mood-distribution?startDate=2025-01-01&endDate=2025-01-31',
  {
    headers: {
      'x-user-id': 'user-uuid',
    },
  }
);

const moodData = await response.json();
// {
//   distribution: [
//     { mood: 'happy', count: 15, percentage: 50 },
//     { mood: 'calm', count: 10, percentage: 33.3 },
//     ...
//   ]
// }
```


#### 数据模型

**Diary（日记）**

```typescript
interface Diary {
  id: string;                    // UUID
  user_id: string;               // 用户 ID
  title: string;                 // 标题
  content: string;               // 内容
  mood?: string;                 // 情绪（happy, sad, calm, anxious, excited, etc.）
  scene?: string;                // 场景（home, outdoor, work, etc.）
  tags: string[];                // 标签数组
  attachments: string[];         // 附件 URL 数组
  weather?: {                    // 天气信息
    temperature: number;
    condition: string;
    location: string;
  };
  visibility: 'private' | 'public';  // 可见性
  created_at: string;            // 创建时间（ISO 8601）
  updated_at: string;            // 更新时间（ISO 8601）
}
```

**Record（记录）**

```typescript
interface Record {
  id: string;                    // UUID
  user_id: string;               // 用户 ID
  type: 'text' | 'voice' | 'photo';  // 记录类型
  content?: string;              // 文字内容
  mood: string;                  // 情绪
  scene?: string;                // 场景
  tags: string[];                // 标签数组
  attachments: string[];         // 附件 URL 数组（语音/图片）
  metadata?: {                   // 元数据
    duration?: number;           // 语音时长（秒）
    [key: string]: any;
  };
  is_draft: boolean;             // 是否为草稿
  created_at: string;            // 创建时间
  updated_at: string;            // 更新时间
}
```

**Theme（主题）**

```typescript
interface Theme {
  id: string;                    // UUID
  name: string;                  // 主题名称
  time: string;                  // 时间（morning, afternoon, evening, night）
  weather: string;               // 天气（sunny, cloudy, rainy, clear）
  mood: string;                  // 情绪
  gradient: [string, string];    // 渐变色数组
  texture: string;               // 纹理 URL
  preview?: string;              // 预览图 URL
  created_at: string;            // 创建时间
}
```

**Analytics（分析数据）**

```typescript
interface MoodDistribution {
  distribution: Array<{
    mood: string;
    count: number;
    percentage: number;
  }>;
}

interface RecordFrequency {
  frequency: Array<{
    date: string;              // YYYY-MM-DD
    count: number;
  }>;
}

interface Statistics {
  totalDiaries: number;        // 总日记数
  currentStreak: number;       // 当前连续天数
  longestStreak: number;       // 最长连续天数
}
```


#### 查询参数说明

**日记列表查询**

```typescript
interface DiaryListQuery {
  page?: number;           // 页码（默认 1）
  pageSize?: number;       // 每页数量（默认 20）
  mood?: string;           // 情绪过滤
  scene?: string;          // 场景过滤
  search?: string;         // 搜索关键词（标题或内容）
  startDate?: string;      // 开始日期（YYYY-MM-DD）
  endDate?: string;        // 结束日期（YYYY-MM-DD）
  sortBy?: 'created_at' | 'updated_at';  // 排序字段
  sortOrder?: 'asc' | 'desc';            // 排序方向
}
```

**分析查询**

```typescript
interface AnalyticsQuery {
  startDate?: string;      // 开始日期（YYYY-MM-DD）
  endDate?: string;        // 结束日期（YYYY-MM-DD）
  period?: 'day' | 'week' | 'month';  // 时间粒度
}
```

**天气查询**

```typescript
interface WeatherQuery {
  location?: string;       // 位置名称或城市代码
  lat?: number;           // 纬度
  lon?: number;           // 经度
  lang?: string;          // 语言（zh, en）
  unit?: 'm' | 'i';       // 单位（公制/英制）
}
```

## 🗄️ 数据库

### 数据库架构

系统使用 Supabase (PostgreSQL) 作为数据库，包含以下核心表：

| 表名 | 说明 | 主要字段 |
|------|------|----------|
| `diaries` | 日记表 | id, user_id, title, content, mood, scene, tags, attachments, weather, visibility |
| `records` | 记录表 | id, user_id, type, content, mood, scene, tags, attachments, metadata, is_draft |
| `themes` | 主题表 | id, name, time, weather, mood, gradient, texture, preview |
| `user_themes` | 用户主题偏好 | user_id, theme_id, applied_at |
| `templates` | 模板表 | id, name, description, category, preview, content |
| `stickers` | 贴纸表 | id, name, url, category, tags |
| `diary_likes` | 日记点赞表 | id, diary_id, user_id |

### 数据库初始化

**方法 1：使用 Supabase SQL Editor（推荐）**

1. 访问 Supabase Dashboard
2. 打开 SQL Editor
3. 复制 `scripts/complete-setup.sql` 的内容
4. 粘贴并执行

**方法 2：使用命令行**

```bash
npm run db:setup
```

这将执行：
- 所有数据库迁移（创建表和索引）
- 插入种子数据（主题、模板、贴纸）


### 迁移管理

迁移文件位于 `migrations/` 目录：

```
migrations/
├── 001_create_records_table.sql
├── 002_update_diaries_table.sql
├── 003_create_themes_table.sql
├── 004_create_user_themes_table.sql
├── 005_create_templates_table.sql
├── 006_create_stickers_table.sql
└── 007_create_diary_likes_table.sql
```

**运行迁移：**

```bash
npm run migrate
```

**添加新迁移：**

1. 在 `migrations/` 目录创建新的 SQL 文件（使用递增编号）
2. 在 `scripts/run-migrations.ts` 的 `migrations` 数组中添加文件名
3. 运行 `npm run migrate`

### 种子数据

系统包含以下预置数据：

- **8 个主题**：晨曦微光、午后暖阳、黄昏余晖、静谧夜空等
- **6 个模板**：每日记录、旅行日记、感恩日记、梦境记录等
- **30 个贴纸**：分为 Emoji、自然、食物、活动等类别

**插入种子数据：**

```bash
npm run seed
```

详细信息请参考 [DATABASE_SETUP.md](./DATABASE_SETUP.md) 和 [QUICK_SETUP_GUIDE.md](./QUICK_SETUP_GUIDE.md)。

## 🚀 部署指南

### 生产环境准备

1. **环境变量配置**

确保所有必需的环境变量已在生产环境中配置：

```env
NODE_ENV=production
PORT=4000
SUPABASE_URL=<production-url>
SUPABASE_KEY=<production-key>
SUPABASE_JWT_SECRET=<production-secret>
# ... 其他配置
```

2. **构建项目**

```bash
npm run build
```

这将在 `dist/` 目录生成编译后的 JavaScript 文件。

3. **数据库初始化**

在生产数据库中运行迁移和种子数据：

```bash
npm run db:setup
```


### 部署到云平台

#### Vercel

1. 安装 Vercel CLI：

```bash
npm i -g vercel
```

2. 在项目根目录创建 `vercel.json`：

```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/src/server.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "backend/src/server.ts"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

3. 部署：

```bash
vercel --prod
```

4. 在 Vercel Dashboard 中配置环境变量。

#### Railway

1. 安装 Railway CLI：

```bash
npm i -g @railway/cli
```

2. 初始化项目：

```bash
railway init
```

3. 配置环境变量：

```bash
railway variables set SUPABASE_URL=<your-url>
railway variables set SUPABASE_KEY=<your-key>
# ... 其他变量
```

4. 部署：

```bash
railway up
```

#### Docker

1. 创建 `Dockerfile`：

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 4000

CMD ["npm", "start"]
```

2. 构建镜像：

```bash
docker build -t shadow-time-backend .
```

3. 运行容器：

```bash
docker run -p 4000:4000 --env-file .env shadow-time-backend
```


### 性能优化

#### 数据库优化

- **索引**：所有迁移脚本已包含必要的索引
- **查询优化**：使用 Repository 层封装复杂查询
- **连接池**：Supabase 自动管理连接池

#### 缓存策略

考虑为以下数据添加缓存：

- 主题列表（很少变化）
- 模板和贴纸（静态内容）
- 用户统计数据（可以短期缓存）

推荐使用 Redis 或内存缓存。

#### 文件存储优化

- 使用 OSS CDN 加速文件访问
- 图片压缩和格式转换
- 设置合理的签名 URL 过期时间

### 监控和日志

#### 日志记录

系统使用 `console.log` 和 `console.error` 进行基础日志记录。生产环境建议集成专业日志服务：

- **Winston**：结构化日志
- **Pino**：高性能日志
- **Sentry**：错误追踪

#### 健康检查

系统提供健康检查端点：

```http
GET /health
```

返回：

```json
{
  "status": "ok",
  "timestamp": "2025-01-20T10:00:00.000Z",
  "uptime": 3600,
  "database": "connected"
}
```

#### 性能监控

建议集成以下监控工具：

- **New Relic**：应用性能监控
- **Datadog**：基础设施监控
- **Prometheus + Grafana**：自定义指标

## 🔧 故障排除

### 常见问题

#### 1. 数据库连接失败

**错误信息：**
```
DatabaseError: Failed to connect to Supabase
```

**解决方案：**
- 检查 `SUPABASE_URL` 和 `SUPABASE_KEY` 是否正确
- 确认 Supabase 项目状态正常
- 检查网络连接


#### 2. OSS 文件上传失败

**错误信息：**
```
FileUploadError: Failed to upload file
```

**解决方案：**
- 检查 OSS 配置是否正确（Region, AccessKey, Bucket）
- 确认 Bucket 权限设置
- 检查文件大小是否超过限制（默认 10MB）
- 验证文件类型是否允许

#### 3. JWT 认证失败

**错误信息：**
```
UnauthorizedError: Invalid token
```

**解决方案：**
- 检查 `SUPABASE_JWT_SECRET` 是否正确
- 确认 token 未过期
- 验证 token 格式正确

#### 4. 迁移执行失败

**错误信息：**
```
Migration failed: Table already exists
```

**解决方案：**
- 检查 `schema_migrations` 表确认哪些迁移已执行
- 手动修复冲突的表结构
- 重新运行迁移

#### 5. 端口被占用

**错误信息：**
```
Error: listen EADDRINUSE: address already in use :::4000
```

**解决方案：**
- 更改 `.env` 中的 `PORT` 配置
- 或者终止占用端口的进程：

```bash
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:4000 | xargs kill -9
```

### 调试技巧

#### 启用详细日志

在 `.env` 中设置：

```env
NODE_ENV=development
DEBUG=*
```

#### 使用 VSCode 调试

创建 `.vscode/launch.json`：

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/backend/src/server.ts",
      "preLaunchTask": "tsc: build - tsconfig.json",
      "outFiles": ["${workspaceFolder}/backend/dist/**/*.js"],
      "env": {
        "NODE_ENV": "development"
      }
    }
  ]
}
```


#### 测试 API 端点

使用 curl 测试：

```bash
# 健康检查
curl http://localhost:4000/health

# 获取主题列表
curl -H "x-user-id: test-user-id" http://localhost:4000/api/themes

# 创建日记
curl -X POST http://localhost:4000/api/diaries \
  -H "Content-Type: application/json" \
  -H "x-user-id: test-user-id" \
  -d '{
    "title": "测试日记",
    "content": "这是一条测试日记",
    "mood": "happy",
    "visibility": "private"
  }'
```

或使用 Postman/Thunder Client 导入 API 集合。

### 获取帮助

如果遇到问题：

1. 查看 [Swagger API 文档](http://localhost:4000/api-docs)
2. 阅读相关文档：
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - 架构说明
   - [DATABASE_SETUP.md](./DATABASE_SETUP.md) - 数据库设置
   - [QUICK_SETUP_GUIDE.md](./QUICK_SETUP_GUIDE.md) - 快速设置指南
3. 检查 GitHub Issues
4. 联系技术支持

## 📝 相关文档

- [架构设计文档](./ARCHITECTURE.md)
- [数据库设置指南](./DATABASE_SETUP.md)
- [快速设置指南](./QUICK_SETUP_GUIDE.md)
- [迁移实现说明](./MIGRATION_IMPLEMENTATION.md)
- [种子数据说明](./SEED_DATA_IMPLEMENTATION.md)
- [氛围模块实现](./ATMOSPHERE_MODULE_IMPLEMENTATION.md)
- [天气模块实现](./WEATHER_MODULE_IMPLEMENTATION.md)

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码审查标准

- 遵循 TypeScript 和 ESLint 规范
- 添加适当的注释和文档
- 确保所有测试通过
- 更新相关文档


## 📄 许可证

本项目采用 Mulan PSL v2 许可证。详见 [LICENSE](../LICENSE) 文件。

Copyright (c) 2025 甘智斌

## 👥 作者

- **甘智斌** - *初始工作* - [GitHub](https://github.com/your-username)

## 🙏 致谢

- [Supabase](https://supabase.com/) - 数据库服务
- [Express.js](https://expressjs.com/) - Web 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型系统
- [Zod](https://zod.dev/) - 数据验证
- [阿里云 OSS](https://www.aliyun.com/product/oss) - 对象存储
- [和风天气](https://www.qweather.com/) - 天气服务

## 📞 联系方式

- 项目主页：[https://github.com/your-username/shadow-time](https://github.com/your-username/shadow-time)
- 问题反馈：[GitHub Issues](https://github.com/your-username/shadow-time/issues)
- 邮箱：support@shadowtime.com

---

**Shadow-Time (流影时光)** - 记录每一刻的情绪，珍藏时光的流影 ✨
