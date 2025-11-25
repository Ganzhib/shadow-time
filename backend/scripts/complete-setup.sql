-- ============================================
-- Shadow-Time 完整数据库设置脚本
-- 在 Supabase SQL Editor 中运行此脚本
-- ============================================
-- 
-- 此脚本包含：
-- 1. 所有表的创建（diaries, records, themes, user_themes, templates, stickers, diary_likes）
-- 2. 所有索引和约束
-- 3. 触发器和函数
-- 4. 种子数据（themes, templates, stickers）
-- 5. 测试数据（可选）
-- 
-- 使用方法：
-- 1. 打开 Supabase Dashboard -> SQL Editor
-- 2. 复制此文件的全部内容
-- 3. 粘贴并点击 "Run" 执行
-- ============================================

-- ============================================
-- 1. 创建辅助函数
-- ============================================

-- 创建更新时间触发器函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 2. 创建表结构
-- ============================================

-- 2.1 创建 diaries 表
CREATE TABLE IF NOT EXISTS diaries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  mood TEXT,
  scene TEXT,
  tags TEXT[] DEFAULT '{}',
  attachments TEXT[] DEFAULT '{}',
  weather JSONB,
  visibility TEXT DEFAULT 'private' CHECK (visibility IN ('private', 'public')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 diaries 表索引
CREATE INDEX IF NOT EXISTS idx_diaries_user_id ON diaries(user_id);
CREATE INDEX IF NOT EXISTS idx_diaries_created_at ON diaries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_diaries_mood ON diaries(mood);
CREATE INDEX IF NOT EXISTS idx_diaries_visibility ON diaries(visibility);
CREATE INDEX IF NOT EXISTS idx_diaries_scene ON diaries(scene);

-- 添加 diaries 表注释
COMMENT ON TABLE diaries IS '日记表，存储用户的日记内容';
COMMENT ON COLUMN diaries.id IS '日记唯一标识';
COMMENT ON COLUMN diaries.user_id IS '用户ID';
COMMENT ON COLUMN diaries.title IS '日记标题';
COMMENT ON COLUMN diaries.content IS '日记内容';
COMMENT ON COLUMN diaries.mood IS '情绪标签';
COMMENT ON COLUMN diaries.scene IS '场景标签';
COMMENT ON COLUMN diaries.tags IS '标签数组';
COMMENT ON COLUMN diaries.attachments IS '附件URL数组';
COMMENT ON COLUMN diaries.weather IS '天气信息JSON';
COMMENT ON COLUMN diaries.visibility IS '可见性（private/public）';
COMMENT ON COLUMN diaries.created_at IS '创建时间';
COMMENT ON COLUMN diaries.updated_at IS '更新时间';

-- 创建 diaries 更新时间触发器
DROP TRIGGER IF EXISTS update_diaries_updated_at ON diaries;
CREATE TRIGGER update_diaries_updated_at 
  BEFORE UPDATE ON diaries
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- 2.2 创建 records 表
CREATE TABLE IF NOT EXISTS records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('text', 'voice', 'photo')),
  content TEXT,
  mood TEXT,
  scene TEXT,
  tags TEXT[] DEFAULT '{}',
  attachments TEXT[] DEFAULT '{}',
  metadata JSONB,
  is_draft BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 records 表索引
