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
 * @fileoverview 公开氛围日记
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodCard } from '@/components/ui/mood-card';

const publicDiaries = [
  {
    id: '1',
    mood: 'happy' as const,
    title: '海边的日落',
    content: '今天在海边看到了最美的日落，橘色的天空让人心情愉悦。',
    time: '2小时前',
  },
  {
    id: '2',
    mood: 'calm' as const,
    title: '雨天读书',
    content: '窗外下着小雨，我在咖啡馆里读完了一本书。',
    time: '5小时前',
  },
];

export function PublicDiaries() {
  return (
    <View style={styles.container}>
      <ThemedText type="caption" style={styles.hint}>
        匿名展示，聚焦氛围分享
      </ThemedText>
      {publicDiaries.map(diary => (
        <MoodCard
          key={diary.id}
          mood={diary.mood}
          title={diary.title}
          content={diary.content}
          time={diary.time}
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
  hint: {
    textAlign: 'center',
    marginBottom: 8,
  },
});
