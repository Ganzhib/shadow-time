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

import { useState, useEffect, useMemo } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { MoodCard } from '../../components/ui/mood-card';
import { ThemedText } from '../../components/themed-text';
import { diaryAPI } from '../../services/api';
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
  tags?: string[];
  createdAt?: string;
};

type DiaryTimelineProps = {
  moodFilter: string | null;
  sceneFilter: string | null;
  searchQuery: string;
};

export function DiaryTimeline({
  moodFilter,
  sceneFilter,
  searchQuery,
}: DiaryTimelineProps) {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 从后端加载日记
  useEffect(() => {
    loadDiaries();
  }, [moodFilter, sceneFilter, searchQuery]);

  const loadDiaries = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await diaryAPI.list({
        mood: moodFilter || undefined,
        scene: sceneFilter || undefined,
        search: searchQuery || undefined,
        pageSize: 50,
      });

      // 转换数据格式
      const formattedDiaries: DiaryEntry[] = (response.items || []).map(item => ({
        id: item.id,
        type: (item.attachments?.length ? 'photo' : 'text') as 'text' | 'photo' | 'voice',
        mood: (item.mood as MoodType) || 'normal',
        title: item.title || '无标题',
        content: item.content || '',
        timestamp: item.createdAt || new Date().toISOString(),
        tags: item.tags || [],
        scenes: item.tags || [],
        createdAt: item.createdAt,
      }));

      setDiaries(formattedDiaries);
    } catch (err) {
      console.error('加载日记失败:', err);
      setError('加载失败，请重试');
      // 使用空数组而不是 mock 数据
      setDiaries([]);
    } finally {
      setLoading(false);
    }
  };

  // 实现筛选逻辑
  const filteredDiaries = useMemo(() => {
    let filtered = [...diaries];

    // 情绪筛选
    if (moodFilter) {
      filtered = filtered.filter(diary => diary.mood === moodFilter);
    }

    // 场景筛选
    if (sceneFilter) {
      filtered = filtered.filter(diary => 
        diary.scenes?.includes(sceneFilter) || diary.tags?.includes(sceneFilter)
      );
    }

    // 搜索筛选
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(diary =>
        diary.title.toLowerCase().includes(query) ||
        diary.content.toLowerCase().includes(query) ||
        diary.tags?.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [diaries, moodFilter, sceneFilter, searchQuery]);

  if (loading) {
    return (
      <View style={styles.emptyContainer}>
        <ActivityIndicator size="large" />
        <ThemedText type="caption" style={styles.emptyHint}>
          加载中...
        </ThemedText>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.emptyContainer}>
        <ThemedText style={styles.emptyText}>{error}</ThemedText>
      </View>
    );
  }

  if (filteredDiaries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <ThemedText style={styles.emptyText}>暂无日记</ThemedText>
        <ThemedText type="caption" style={styles.emptyHint}>
          {searchQuery || moodFilter || sceneFilter
            ? '没有找到匹配的日记'
            : '开始记录你的第一篇日记吧'}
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
