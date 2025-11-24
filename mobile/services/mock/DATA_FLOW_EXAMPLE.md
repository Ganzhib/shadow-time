# Record → Diary 数据流详解

## 📊 完整数据流示例

### 1️⃣ 用户创建文字记录

```typescript
// 📱 在记录页面 (app/(tabs)/record.tsx)
import api from '@/services';

const handleCreateRecord = async () => {
  const record = await api.record.createText({
    content: '今天天气真好，心情也很愉快！',
    mood: 'joy',
    scene: 'outdoor',
    tags: ['sunny', 'happy']
  });
  
  console.log('Record created:', record.id);
};
```

### 2️⃣ 服务层路由

```typescript
// 📂 mobile/services/index.ts
import { mockRecordAPI } from './mock/record';
import { realRecordAPI } from './api/record';

const useMock = process.env.EXPO_PUBLIC_USE_MOCK === 'true';

export const api = {
  record: useMock ? mockRecordAPI : realRecordAPI,
  // ...
};

export default api;
```

**数据流：**
```
api.record.createText()
    ↓
useMock = true
    ↓
调用 mockRecordAPI.createText()
```

### 3️⃣ Mock Record API 处理

```typescript
// 📂 mobile/services/mock/record/index.ts

import { mockDiaries } from '../diary/mockData';

/**
 * 辅助函数：将 Record 转换为 Diary
 */
const convertRecordToDiary = (record: RecordEntry): Diary => {
  // 根据记录类型生成标题
  let title = '';
  if (record.type === 'text') {
    title = record.content?.substring(0, 20) || '文字记录';
    if (record.content && record.content.length > 20) {
      title += '...';
    }
  } else if (record.type === 'voice') {
    title = `语音记录 ${record.duration ? `(${record.duration}秒)` : ''}`;
  } else if (record.type === 'photo') {
    title = `照片记录 (${record.attachments.length}张)`;
  }

  // 创建 Diary 对象
  return {
    id: generateId(),
    userId: record.userId,
    title,
    content: record.content || '',
    mood: record.mood,
    scene: record.scene,
    tags: record.tags,
    attachments: record.attachments,
    visibility: 'private',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

/**
 * 创建文字记录
 */
export const createText = async (input: TextRecordInput): Promise<RecordEntry> => {
  await delay(200); // 模拟网络延迟

  const now = new Date().toISOString();
  
  // 步骤 1: 创建 Record 对象
  const record: RecordEntry = {
    id: generateId(),
    userId: MOCK_USER_ID,
    type: 'text',
    content: input.content,
    mood: input.mood,
    scene: input.scene,
    tags: input.tags || [],
    attachments: [],
    isDraft: input.isDraft || false,
    createdAt: now,
    updatedAt: now,
  };

  // 步骤 2: 如果不是草稿，自动转换为 Diary
  if (!record.isDraft) {
    records.push(record);
    
    // 🔄 关键步骤：自动转换
    const diary = convertRecordToDiary(record);
    mockDiaries.push(diary); // 直接修改共享数组
    
    console.log(`✨ Record ${record.id} auto-converted to Diary ${diary.id}`);
  }

  // 步骤 3: 返回 Record
  return record;
};
```

**数据流：**
```
createText({ content: '今天天气真好...', mood: 'joy' })
    ↓
创建 Record 对象
{
  id: 'rec-abc123',
  type: 'text',
  content: '今天天气真好，心情也很愉快！',
  mood: 'joy',
  isDraft: false
}
    ↓
调用 convertRecordToDiary(record)
    ↓
生成 Diary 对象
{
  id: 'diary-xyz789',
  title: '今天天气真好，心情也很愉快！',
  content: '今天天气真好，心情也很愉快！',
  mood: 'joy',
  visibility: 'private'
}
    ↓
mockDiaries.push(diary)
    ↓
返回 Record 对象
```

### 4️⃣ 共享数据存储

