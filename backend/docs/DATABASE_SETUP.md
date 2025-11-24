# Database Setup Guide

本文档说明如何设置和初始化 Shadow-Time 后端数据库。

## 前置要求

1. 已配置 Supabase 项目
2. 已在 `.env` 文件中设置以下环境变量：
   - `SUPABASE_URL`: Supabase 项目 URL
   - `SUPABASE_KEY`: Supabase 服务密钥
   - `DATABASE_URL` (可选): 直接数据库连接字符串

## 数据库架构

系统使用以下数据表：

### 核心表

1. **diaries** - 日记表
   - 存储用户的日记内容
   - 支持标签、附件、天气信息
   - 支持公开/私密可见性设置

2. **records** - 记录表
   - 存储文字、语音、图片记录
   - 支持草稿功能
   - 自动关联到日记

### 主题相关表

3. **themes** - 主题表
   - 存储可用的视觉主题
   - 包含渐变色、纹理等配置

4. **user_themes** - 用户主题偏好表
   - 存储用户选择的主题

### 氛围相关表

5. **templates** - 模板表
   - 存储日记模板
   - 按分类组织

6. **stickers** - 贴纸表
   - 存储可用的贴纸
   - 支持分类和标签

7. **diary_likes** - 日记点赞表
   - 记录用户对公开日记的点赞

## 快速开始

### 1. 运行所有迁移和种子数据

```bash
npm run db:setup
```

这个命令会：
1. 运行所有数据库迁移脚本
2. 插入默认的种子数据（主题、模板、贴纸）

### 2. 仅运行迁移

```bash
npm run migrate
```

### 3. 仅运行种子数据

```bash
npm run seed
```

## 迁移文件

迁移文件位于 `migrations/` 目录，按顺序执行：

1. `001_create_records_table.sql` - 创建记录表
2. `002_update_diaries_table.sql` - 更新日记表
3. `003_create_themes_table.sql` - 创建主题表
4. `004_create_user_themes_table.sql` - 创建用户主题表
5. `005_create_templates_table.sql` - 创建模板表
6. `006_create_stickers_table.sql` - 创建贴纸表
7. `007_create_diary_likes_table.sql` - 创建点赞表

## 种子数据

种子数据包括：

### 主题 (8个)
- 晨曦微光 (morning/sunny/energetic)
- 午后暖阳 (afternoon/sunny/happy)
- 黄昏余晖 (evening/clear/calm)
- 静谧夜空 (night/clear/peaceful)
- 雨中漫步 (afternoon/rainy/melancholic)
- 云端梦境 (morning/cloudy/dreamy)
- 森林清晨 (morning/clear/refreshed)
- 海边日落 (evening/clear/romantic)

### 模板 (6个)
- 每日记录 (daily)
- 旅行日记 (travel)
- 感恩日记 (gratitude)
- 梦境记录 (dream)
- 读书笔记 (reading)
- 工作总结 (work)

### 贴纸 (30个)
- Emoji 类别 (8个)
- 自然类别 (8个)
- 食物类别 (6个)
- 活动类别 (6个)

## 迁移追踪

系统使用 `schema_migrations` 表追踪已执行的迁移：

```sql
CREATE TABLE schema_migrations (
  id SERIAL PRIMARY KEY,
  migration_name TEXT NOT NULL UNIQUE,
  executed_at TIMESTAMPTZ DEFAULT NOW()
);
```

每次运行迁移时，系统会：
1. 检查哪些迁移已执行
2. 跳过已执行的迁移
3. 按顺序执行新迁移
4. 记录执行结果

## 故障排除

### 连接错误

如果遇到数据库连接错误：

1. 检查 `.env` 文件中的环境变量是否正确
2. 确认 Supabase 项目是否正常运行
3. 检查网络连接

### 迁移失败

如果迁移失败：

1. 检查错误信息
2. 查看 `schema_migrations` 表确认哪些迁移已执行
3. 手动修复问题后重新运行迁移

### 种子数据重复

种子数据脚本会自动检查数据是否已存在，避免重复插入。如果需要重新插入：

1. 手动删除相关表的数据
2. 重新运行 `npm run seed`

## 开发建议

### 添加新迁移

1. 在 `migrations/` 目录创建新的 SQL 文件
2. 使用递增的编号命名（如 `008_xxx.sql`）
3. 在 `scripts/run-migrations.ts` 的 `migrations` 数组中添加文件名
4. 运行 `npm run migrate` 测试

### 修改种子数据

1. 编辑 `scripts/seed-data.ts`
2. 修改相应的数据数组
3. 运行 `npm run seed` 测试

## 生产环境部署

在生产环境部署时：

1. 确保所有环境变量已正确配置
2. 运行 `npm run db:setup` 初始化数据库
3. 定期备份数据库
4. 使用版本控制管理迁移文件

## 相关文档

- [Supabase 文档](https://supabase.com/docs)
- [PostgreSQL 文档](https://www.postgresql.org/docs/)
- [项目架构文档](./ARCHITECTURE.md)
