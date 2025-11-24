-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 diary_likes 表用于存储日记点赞
-- ============================================

-- 创建 diary_likes 表
CREATE TABLE IF NOT EXISTS diary_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  diary_id UUID NOT NULL REFERENCES diaries(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(diary_id, user_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_diary_likes_diary_id ON diary_likes(diary_id);
CREATE INDEX IF NOT EXISTS idx_diary_likes_user_id ON diary_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_diary_likes_created_at ON diary_likes(created_at DESC);

-- 添加注释
COMMENT ON TABLE diary_likes IS '日记点赞表';
COMMENT ON COLUMN diary_likes.id IS '点赞记录唯一标识';
COMMENT ON COLUMN diary_likes.diary_id IS '日记ID（外键）';
COMMENT ON COLUMN diary_likes.user_id IS '用户ID';
COMMENT ON COLUMN diary_likes.created_at IS '点赞时间';
