-- ============================================
-- Shadow-Time 数据库迁移脚本
-- 创建 user_themes 表用于存储用户主题偏好
-- ============================================

-- 创建 user_themes 表
CREATE TABLE IF NOT EXISTS user_themes (
  user_id UUID PRIMARY KEY,
  theme_id UUID NOT NULL REFERENCES themes(id) ON DELETE CASCADE,
  applied_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_user_themes_theme_id ON user_themes(theme_id);

-- 添加注释
COMMENT ON TABLE user_themes IS '用户主题偏好表';
COMMENT ON COLUMN user_themes.user_id IS '用户ID（主键）';
COMMENT ON COLUMN user_themes.theme_id IS '主题ID（外键）';
COMMENT ON COLUMN user_themes.applied_at IS '应用时间';