```typescript
// 📂 mobile/services/mock/diary/mockData.ts

/**
 * 共享的 mock diary 数据存储
 * 这个数组被 Record 和 Diary 模块共同访问
 */
export const mockDiaries: Diary[] = [
  // 初始的 mock 数据
  {
    id: 'diary-1',
    title: '晨间冥想',
    content: '2025.11.18 清晨...',
    mood: 'joy',
    // ...
  },
  // ... 更多初始数据
];

// 当 Record 创建时，新的 Diary 会被 push 到这个数组
// mockDiaries.push(newDiary);
```

**数据流：**
```
初始状态:
mockDiaries = [diary-1, diary-2, diary-3, ...]
    ↓
Record 创建后:
mockDiaries = [diary-1, diary-2, diary-3, ..., diary-xyz789 (新增)]
```

### 5️⃣ 用户查看日记列表

```typescript
// 📱 在我的日记页面 (app/(tabs)/my-diary.tsx)
import api from '@/services';

const MyDiaryScreen = () => {
  const [diaries, setDiaries] = useState([]);

  useEffect(() => {
    loadDiaries();
  }, []);

  const loadDiaries = async () => {
    const response = await api.diary.list({ page: 1, pageSize: 20 });
    setDiaries(response.data);
  };

  return (
    <DiaryTimeline diaries={diaries} />
  );
};
```

### 6️⃣ Mock Diary API 返回数据

```typescript
// 📂 mobile/services/mock/diary/index.ts

import { mockDiaries } from './mockData';

export const mockDiaryAPI = {
  /**
   * 获取日记列表
   */
  async list(query: DiaryListQuery): Promise<DiaryListResponse> {
    await delay(200);

    // 从共享数组读取数据
    let filtered = [...mockDiaries];

    // 应用过滤条件
    if (query.mood) {
      filtered = filtered.filter(d => d.mood === query.mood);
    }
    if (query.search) {
      filtered = filtered.filter(d => 
        d.title.includes(query.search) || 
        d.content.includes(query.search)
      );
    }

    // 排序（最新的在前）
    filtered.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    // 分页
    const page = query.page || 1;
    const pageSize = query.pageSize || 20;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const data = filtered.slice(start, end);

    return {
      data,
      total: filtered.length,
      page,
      pageSize,
      hasMore: end < filtered.length,
    };
  },
};
```

**数据流：**
```
api.diary.list({ page: 1, pageSize: 20 })
    ↓
从 mockDiaries 读取数据
    ↓
应用过滤和排序
    ↓
返回分页结果
{
  data: [
    { id: 'diary-xyz789', title: '今天天气真好...', ... }, // 新创建的
    { id: 'diary-3', title: '午后咖啡', ... },
    { id: 'diary-2', title: '雨夜 coding', ... },
    { id: 'diary-1', title: '晨间冥想', ... },
  ],
  total: 8,
  page: 1,
  pageSize: 20,
  hasMore: false
}
```

### 7️⃣ UI 展示

```typescript
// 📂 mobile/features/diary/DiaryTimeline.tsx

export const DiaryTimeline = ({ diaries }) => {
  return (
    <ScrollView>
      {diaries.map(diary => (
        <DiaryCard 
          key={diary.id}
          diary={diary}
          // 新创建的日记会显示在列表顶部
        />
      ))}
    </ScrollView>
  );
};
```

## 🔄 完整时序图