CREATE INDEX IF NOT EXISTS idx_records_user_id ON records(user_id);
CREATE INDEX IF NOT EXISTS idx_records_created_at ON records(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_records_is_draft ON records(is_draft);
CREATE INDEX IF NOT EXISTS idx_records_type ON records(type);
CREATE INDEX IF NOT EXISTS idx_records_mood ON records(mood);

-- 添加 records 表注释
COMMENT ON TABLE records IS '用户记录表，存储文字、语音、图片记录';
COMMENT ON COLUMN records.id IS '记录唯一标识';
COMMENT ON COLUMN records.user_id IS '用户ID';
COMMENT ON COLUMN records.type IS '记录类型：text/voice/photo';
COMMENT ON COLUMN records.content IS '记录内容';
COMMENT ON COLUMN records.mood IS '情绪标签';
COMMENT ON COLUMN records.scene IS '场景标签';
COMMENT ON COLUMN records.tags IS '标签数组';
COMMENT ON COLUMN records.attachments IS '附件URL数组';
COMMENT ON COLUMN records.metadata IS '元数据（如语音时长等）';
COMMENT ON COLUMN records.is_draft IS '是否为草稿';
COMMENT ON COLUMN records.created_at IS '创建时间';
COMMENT ON COLUMN records.updated_at IS '更新时间';

-- 创建 records 更新时间触发器
DROP TRIGGER IF EXISTS update_records_updated_at ON records;
CREATE TRIGGER update_records_updated_at 
  BEFORE UPDATE ON records
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- 2.3 创建 themes 表
CREATE TABLE IF NOT EXISTS themes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  time TEXT NOT NULL,
  weather TEXT NOT NULL,
  mood TEXT NOT NULL,
  gradient TEXT[] NOT NULL,
  texture TEXT NOT NULL,
  preview TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 themes 表索引
CREATE INDEX IF NOT EXISTS idx_themes_name ON themes(name);
CREATE INDEX IF NOT EXISTS idx_themes_mood ON themes(mood);
CREATE INDEX IF NOT EXISTS idx_themes_time ON themes(time);
CREATE INDEX IF NOT EXISTS idx_themes_weather ON themes(weather);

-- 添加 themes 表注释
COMMENT ON TABLE themes IS '主题表，存储可用的视觉主题';
COMMENT ON COLUMN themes.id IS '主题唯一标识';
COMMENT ON COLUMN themes.name IS '主题名称';
COMMENT ON COLUMN themes.time IS '时间段（morning/afternoon/evening/night）';
COMMENT ON COLUMN themes.weather IS '天气类型（sunny/rainy/cloudy/clear）';
COMMENT ON COLUMN themes.mood IS '情绪类型（happy/calm/sad/energetic等）';
COMMENT ON COLUMN themes.gradient IS '渐变色数组';
COMMENT ON COLUMN themes.texture IS '纹理类型';
COMMENT ON COLUMN themes.preview IS '预览图URL';
COMMENT ON COLUMN themes.created_at IS '创建时间';

-- 2.4 创建 user_themes 表
CREATE TABLE IF NOT EXISTS user_themes (
  user_id UUID PRIMARY KEY,
  theme_id UUID NOT NULL REFERENCES themes(id) ON DELETE CASCADE,
  applied_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 user_themes 表索引
CREATE INDEX IF NOT EXISTS idx_user_themes_theme_id ON user_themes(theme_id);

-- 添加 user_themes 表注释
COMMENT ON TABLE user_themes IS '用户主题偏好表';
COMMENT ON COLUMN user_themes.user_id IS '用户ID（主键）';
COMMENT ON COLUMN user_themes.theme_id IS '主题ID（外键）';
COMMENT ON COLUMN user_themes.applied_at IS '应用时间';

-- 2.5 创建 templates 表
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  preview TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 templates 表索引
CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
CREATE INDEX IF NOT EXISTS idx_templates_name ON templates(name);

-- 添加 templates 表注释
COMMENT ON TABLE templates IS '日记模板表';
COMMENT ON COLUMN templates.id IS '模板唯一标识';
COMMENT ON COLUMN templates.name IS '模板名称';
COMMENT ON COLUMN templates.description IS '模板描述';
COMMENT ON COLUMN templates.category IS '模板分类（daily/travel/gratitude/dream/reading/work）';
COMMENT ON COLUMN templates.preview IS '预览图URL';
COMMENT ON COLUMN templates.content IS '模板内容';
COMMENT ON COLUMN templates.created_at IS '创建时间';

-- 2.6 创建 stickers 表
CREATE TABLE IF NOT EXISTS stickers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建 stickers 表索引
CREATE INDEX IF NOT EXISTS idx_stickers_category ON stickers(category);
CREATE INDEX IF NOT EXISTS idx_stickers_name ON stickers(name);

-- 添加 stickers 表注释
COMMENT ON TABLE stickers IS '贴纸表';
COMMENT ON COLUMN stickers.id IS '贴纸唯一标识';
COMMENT ON COLUMN stickers.name IS '贴纸名称';
COMMENT ON COLUMN stickers.url IS '贴纸图片URL';
COMMENT ON COLUMN stickers.category IS '贴纸分类（emoji/nature/food/activity）';
COMMENT ON COLUMN stickers.tags IS '标签数组';
COMMENT ON COLUMN stickers.created_at IS '创建时间';

-- 2.7 创建 diary_likes 表
CREATE TABLE IF NOT EXISTS diary_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diary_id UUID NOT NULL REFERENCES diaries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(diary_id, user_id)
);

-- 创建 diary_likes 表索引
CREATE INDEX IF NOT EXISTS idx_diary_likes_diary_id ON diary_likes(diary_id);
CREATE INDEX IF NOT EXISTS idx_diary_likes_user_id ON diary_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_diary_likes_created_at ON diary_likes(created_at DESC);

-- 添加 diary_likes 表注释
COMMENT ON TABLE diary_likes IS '日记点赞表';
COMMENT ON COLUMN diary_likes.id IS '点赞记录唯一标识';
COMMENT ON COLUMN diary_likes.diary_id IS '日记ID（外键）';
COMMENT ON COLUMN diary_likes.user_id IS '用户ID';
COMMENT ON COLUMN diary_likes.created_at IS '点赞时间';

-- ============================================
-- 3. 插入种子数据
-- ============================================

-- 3.1 插入主题数据（系统预置）
INSERT INTO themes (name, time, weather, mood, gradient, texture, preview) VALUES
  ('晨曦微光', 'morning', 'sunny', 'energetic', ARRAY['#FFE5B4', '#FFD700'], 'soft-glow', NULL),
  ('午后暖阳', 'afternoon', 'sunny', 'happy', ARRAY['#FFA500', '#FF8C00'], 'warm-light', NULL),
  ('黄昏余晖', 'evening', 'clear', 'calm', ARRAY['#FF6B6B', '#C44569'], 'sunset-glow', NULL),
  ('静谧夜空', 'night', 'clear', 'peaceful', ARRAY['#2C3E50', '#34495E'], 'starry-night', NULL),
  ('雨中漫步', 'afternoon', 'rainy', 'melancholic', ARRAY['#667EEA', '#764BA2'], 'rain-drops', NULL),
  ('云端梦境', 'morning', 'cloudy', 'dreamy', ARRAY['#A8DADC', '#457B9D'], 'soft-clouds', NULL),
  ('森林清晨', 'morning', 'clear', 'refreshed', ARRAY['#52B788', '#2D6A4F'], 'nature-fresh', NULL),
  ('海边日落', 'evening', 'clear', 'romantic', ARRAY['#F4A261', '#E76F51'], 'ocean-waves', NULL)
ON CONFLICT DO NOTHING;

-- 3.2 插入模板数据（系统预置）
INSERT INTO templates (name, description, category, preview, content) VALUES
  ('每日记录', '记录日常生活的点点滴滴', 'daily', NULL, '# 今天的日子

## 今日心情
[在这里描述你的心情]

## 发生的事
[记录今天发生的重要事情]

## 感悟与思考
[写下你的感悟]

## 明天计划
[计划明天要做的事]'),
  
  ('旅行日记', '记录旅途中的美好瞬间', 'travel', NULL, '# 旅行记录

## 目的地
[地点名称]

## 天气
[今日天气]

## 见闻
[记录看到的风景和有趣的事]

## 美食
[品尝的当地美食]

## 感受
[旅行的感受和收获]'),
  
  ('感恩日记', '记录值得感恩的人和事', 'gratitude', NULL, '# 感恩时刻

## 今天我感恩
1. [第一件感恩的事]
2. [第二件感恩的事]
3. [第三件感恩的事]

## 感恩的人
[感谢的人和原因]

## 美好瞬间
[今天最美好的时刻]'),
  
  ('梦境记录', '记录有趣的梦境', 'dream', NULL, '# 梦境日记

## 梦境概述
[简要描述梦境]

## 梦中场景
[详细描述梦中的场景]

## 梦中人物
[出现的人物]

## 情绪感受
[梦中的情绪]

## 醒来感受
[醒来后的想法]'),
  
  ('读书笔记', '记录阅读心得', 'reading', NULL, '# 读书笔记

## 书名
[书籍名称]

## 作者
[作者名字]

## 今日阅读
[阅读的章节或页数]

## 精彩摘录
[摘录喜欢的句子]

## 读后感
[阅读后的感想]'),
  
  ('工作总结', '记录工作进展和反思', 'work', NULL, '# 工作日志

## 今日任务
- [ ] [任务1]
- [ ] [任务2]
- [ ] [任务3]

## 完成情况
[描述完成的工作]

## 遇到的问题
[记录遇到的困难]

## 解决方案
[问题的解决方法]

## 明日计划
[明天的工作安排]')
ON CONFLICT DO NOTHING;

-- 3.3 插入贴纸数据（系统预置）

-- Emoji 类别
INSERT INTO stickers (name, url, category, tags) VALUES
  ('开心笑脸', '/stickers/emoji/happy.png', 'emoji', ARRAY['happy', 'smile']),
  ('大笑', '/stickers/emoji/laugh.png', 'emoji', ARRAY['laugh', 'joy']),
  ('爱心', '/stickers/emoji/heart.png', 'emoji', ARRAY['love', 'heart']),
  ('思考', '/stickers/emoji/thinking.png', 'emoji', ARRAY['thinking', 'wonder']),
  ('惊讶', '/stickers/emoji/surprised.png', 'emoji', ARRAY['surprised', 'wow']),
  ('哭泣', '/stickers/emoji/crying.png', 'emoji', ARRAY['sad', 'crying']),
  ('生气', '/stickers/emoji/angry.png', 'emoji', ARRAY['angry', 'mad']),
  ('困倦', '/stickers/emoji/sleepy.png', 'emoji', ARRAY['sleepy', 'tired'])
ON CONFLICT DO NOTHING;

-- Nature 类别
INSERT INTO stickers (name, url, category, tags) VALUES
  ('太阳', '/stickers/nature/sun.png', 'nature', ARRAY['sun', 'sunny', 'bright']),
  ('月亮', '/stickers/nature/moon.png', 'nature', ARRAY['moon', 'night']),
  ('星星', '/stickers/nature/star.png', 'nature', ARRAY['star', 'night']),
  ('云朵', '/stickers/nature/cloud.png', 'nature', ARRAY['cloud', 'sky']),
  ('雨滴', '/stickers/nature/rain.png', 'nature', ARRAY['rain', 'water']),
  ('彩虹', '/stickers/nature/rainbow.png', 'nature', ARRAY['rainbow', 'colorful']),
  ('花朵', '/stickers/nature/flower.png', 'nature', ARRAY['flower', 'nature']),
  ('树叶', '/stickers/nature/leaf.png', 'nature', ARRAY['leaf', 'green'])
ON CONFLICT DO NOTHING;

-- Food 类别
INSERT INTO stickers (name, url, category, tags) VALUES
  ('咖啡', '/stickers/food/coffee.png', 'food', ARRAY['coffee', 'drink']),
  ('蛋糕', '/stickers/food/cake.png', 'food', ARRAY['cake', 'dessert']),
  ('冰淇淋', '/stickers/food/icecream.png', 'food', ARRAY['icecream', 'sweet']),
  ('披萨', '/stickers/food/pizza.png', 'food', ARRAY['pizza', 'food']),
  ('汉堡', '/stickers/food/burger.png', 'food', ARRAY['burger', 'food']),
  ('寿司', '/stickers/food/sushi.png', 'food', ARRAY['sushi', 'japanese'])
ON CONFLICT DO NOTHING;

-- Activity 类别
INSERT INTO stickers (name, url, category, tags) VALUES
  ('音乐', '/stickers/activity/music.png', 'activity', ARRAY['music', 'song']),
  ('运动', '/stickers/activity/sport.png', 'activity', ARRAY['sport', 'exercise']),
  ('阅读', '/stickers/activity/reading.png', 'activity', ARRAY['reading', 'book']),
  ('旅行', '/stickers/activity/travel.png', 'activity', ARRAY['travel', 'trip']),
  ('电影', '/stickers/activity/movie.png', 'activity', ARRAY['movie', 'film']),
  ('游戏', '/stickers/activity/game.png', 'activity', ARRAY['game', 'play'])
ON CONFLICT DO NOTHING;

-- ============================================
-- 3.4 插入测试数据（可选）
-- ============================================
-- 
-- 以下是测试数据，使用真实的用户 UUID
-- 如果不需要测试数据，可以注释掉这部分
-- 
-- ============================================

DO $$
DECLARE
  test_user_id UUID := '2473b9a8-fd7f-4d67-b97d-e094718d22e2';
  diary_id_1 UUID;
  theme_id UUID;
BEGIN
  -- 插入测试日记数据
  INSERT INTO diaries (user_id, title, content, mood, scene, tags, attachments, weather, visibility, created_at)
  VALUES
    (test_user_id, '美好的一天', '今天天气很好，心情也很好。早上去公园散步，看到了美丽的日出。下午和朋友喝了咖啡，聊了很多有趣的话题。', 'happy', 'outdoor', ARRAY['散步', '朋友', '咖啡'], ARRAY[]::TEXT[], '{"temperature": 25, "condition": "晴朗", "location": "北京"}'::JSONB, 'public', NOW() - INTERVAL '2 days'),
    (test_user_id, '平静的夜晚', '今晚在家看书，读了一本很有意思的小说。窗外下着小雨，听着雨声特别放松。', 'calm', 'home', ARRAY['阅读', '雨天', '放松'], ARRAY[]::TEXT[], '{"temperature": 18, "condition": "小雨", "location": "北京"}'::JSONB, 'private', NOW() - INTERVAL '1 day'),
    (test_user_id, '工作日志', '今天完成了一个重要的项目，团队合作很顺利。虽然有些累，但很有成就感。', 'excited', 'work', ARRAY['工作', '项目', '团队'], ARRAY[]::TEXT[], '{"temperature": 22, "condition": "多云", "location": "北京"}'::JSONB, 'private', NOW());

  -- 插入测试记录数据
  INSERT INTO records (user_id, type, content, mood, scene, tags, attachments, metadata, is_draft, created_at)
  VALUES
    (test_user_id, 'text', '今天学到了一个新的编程技巧，感觉很有用！', 'happy', 'work', ARRAY['学习', '编程'], ARRAY[]::TEXT[], NULL, false, NOW() - INTERVAL '3 hours'),
    (test_user_id, 'text', '午餐吃了很好吃的日料，心情不错。', 'happy', 'outdoor', ARRAY['美食', '日料'], ARRAY[]::TEXT[], NULL, false, NOW() - INTERVAL '5 hours'),
    (test_user_id, 'photo', '公园的风景真美', 'calm', 'outdoor', ARRAY['风景', '公园'], ARRAY['/uploads/photo1.jpg', '/uploads/photo2.jpg'], NULL, false, NOW() - INTERVAL '1 day'),
    (test_user_id, 'voice', '', 'excited', 'home', ARRAY['语音记录'], ARRAY['/uploads/voice1.mp3'], '{"duration": 45}'::JSONB, false, NOW() - INTERVAL '6 hours');

  -- 插入用户主题偏好（选择第一个主题）
  SELECT id INTO theme_id FROM themes LIMIT 1;
  IF theme_id IS NOT NULL THEN
    INSERT INTO user_themes (user_id, theme_id, applied_at)
    VALUES (test_user_id, theme_id, NOW())
    ON CONFLICT (user_id) DO UPDATE SET theme_id = EXCLUDED.theme_id, applied_at = EXCLUDED.applied_at;
  END IF;

  -- 为公开日记添加点赞（模拟其他用户点赞）
  SELECT id INTO diary_id_1 FROM diaries WHERE user_id = test_user_id AND visibility = 'public' LIMIT 1;
  IF diary_id_1 IS NOT NULL THEN
    INSERT INTO diary_likes (diary_id, user_id, created_at)
    VALUES
      (diary_id_1, gen_random_uuid(), NOW() - INTERVAL '1 hour'),
      (diary_id_1, gen_random_uuid(), NOW() - INTERVAL '30 minutes'),
      (diary_id_1, gen_random_uuid(), NOW() - INTERVAL '15 minutes')
    ON CONFLICT DO NOTHING;
  END IF;

  RAISE NOTICE '✓ 测试数据插入完成！';
  RAISE NOTICE '✓ 用户 ID: %', test_user_id;
  RAISE NOTICE '✓ 已创建 3 条日记、4 条记录、1 个主题偏好、3 个点赞';
END $$;

-- ============================================
-- 4. 验证数据
-- ============================================

-- 查看所有表的记录数
SELECT 
  'diaries' as table_name, 
  (SELECT COUNT(*) FROM diaries) as count
UNION ALL
SELECT 
  'records' as table_name, 
  (SELECT COUNT(*) FROM records) as count
UNION ALL
SELECT 
  'themes' as table_name, 
  (SELECT COUNT(*) FROM themes) as count
UNION ALL
SELECT 
  'user_themes' as table_name, 
  (SELECT COUNT(*) FROM user_themes) as count
UNION ALL
SELECT 
  'templates' as table_name, 
  (SELECT COUNT(*) FROM templates) as count
UNION ALL
SELECT 
  'stickers' as table_name, 
  (SELECT COUNT(*) FROM stickers) as count
UNION ALL
SELECT 
  'diary_likes' as table_name, 
  (SELECT COUNT(*) FROM diary_likes) as count
ORDER BY table_name;

-- 显示数据统计摘要
SELECT 
  (SELECT COUNT(*) FROM diaries) as diaries_count,
  (SELECT COUNT(*) FROM records) as records_count,
  (SELECT COUNT(*) FROM themes) as themes_count,
  (SELECT COUNT(*) FROM templates) as templates_count,
  (SELECT COUNT(*) FROM stickers) as stickers_count,
  (SELECT COUNT(*) FROM user_themes) as user_themes_count,
  (SELECT COUNT(*) FROM diary_likes) as diary_likes_count;

-- 显示所有主题
SELECT name, time, weather, mood FROM themes ORDER BY created_at;

-- 显示所有模板分类
SELECT category, COUNT(*) as count FROM templates GROUP BY category ORDER BY category;

-- 显示所有贴纸分类
SELECT category, COUNT(*) as count FROM stickers GROUP BY category ORDER BY category;

-- ============================================
-- 设置完成！
-- ============================================
-- 
-- ✓ 数据库表已创建：
--   • diaries - 日记表
--   • records - 记录表
--   • themes - 主题表
--   • user_themes - 用户主题偏好表
--   • templates - 模板表
--   • stickers - 贴纸表
--   • diary_likes - 日记点赞表
-- 
-- ✓ 系统预置数据已插入：
--   • 8 个主题
--   • 6 个模板
--   • 30 个贴纸
-- 
-- ✓ 测试数据已插入（用户 ID: 2473b9a8-fd7f-4d67-b97d-e094718d22e2）：
--   • 3 条日记（1 条公开，2 条私密）
--   • 4 条记录（2 条文字，1 条图片，1 条语音）
--   • 1 个用户主题偏好
--   • 3 个点赞记录
-- 
-- 下一步：
-- 1. 启动后端服务器：npm run dev
-- 2. 访问 API 文档：http://localhost:4000/api-docs
-- 3. 开始使用 API 接口
-- 
-- ============================================
