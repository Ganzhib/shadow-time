# Record → Diary 集成快速开始

## 🚀 5分钟快速理解

### 核心概念

**一句话总结：** 用户创建 Record（记录）时，系统自动创建对应的 Diary（日记）条目。

### 使用示例

```typescript
import api from '@/services';

// 1. 创建文字记录
const record = await api.record.createText({
  content: '今天天气真好！',
  mood: 'joy',
  scene: 'outdoor'
});

// ✨ 此时已自动创建了对应的日记

// 2. 查询日记列表
const diaries = await api.diary.list({});
// 刚才创建的记录已经出现在日记列表中！
```

### 三种记录类型

| 类型 | API 方法 | 自动生成的日记标题 |
|-----|---------|------------------|
| 文字 | `createText()` | 内容前20字符 + "..." |
| 语音 | `createVoice()` | "语音记录 (X秒)" |
| 照片 | `createPhoto()` | "照片记录 (X张)" |

### 草稿功能

```typescript
// 创建草稿（不会自动转换为日记）
await api.record.createText({
  content: '这是草稿',
  mood: 'calm',
  isDraft: true  // 👈 关键参数
});
```

## 📁 相关文件

- **实现代码：** `mobile/services/mock/record/index.ts`
- **详细文档：** `mobile/services/RECORD_DIARY_INTEGRATION.md`
- **测试文件：** `mobile/services/__tests__/record-diary-integration.test.ts`

## 🎯 前端开发建议

### 记录成功后的 UI 提示

```typescript
const handleCreateRecord = async () => {
  try {
    await api.record.createText({ content, mood });
    
    // 显示成功提示
    Alert.alert(
      '记录成功 ✨',
      '你的心情已保存到日记',
      [
        { text: '继续记录' },
        { 
          text: '查看日记', 
          onPress: () => navigation.navigate('my-diary')
        }
      ]
    );
  } catch (error) {
    Alert.alert('记录失败', error.message);
  }
};
```

## 🔍 调试技巧

### 查看转换日志

打开浏览器控制台，创建记录时会看到：

```
✨ Record abc123 auto-converted to Diary xyz789
```

### 验证数据同步

```typescript
// 创建记录前
const beforeCount = (await api.diary.list({})).data.length;

// 创建记录
await api.record.createText({ content: 'test', mood: 'joy' });

// 创建记录后
const afterCount = (await api.diary.list({})).data.length;

console.log(afterCount === beforeCount + 1); // 应该是 true
```

## ❓ 常见问题

**Q: 为什么我的记录没有出现在日记列表？**
A: 检查是否设置了 `isDraft: true`，草稿不会自动转换。

**Q: 可以修改自动生成的日记标题吗？**
A: 可以！在日记详情页编辑即可，不会影响原始 Record。

**Q: 删除日记会删除 Record 吗？**
A: 目前不会。Record 作为原始记录保留。

**Q: 语音/照片记录的内容在哪里？**
A: 在 `attachments` 字段中，包含文件的 URL。

## 📚 更多信息

详细的技术文档和实现细节，请查看：
- `RECORD_DIARY_INTEGRATION.md` - 完整集成说明
- `IMPLEMENTATION_SUMMARY.md` - 实现总结

---

**快速开始指南** | 最后更新：2025-11-24
**作者**：甘智斌
