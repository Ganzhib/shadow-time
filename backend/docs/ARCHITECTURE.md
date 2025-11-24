# Shadow-Time Backend Architecture

## 三层架构概述

本项目采用经典的三层架构模式（Three-Tier Architecture），将应用程序分为三个主要层次：

```
┌─────────────────────────────────────────────────────────────┐
│                        HTTP Request                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   Controller Layer                           │
│  - 路由处理                                                   │
│  - 请求验证 (Zod)                                            │
│  - 响应格式化                                                 │
│  - 错误处理                                                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    Service Layer                             │
│  - 业务逻辑实现                                               │
│  - 多 Repository 协调                                        │
│  - 事务管理                                                   │
│  - 外部服务调用 (OSS, Weather API)                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Repository Layer                            │
│  - 数据库 CRUD 操作                                          │
│  - 查询构建                                                   │
│  - 数据模型转换                                               │
│  - Supabase 客户端封装                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  Database (Supabase)                         │
└─────────────────────────────────────────────────────────────┘
```

## 目录结构

```
backend/src/
├── config/                 # 配置文件
│   ├── env.ts             # 环境变量配置
│   ├── supabase.ts        # Supabase 客户端
│   └── oss.ts             # OSS 客户端配置
├── controllers/           # 控制器层
│   ├── diary.controller.ts
│   ├── record.controller.ts
│   ├── analytics.controller.ts
│   ├── theme.controller.ts
│   ├── weather.controller.ts
│   └── atmosphere.controller.ts
├── services/              # 服务层
│   ├── diary.service.ts
│   ├── record.service.ts
│   ├── analytics.service.ts
│   ├── theme.service.ts
│   ├── weather.service.ts
│   ├── atmosphere.service.ts
│   └── oss.service.ts     # OSS 文件上传服务
├── repositories/          # 仓储层
│   ├── diary.repository.ts
│   ├── record.repository.ts
│   ├── theme.repository.ts
│   ├── user-theme.repository.ts
│   ├── template.repository.ts
│   └── sticker.repository.ts
├── models/                # 数据模型和类型
│   ├── diary.model.ts
│   ├── record.model.ts
│   ├── analytics.model.ts
│   ├── theme.model.ts
│   └── atmosphere.model.ts
├── validators/            # Zod 验证 schemas
│   ├── diary.validator.ts
│   ├── record.validator.ts
│   ├── analytics.validator.ts
│   └── common.validator.ts
├── middlewares/           # 中间件
│   ├── errorHandler.ts    # 错误处理
│   ├── validator.ts       # 请求验证
│   └── upload.ts          # 文件上传
├── utils/                 # 工具函数
│   ├── errors.ts          # 自定义错误类
│   ├── response.ts        # 响应格式化
│   └── date.ts            # 日期处理
├── routes/                # 路由定义
│   ├── register.ts        # 路由注册
│   ├── diary.routes.ts
│   ├── record.routes.ts
│   ├── analytics.routes.ts
│   ├── theme.routes.ts
│   ├── weather.routes.ts
│   └── atmosphere.routes.ts
├── db/                    # 数据库相关
│   └── drizzle/
│       └── schema.ts      # Drizzle ORM schema
├── ws/                    # WebSocket
│   └── realtimeGateway.ts
├── jobs/                  # 定时任务
│   └── scheduler.ts
└── server.ts              # 服务器入口
```

## 各层职责

### Controller Layer (控制器层)

**职责：**
- 处理 HTTP 请求和响应
- 验证请求参数（使用 Zod）
- 调用 Service 层方法
- 格式化响应数据
- 错误处理

**原则：**
- 不包含业务逻辑
- 不直接访问数据库
- 保持轻量和简洁

### Service Layer (服务层)

**职责：**
- 实现核心业务逻辑
- 协调多个 Repository
- 管理事务
- 调用外部服务（OSS、天气 API 等）
- 数据转换和处理

**原则：**
- 包含所有业务规则
- 可以调用多个 Repository
- 处理复杂的业务流程

### Repository Layer (仓储层)

**职责：**
- 封装数据库访问
- 提供 CRUD 操作
- 构建数据库查询
- 数据模型转换
- 封装 Supabase 客户端

**原则：**
- 只负责数据访问
- 不包含业务逻辑
- 提供清晰的数据访问接口

## 技术栈

- **运行时**: Node.js 20+ with TypeScript
- **Web 框架**: Express.js
- **数据库**: Supabase (PostgreSQL)
- **ORM**: Drizzle ORM
- **验证**: Zod
- **文件存储**: 阿里云 OSS (ali-oss SDK)
- **实时通信**: WebSocket (ws)

## 环境配置

### 必需配置

```env
# 服务器配置
PORT=4000
NODE_ENV=development

# Supabase 配置
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_anon_key
SUPABASE_JWT_SECRET=your_jwt_secret

# 和风天气 API
QWEATHER_PROJECT_ID=your_project_id
QWEATHER_KEY_ID=your_key_id
QWEATHER_PRIVATE_KEY=your_private_key
```

### 可选配置

```env
# 阿里云 OSS（用于文件上传）
OSS_REGION=oss-cn-hangzhou
OSS_ACCESS_KEY_ID=your_access_key_id
OSS_ACCESS_KEY_SECRET=your_access_key_secret
OSS_BUCKET=your_bucket_name

# NLP API
NLP_API_KEY=your_nlp_api_key
```

## 开发指南

### 添加新功能模块

1. **创建 Model** (`src/models/`)
   - 定义 TypeScript 接口
   - 定义数据类型

2. **创建 Validator** (`src/validators/`)
   - 使用 Zod 定义验证 schema
   - 定义输入和输出类型

3. **创建 Repository** (`src/repositories/`)
   - 继承 BaseRepository
   - 实现数据访问方法

4. **创建 Service** (`src/services/`)
   - 实现业务逻辑
   - 注入所需的 Repository

5. **创建 Controller** (`src/controllers/`)
   - 继承 BaseController
   - 实现路由处理方法

6. **创建 Routes** (`src/routes/`)
   - 定义路由
   - 注册到主路由

### 代码规范

- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 编写清晰的注释和文档
- 使用有意义的变量和函数名

## 部署

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 生产模式
npm start
```

## 文件上传配置

本项目使用阿里云 OSS 存储用户上传的文件（图片、语音等）。

### OSS 配置步骤

1. 登录阿里云控制台
2. 进入对象存储 OSS 服务
3. 创建 Bucket
4. 获取 Access Key ID 和 Access Key Secret
5. 在 `.env` 文件中配置 OSS 相关环境变量

### OSS 功能

- 自动生成唯一文件路径（包含用户 ID 和时间戳）
- 支持签名 URL（1小时有效期）
- 优雅降级：OSS 未配置时不影响其他功能

## 许可证

本项目采用 Mulan PSL v2 许可证。
