-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 records 表用于存储记录
-- ============================================

-- 创建 records 表
CREATE TABLE IF NOT EXISTS records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('text', 'voice', 'photo')),
  content TEXT,
  mood TEXT,
  scene TEXT,
  tags TEXT[],
  attachments TEXT[],
  metadata JSONB,
  is_draft BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_records_user_id ON records(user_id);
CREATE INDEX IF NOT EXISTS idx_records_created_at ON records(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_records_is_draft ON records(is_draft);
CREATE INDEX IF NOT EXISTS idx_records_type ON records(type);
CREATE INDEX IF NOT EXISTS idx_records_mood ON records(mood);

-- 添加注释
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

-- 创建更新时间触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_records_updated_at BEFORE UPDATE ON records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
