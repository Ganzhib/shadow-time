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

import { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodCard } from '@/components/ui/mood-card';
import { atmosphereAPI } from '@/services';
import type { PublicDiary } from '@/services';
import type { MoodType } from '@/constants/theme';

export function PublicDiaries() {
  const [diaries, setDiaries] = useState<PublicDiary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPublicDiaries();
  }, []);

  const loadPublicDiaries = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await atmosphereAPI.getPublicDiaries({
        page: 1,
        pageSize: 20,
        sortBy: 'latest',
      });
      setDiaries(response.items);
    } catch (err) {
      console.error('加载公开日记失败:', err);
      setError('加载失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (diaryId: string) => {
    try {
      const result = await atmosphereAPI.likePublicDiary(diaryId);
      // 更新本地状态
      setDiaries(prev =>
        prev.map(d =>
          d.id === diaryId
            ? { ...d, likes: result.likes, isLiked: !d.isLiked }
            : d
        )
      );
    } catch (err) {
      console.error('点赞失败:', err);
    }
  };

  const formatTime = (createdAt: string) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      return `${diffMinutes}分钟前`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}天前`;
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" />
        <ThemedText type="caption" style={styles.hint}>
          加载中...
        </ThemedText>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <ThemedText style={styles.errorText}>{error}</ThemedText>
      </View>
    );
  }

  if (diaries.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ThemedText style={styles.emptyText}>暂无公开日记</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedText type="caption" style={styles.hint}>
        匿名展示，聚焦氛围分享
      </ThemedText>
      {diaries.map(diary => (
        <View key={diary.id}>
          <MoodCard
            mood={diary.mood as MoodType}
            title={diary.title}
            content={diary.content}
            time={formatTime(diary.createdAt)}
          />
          <View style={styles.diaryFooter}>
            <ThemedText type="caption" style={styles.username}>
              @{diary.username}
            </ThemedText>
            <Pressable onPress={() => handleLike(diary.id)} style={styles.likeButton}>
              <ThemedText style={styles.likeText}>
                {diary.isLiked ? '❤️' : '🤍'} {diary.likes}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    gap: 8,
  },
  hint: {
    textAlign: 'center',
    marginBottom: 8,
  },
  diaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    marginTop: -8,
  },
  username: {
    fontSize: 12,
    opacity: 0.6,
  },
  likeButton: {
    padding: 4,
  },
  likeText: {
    fontSize: 14,
  },
  errorText: {
    fontSize: 16,
    color: '#ff6b6b',
  },
  emptyText: {
    fontSize: 16,
  },
});
