# Record → Diary 自动转换机制

## 📖 概述

本文档说明【记录】功能和【我的日记】功能之间的数据流转机制。

## 🎯 设计理念

**用户心智模型：**
- 用户在【记录】Tab 快速记录当下的情绪和瞬间
- 记录完成后，自动保存到【我的日记】
- 用户可以在【我的日记】Tab 回顾和管理所有记录

**技术实现：**
- Record = 原始记录数据（包含音频文件、照片等）
- Diary = 展示用的结构化日记数据
- 创建 Record 时，后端自动生成对应的 Diary 条目

## 🔄 数据流转

```
用户操作                后端处理                    前端展示
────────────────────────────────────────────────────────────
【记录】Tab
  ├─ 文字记录  ──────→  创建 Record (text)  ──→  自动创建 Diary
  ├─ 语音记录  ──────→  创建 Record (voice) ──→  自动创建 Diary
  └─ 照片记录  ──────→  创建 Record (photo) ──→  自动创建 Diary
                              ↓
                        保存到数据库
                              ↓
【我的日记】Tab  ←──────  查询 Diary 列表  ←──  立即可见
```

## 💾 数据结构映射

### Record → Diary 转换规则

| Record 字段 | Diary 字段 | 转换规则 |
|------------|-----------|---------|
| `type: 'text'` | `title` | 取 content 前 20 字符 + "..." |
| `type: 'voice'` | `title` | "语音记录 (X秒)" |
| `type: 'photo'` | `title` | "照片记录 (X张)" |
| `content` | `content` | 直接复制 |
| `mood` | `mood` | 直接复制 |
| `scene` | `scene` | 直接复制 |
| `tags` | `tags` | 直接复制 |
| `attachments` | `attachments` | 直接复制（音频/照片URL） |
| - | `visibility` | 默认 'private' |

### 示例

**文字记录：**
```typescript
// Record
{
  type: 'text',
  content: '今天天气真好，心情也很愉快！',
  mood: 'joy',
  scene: 'outdoor',
  tags: ['sunny', 'happy']
}

// 自动生成的 Diary
{
  title: '今天天气真好，心情也很愉快！',
  content: '今天天气真好，心情也很愉快！',
  mood: 'joy',
  scene: 'outdoor',
  tags: ['sunny', 'happy'],
  visibility: 'private'
}
```

**语音记录：**
```typescript
// Record
{
  type: 'voice',
  mood: 'calm',
  duration: 45,
  attachments: ['https://cdn.example.com/voice/abc123.m4a']
}

// 自动生成的 Diary
{
  title: '语音记录 (45秒)',
  content: '',
  mood: 'calm',
  attachments: ['https://cdn.example.com/voice/abc123.m4a'],
  visibility: 'private'
}
```

**照片记录：**
```typescript
// Record
{
  type: 'photo',
  content: '美好的一天',
  mood: 'excited',
  attachments: [
    'https://cdn.example.com/photo/1.jpg',
    'https://cdn.example.com/photo/2.jpg'
  ]
}

// 自动生成的 Diary
{
  title: '照片记录 (2张)',
  content: '美好的一天',
  mood: 'excited',
  attachments: [
    'https://cdn.example.com/photo/1.jpg',
    'https://cdn.example.com/photo/2.jpg'
  ],
  visibility: 'private'
}
```

## 🎨 用户体验流程

### 1. 记录完成提示

用户完成记录后，显示成功提示：

```typescript
Alert.alert(
  '记录成功 ✨',
  '你的心情已保存到日记',
  [
    { text: '继续记录', style: 'cancel' },
    { 
      text: '查看日记', 
      onPress: () => navigation.navigate('my-diary')
    }
  ]
);
```

### 2. 日记列表自动刷新

- 用户点击"查看日记"后，导航到【我的日记】Tab
- 日记列表自动显示最新创建的记录
- 可选：高亮显示新创建的日记（3秒后取消高亮）

### 3. 草稿功能

- 如果用户创建 Record 时设置 `isDraft: true`
- 则**不会**自动创建 Diary
- 草稿保存在 Record 表中，用户可以稍后继续编辑

## 🔧 Mock 实现

在 `mobile/services/mock/record/index.ts` 中，我们模拟了这个自动转换行为：

```typescript
export const createText = async (input: TextRecordInput): Promise<RecordEntry> => {
  // ... 创建 Record
  
  if (!record.isDraft) {
    records.push(record);
    
    // 🔄 自动转换为 Diary（模拟后端行为）
    const diary = convertRecordToDiary(record);
    mockDiaries.push(diary);
    
    console.log(`✨ Record ${record.id} auto-converted to Diary ${diary.id}`);
  }
  
  return record;
};
```

## 🚀 后端实现建议

### API 端点

**POST /api/records/text**
```typescript
// 请求
{
  content: string;
  mood: string;
  scene?: string;
  tags?: string[];
  isDraft?: boolean;
}

// 响应
{
  record: RecordEntry;
  diaryId?: string;  // 如果不是草稿，返回自动创建的 Diary ID
  message: string;
}
```

### 数据库操作

```typescript
async function createTextRecord(input: TextRecordInput) {
  // 1. 创建 Record
  const record = await db.records.create({
    type: 'text',
    content: input.content,
    mood: input.mood,
    // ...
  });
  
  let diaryId = null;
  
  // 2. 如果不是草稿，自动创建 Diary
  if (!input.isDraft) {
    const diary = await db.diaries.create({
      title: generateTitle(record),
      content: record.content,
      mood: record.mood,
      // ...
      recordId: record.id  // 关联 Record
    });
    
    diaryId = diary.id;
  }
  
  return { record, diaryId };
}
```

## ✅ 优点

1. **用户体验流畅** - 记录即日记，无需额外操作
2. **概念简单** - 用户不需要理解 Record 和 Diary 的区别
3. **数据完整** - Record 保留原始数据，Diary 提供展示视图
4. **支持草稿** - 用户可以选择保存草稿，稍后完善

## 🤔 注意事项

1. **数据一致性** - Record 和 Diary 需要保持同步
2. **删除操作** - 删除 Diary 时，是否同时删除 Record？（建议保留 Record）
3. **编辑操作** - 编辑 Diary 时，是否同步更新 Record？（建议不同步，Diary 可以独立编辑）
4. **性能考虑** - 创建 Record 时需要额外创建 Diary，注意数据库事务处理

## 📝 未来扩展

1. **多 Record 合并** - 允许用户将多个 Record 合并成一篇 Diary
2. **Record 历史** - 在 Diary 详情页显示关联的 Record 历史
3. **智能标题** - 使用 AI 为语音/照片记录生成更智能的标题
4. **情绪分析** - 基于 Record 内容自动识别情绪

---

**最后更新：** 2025-11-24
**维护者：** 甘智斌
