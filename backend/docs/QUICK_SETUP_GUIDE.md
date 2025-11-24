# 快速设置指南 - 在 Supabase 中插入种子数据

## 方法 1: 使用 Supabase SQL Editor（推荐）

这是最简单直接的方法，不需要配置数据库密码。

### 步骤：

1. **打开 Supabase Dashboard**
   - 访问 https://supabase.com/dashboard
   - 选择你的项目

2. **打开 SQL Editor**
   - 在左侧菜单中点击 "SQL Editor"
   - 点击 "New query" 创建新查询

3. **复制并运行 SQL 脚本**
   - 打开文件 `backend/scripts/complete-setup.sql`
   - 复制全部内容
   - 粘贴到 SQL Editor 中
   - 点击 "Run" 按钮执行

4. **验证结果**
   - 脚本执行后会显示插入的数据统计
   - 你应该看到：
     - 8 个主题 (themes)
     - 6 个模板 (templates)
     - 30 个贴纸 (stickers)

5. **查看数据**
   - 在左侧菜单点击 "Table Editor"
   - 选择 `themes`、`templates` 或 `stickers` 表查看数据

## 方法 2: 使用命令行（需要数据库密码）

如果你有数据库密码，可以使用命令行：

### 步骤：

1. **获取数据库密码**
   - 在 Supabase Dashboard 中
   - 进入 Settings -> Database
   - 找到 "Database password" 并复制

2. **更新 .env 文件**
   ```env
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```

3. **运行迁移和种子数据**
   ```bash
   cd backend
   npm run db:setup
   ```

## 验证数据是否插入成功

### 在 Supabase Dashboard 中：

1. 打开 "Table Editor"
2. 检查以下表：
   - `themes` - 应该有 8 条记录
   - `templates` - 应该有 6 条记录
   - `stickers` - 应该有 30 条记录

### 使用 SQL 查询：

在 SQL Editor 中运行：

```sql
-- 查看数据统计
SELECT 
  (SELECT COUNT(*) FROM themes) as themes_count,
  (SELECT COUNT(*) FROM templates) as templates_count,
  (SELECT COUNT(*) FROM stickers) as stickers_count;

-- 查看所有主题
SELECT * FROM themes;

-- 查看所有模板
SELECT name, category FROM templates;

-- 查看贴纸分类统计
SELECT category, COUNT(*) as count 
FROM stickers 
GROUP BY category;
```

## 插入的数据内容

### 主题 (8个)
1. 晨曦微光 - morning/sunny/energetic
2. 午后暖阳 - afternoon/sunny/happy
3. 黄昏余晖 - evening/clear/calm
4. 静谧夜空 - night/clear/peaceful
5. 雨中漫步 - afternoon/rainy/melancholic
6. 云端梦境 - morning/cloudy/dreamy
7. 森林清晨 - morning/clear/refreshed
8. 海边日落 - evening/clear/romantic

### 模板 (6个)
1. 每日记录 - daily
2. 旅行日记 - travel
3. 感恩日记 - gratitude
4. 梦境记录 - dream
5. 读书笔记 - reading
6. 工作总结 - work

### 贴纸 (30个)
- Emoji 类别: 8个
- Nature 类别: 8个
- Food 类别: 6个
- Activity 类别: 6个

## 常见问题

### Q: 运行脚本后没有看到数据？
A: 检查 SQL Editor 的执行结果，看是否有错误信息。确保表已经创建成功。

### Q: 提示表已存在？
A: 这是正常的，脚本使用了 `CREATE TABLE IF NOT EXISTS`，不会重复创建表。

### Q: 数据重复了？
A: 脚本使用了 `ON CONFLICT DO NOTHING`，不会插入重复数据。如果需要重新插入，先删除现有数据：
```sql
DELETE FROM themes;
DELETE FROM templates;
DELETE FROM stickers;
```

### Q: 想要修改种子数据？
A: 编辑 `backend/scripts/complete-setup.sql` 文件，修改 INSERT 语句中的值，然后重新运行。

## 下一步

数据插入成功后，你可以：

1. 启动后端服务器：`npm run dev`
2. 测试 API 端点：
   - GET `/api/themes` - 获取所有主题
   - GET `/api/atmosphere/templates` - 获取所有模板
   - GET `/api/atmosphere/stickers` - 获取所有贴纸

## 需要帮助？

如果遇到问题，请检查：
1. Supabase 项目是否正常运行
2. 环境变量是否正确配置
3. SQL 脚本是否完整复制

参考文档：
- [DATABASE_SETUP.md](./DATABASE_SETUP.md)
- [SEED_DATA_IMPLEMENTATION.md](./SEED_DATA_IMPLEMENTATION.md)
