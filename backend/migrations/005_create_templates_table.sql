-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 templates 表用于存储日记模板
-- ============================================

-- 创建 templates 表
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  preview TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_templates_category ON templates(category);
CREATE INDEX IF NOT EXISTS idx_templates_name ON templates(name);

-- 添加注释
COMMENT ON TABLE templates IS '日记模板表';
COMMENT ON COLUMN templates.id IS '模板唯一标识';
COMMENT ON COLUMN templates.name IS '模板名称';
COMMENT ON COLUMN templates.description IS '模板描述';
COMMENT ON COLUMN templates.category IS '模板分类（如：daily, travel, gratitude）';
COMMENT ON COLUMN templates.preview IS '预览图URL';
COMMENT ON COLUMN templates.content IS '模板内容';
COMMENT ON COLUMN templates.created_at IS '创建时间';
