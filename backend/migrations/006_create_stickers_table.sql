-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 stickers 表用于存储贴纸
-- ============================================

-- 创建 stickers 表
CREATE TABLE IF NOT EXISTS stickers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_stickers_category ON stickers(category);
CREATE INDEX IF NOT EXISTS idx_stickers_name ON stickers(name);

-- 添加注释
COMMENT ON TABLE stickers IS '贴纸表';
COMMENT ON COLUMN stickers.id IS '贴纸唯一标识';
COMMENT ON COLUMN stickers.name IS '贴纸名称';
COMMENT ON COLUMN stickers.url IS '贴纸图片URL';
COMMENT ON COLUMN stickers.category IS '贴纸分类（如：emoji, nature, food）';
COMMENT ON COLUMN stickers.tags IS '标签数组';
COMMENT ON COLUMN stickers.created_at IS '创建时间';
