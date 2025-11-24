-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 themes 表用于存储主题
-- ============================================

-- 创建 themes 表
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

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_themes_name ON themes(name);
CREATE INDEX IF NOT EXISTS idx_themes_mood ON themes(mood);

-- 添加注释
COMMENT ON TABLE themes IS '主题表，存储可用的视觉主题';
COMMENT ON COLUMN themes.id IS '主题唯一标识';
COMMENT ON COLUMN themes.name IS '主题名称';
COMMENT ON COLUMN themes.time IS '时间段（如：morning, afternoon, evening, night）';
COMMENT ON COLUMN themes.weather IS '天气类型（如：sunny, rainy, cloudy）';
COMMENT ON COLUMN themes.mood IS '情绪类型（如：happy, calm, sad）';
COMMENT ON COLUMN themes.gradient IS '渐变色数组';
COMMENT ON COLUMN themes.texture IS '纹理类型';
COMMENT ON COLUMN themes.preview IS '预览图URL';
COMMENT ON COLUMN themes.created_at IS '创建时间';
