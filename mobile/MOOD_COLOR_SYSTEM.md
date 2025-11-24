# 情绪颜色系统说明

## 概述

Shadow Time 使用情绪颜色系统，让卡片颜色与情绪强绑定，直接传递氛围感。

## 情绪色定义

所有情绪色定义在 `mobile/constants/theme.ts` 中：

```typescript
export const MoodColors: Record<MoodType, string> = {
  happy: '#FFE0B2',      // 开心：浅橙
  joy: '#FFE0B2',        // 喜悦：浅橙
  calm: '#C8E6C9',       // 平静：浅绿 ✅
  focus: '#B2DFDB',      // 专注：浅青
  excited: '#FFD54F',    // 兴奋：金黄
  healing: '#E1BEE7',    // 治愈：浅紫
  irritated: '#FFCDD2',  // 烦躁：浅红
  sad: '#BBDEFB',        // 难过：浅灰蓝
  tired: '#D7CCC8',      // 疲惫：浅棕
  surprised: '#FFF9C4',  // 惊喜：浅黄
  normal: '#F5F5F5',     // 普通：浅灰
};
```

## "雨夜 coding" 示例

### 数据定义

"雨夜 coding" 这条日记在多个地方使用，情绪都是 `calm`（平静）：

#### 1. Diary Mock 数据
```typescript
// mobile/services/mock/diary/index.ts
{
  id: 'diary-2',
  title: '雨夜 coding',
  content: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
  mood: 'calm',  // ✅ 平静 -> 浅绿色 #C8E6C9
  scene: 'chill',
  tags: ['rain', 'coding', 'chill'],
}
```

#### 2. Atmosphere Mock 数据（公开日记）
```typescript
// mobile/services/mock/atmosphere/index.ts

// 公开日记 1
{
  id: 'public-1',
  username: '小李',
  title: '海边散步',
  content: '落日把海浪染成米金色，我把脚步调成 0.75 倍速。',
  mood: 'joy',  // ✅ 喜悦 -> 浅橙色 #FFE0B2
  tags: ['海边', '落日'],
}

// 公开日记 2
{
  id: 'public-2',
  username: '小王',
  title: '雨夜 coding',
  content: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
  mood: 'calm',  // ✅ 平静 -> 浅绿色 #C8E6C9
  tags: ['雨夜', 'coding'],
}

// 公开日记 3
{
  id: 'public-3',
  username: '小张',
  title: '午后咖啡',
  content: '咖啡香和键盘声在午后的光里交织。',
  mood: 'focus',  // ✅ 专注 -> 浅青色 #B2DFDB
  tags: ['咖啡', '工作'],
}
```

### 显示效果

当这条日记在以下组件中显示时，卡片背景色都会是 **浅绿色 (#C8E6C9)**：

1. **日记时间轴** (`DiaryTimeline.tsx`)
   - 使用 `<MoodCard mood="calm" ... />`
   - 卡片背景自动显示浅绿色

2. **公开日记** (`PublicDiaries.tsx`)
   - 使用 `<MoodCard mood="calm" ... />`
   - 卡片背景自动显示浅绿色

3. **日记详情** (如果有)
   - 任何使用 MoodCard 的地方都会自动应用情绪颜色

## MoodCard 组件实现

```typescript
// mobile/components/ui/mood-card.tsx
export const MoodCard = memo(function MoodCard({ mood, ... }) {
  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: MoodColors[mood] },  // ✅ 自动应用情绪颜色
      ]}
    >
      {/* 卡片内容 */}
    </Pressable>
  );
});
```

## 如何使用

### 1. 在组件中使用 MoodCard

```typescript
import { MoodCard } from '@/components/ui/mood-card';

// 传入 mood 属性，卡片会自动显示对应颜色
<MoodCard
  mood="calm"           // ✅ 平静 -> 浅绿色
  title="雨夜 coding"
  content="雨点在人行道上打出节拍..."
  time="2小时前"
/>
```

### 2. 从 API 数据映射

```typescript
// DiaryTimeline.tsx 示例
const formattedDiaries = response.items.map(item => ({
  mood: item.mood as MoodType,  // ✅ 确保类型正确
  title: item.title,
  content: item.content,
}));

// 渲染
<MoodCard
  mood={diary.mood}  // ✅ 自动应用对应颜色
  title={diary.title}
  content={diary.content}
/>
```

## 情绪颜色对照表

| 情绪 | 英文 | 颜色代码 | 颜色效果 |
|------|------|----------|----------|
| 开心 | happy | #FFE0B2 | 🟠 浅橙 |
| 喜悦 | joy | #FFE0B2 | � 浅橙绿 |
| 平静 | calm | #C8E6C9 | � 浅绿 |
| 专注 | focus | #B2DFDB | 🔵 浅青 |
| 兴奋 | excited | #FFD54F | 🟡 金黄 |
| 治愈 | healing | #E1BEE7 | � 浅紫 |
| 烦躁 | irritated | #FFCDD2 | �  浅红 |
| 难过 | sad | #BBDEFB | 🔵 浅灰蓝 |
| 疲惫 | tired | #D7CCC8 | 🟤 浅棕 |
| 惊喜 | surprised | #FFF9C4 | 🟡 浅黄 |
| 普通 | normal | #F5F5F5 | ⚪ 浅灰 |

## 验证

所有使用"雨夜 coding"数据的地方：

- ✅ `DiaryTimeline.tsx` - 正确传递 mood="calm"
- ✅ `PublicDiaries.tsx` - 正确传递 mood="calm"
- ✅ `MoodCard.tsx` - 正确应用 MoodColors[mood]

**结论：所有卡片都会根据情绪自动显示对应颜色！** 🎨