```
用户                记录页面              Record API           mockDiaries          Diary API           日记页面
 │                    │                      │                      │                    │                  │
 │  点击"保存记录"      │                      │                      │                    │                  │
 │─────────────────>│                      │                      │                    │                  │
 │                    │  createText()        │                      │                    │                  │
 │                    │─────────────────────>│                      │                    │                  │
 │                    │                      │  创建 Record         │                    │                  │
 │                    │                      │─────────────────────>│                    │                  │
 │                    │                      │                      │                    │                  │
 │                    │                      │  convertRecordToDiary()                   │                  │
 │                    │                      │─────────────────────>│                    │                  │
 │                    │                      │                      │                    │                  │
 │                    │                      │  push(diary)         │                    │                  │
 │                    │                      │─────────────────────>│                    │                  │
 │                    │                      │                      │                    │                  │
 │                    │  return Record       │                      │                    │                  │
 │                    │<─────────────────────│                      │                    │                  │
 │                    │                      │                      │                    │                  │
 │  显示成功提示        │                      │                      │                    │                  │
 │<─────────────────│                      │                      │                    │                  │
 │                    │                      │                      │                    │                  │
 │  切换到日记 Tab     │                      │                      │                    │                  │
 │─────────────────────────────────────────────────────────────────────────────────────>│                  │
 │                    │                      │                      │                    │  list()          │
 │                    │                      │                      │                    │<─────────────────│
 │                    │                      │                      │  读取数据           │                  │
 │                    │                      │                      │<───────────────────│                  │
 │                    │                      │                      │                    │                  │
 │                    │                      │                      │  返回列表           │                  │
 │                    │                      │                      │────────────────────>│                  │
 │                    │                      │                      │                    │                  │
 │                    │                      │                      │                    │  显示日记列表      │
 │                    │                      │                      │                    │─────────────────>│
 │                    │                      │                      │                    │                  │
 │  看到新创建的日记    │                      │                      │                    │                  │
 │<─────────────────────────────────────────────────────────────────────────────────────────────────────────│
```

## 🎯 关键点总结

### 1. 共享数据存储
```typescript
// mockData.ts 导出可变数组
export const mockDiaries: Diary[] = [...];

// Record 模块导入并修改
import { mockDiaries } from '../diary/mockData';
mockDiaries.push(newDiary);

// Diary 模块导入并读取
import { mockDiaries } from './mockData';
return [...mockDiaries];
```

### 2. 自动转换逻辑
```typescript
if (!record.isDraft) {
  // 保存 Record
  records.push(record);
  
  // 自动创建 Diary
  const diary = convertRecordToDiary(record);
  mockDiaries.push(diary);
}
```

### 3. 数据同步
- Record 和 Diary 共享同一个 `mockDiaries` 数组引用
- Record 创建时直接 push 到数组
- Diary 读取时从同一个数组获取
- 实现了实时同步

### 4. 避免循环依赖
```
❌ 错误方式:
record/index.ts → diary/index.ts → record/index.ts (循环依赖)

✅ 正确方式:
record/index.ts → diary/mockData.ts
diary/index.ts → diary/mockData.ts
(两者都依赖 mockData.ts，但不互相依赖)
```

## 📊 内存状态变化

```typescript
// 初始状态
mockDiaries = [
  { id: 'diary-1', title: '晨间冥想', ... },
  { id: 'diary-2', title: '雨夜 coding', ... },
]

// 用户创建文字记录
await api.record.createText({ content: '今天天气真好...', mood: 'joy' });

// 内存状态更新
mockDiaries = [
  { id: 'diary-1', title: '晨间冥想', ... },
  { id: 'diary-2', title: '雨夜 coding', ... },
  { id: 'diary-xyz789', title: '今天天气真好，心情也很愉快！', ... }, // 新增
]

// 用户查询日记列表
const response = await api.diary.list({});

// 返回结果（按时间倒序）
response.data = [
  { id: 'diary-xyz789', title: '今天天气真好...', ... }, // 最新的在前
  { id: 'diary-2', title: '雨夜 coding', ... },
  { id: 'diary-1', title: '晨间冥想', ... },
]
```

## 🔍 调试技巧

### 查看数据流
```typescript
// 在 Record 创建时
console.log('Before:', mockDiaries.length);
const diary = convertRecordToDiary(record);
mockDiaries.push(diary);
console.log('After:', mockDiaries.length);
console.log('New diary:', diary);

// 在 Diary 列表查询时
console.log('Fetching diaries, total:', mockDiaries.length);
console.log('Diaries:', mockDiaries.map(d => d.title));
```

### 验证同步
```typescript
// 测试代码
const before = (await api.diary.list({})).total;
await api.record.createText({ content: 'test', mood: 'joy' });
const after = (await api.diary.list({})).total;
console.log('Synced:', after === before + 1); // 应该是 true
```

---

**数据流文档** | 最后更新：2025-11-24

**作者**: 甘智斌
