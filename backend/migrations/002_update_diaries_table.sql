-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 更新 diaries 表，添加新字段
-- ============================================

-- 添加 scene 字段（场景）
ALTER TABLE diaries ADD COLUMN IF NOT EXISTS scene TEXT;

-- 添加 weather 字段（天气信息）
ALTER TABLE diaries ADD COLUMN IF NOT EXISTS weather JSONB;

-- 添加 attachments 字段（附件）
ALTER TABLE diaries ADD COLUMN IF NOT EXISTS attachments TEXT[];

-- 添加索引
CREATE INDEX IF NOT EXISTS idx_diaries_user_id ON diaries(user_id);
CREATE INDEX IF NOT EXISTS idx_diaries_created_at ON diaries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_diaries_mood ON diaries(mood);
CREATE INDEX IF NOT EXISTS idx_diaries_visibility ON diaries(visibility);

-- 添加注释
COMMENT ON COLUMN diaries.scene IS '场景标签';
COMMENT ON COLUMN diaries.weather IS '天气信息JSON';
COMMENT ON COLUMN diaries.attachments IS '附件URL数组';

-- 创建更新时间触发器（如果不存在）
CREATE TRIGGER update_diaries_updated_at BEFORE UPDATE ON diaries
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
