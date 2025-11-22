/**
 * Copyright (c) 2025 甘智斌
 * 
 * Shadow-Time (流影时光) is licensed under Mulan PSL v2.
 * You can use this software according to the terms and conditions of the Mulan PSL v2.
 * You may obtain a copy of Mulan PSL v2 at:
 *         http://license.coscl.org.cn/MulanPSL2
 * 
 * THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND,
 * EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT,
 * MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
 * See the Mulan PSL v2 for more details.
 * 
 * @fileoverview 日记时间轴组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { MoodCard } from '../../components/ui/mood-card';
import { ThemedText } from '../../components/themed-text';
import type { MoodType } from '../../constants/theme';

type DiaryEntry = {
  id: string;
  type: 'text' | 'photo' | 'voice';
  mood: MoodType;
  title: string;
  content: string;
  timestamp: string;
  location?: string;
  scenes?: string[];
  photos?: string[];
  duration?: number;
};

type DiaryTimelineProps = {
  moodFilter: string | null;
  sceneFilter: string | null;
  searchQuery: string;
};

// Mock data
const mockDiaries: DiaryEntry[] = [
  {
    id: '1',
    type: 'text',
    mood: 'happy',
    title: '今天很开心',
    content: '代码调通了，和朋友一起吃了顿好吃的。',
    timestamp: '2025-11-22 18:30',
    location: '杭州 · 西湖',
    scenes: ['美食', '聚会'],
  },
  {
    id: '2',
    type: 'photo',
    mood: 'calm',
    title: '雨夜散步',
    content: '雨点在人行道上打出节拍，屏幕里的光更显沉静。',
    timestamp: '2025-11-21 21:15',
    location: '杭州 · 城西',
    photos: [],
  },
  {
    id: '3',
    type: 'voice',
    mood: 'healing',
    title: '晨间冥想',
    content: '今天早上做了冥想，感觉很平静。',
    timestamp: '2025-11-21 08:05',
    duration: 180,
  },
];

export function DiaryTimeline({
  moodFilter,
  sceneFilter,
  searchQuery,
}: DiaryTimelineProps) {
  // TODO: 实现筛选逻辑
  const filteredDiaries = mockDiaries;

  if (filteredDiaries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <ThemedText style={styles.emptyText}>暂无日记</ThemedText>
        <ThemedText type="caption" style={styles.emptyHint}>
          开始记录你的第一篇日记吧
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {filteredDiaries.map(diary => (
        <MoodCard
          key={diary.id}
          mood={diary.mood}
          title={diary.title}
          content={diary.content}
          time={diary.timestamp}
          location={diary.location}
          onPress={() => console.log('查看日记:', diary.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
  },
  emptyHint: {
    textAlign: 'center',
  },
});
