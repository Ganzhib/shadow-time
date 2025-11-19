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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { PhotoStory } from '@/constants/mockData';

type PhotoStoryCardProps = {
  stories: PhotoStory[];
  currentId: string;
  onChangeStory: (id: string) => void;
};

export const PhotoStoryCard = memo(function PhotoStoryCard({
  stories,
  currentId,
  onChangeStory,
}: PhotoStoryCardProps) {
  const currentStory = stories.find((story) => story.id === currentId) ?? stories[0];

  return (
    <View style={[styles.card, { borderColor: `rgba(148, 163, 184, 0.3)` }]}>
      <View style={styles.header}>
        <View>
          <ThemedText type="subtitle">图文组合</ThemedText>
          <ThemedText style={styles.caption}>自动带入地点 / 时间与滤镜</ThemedText>
        </View>
        <View style={styles.filterTag}>
          <ThemedText style={[styles.filterText, { color: currentStory.accent }]}>{currentStory.filter}</ThemedText>
        </View>
      </View>

      <View style={[styles.photo, { backgroundColor: `${currentStory.accent}20` }]}>
        <View style={styles.photoBadge}>
          <ThemedText style={styles.photoBadgeText}>{currentStory.takenAt}</ThemedText>
        </View>
        <ThemedText type="subtitle">{currentStory.title}</ThemedText>
        <ThemedText style={styles.location}>{currentStory.location}</ThemedText>
      </View>

      <ThemedText style={styles.caption}>{currentStory.caption}</ThemedText>

      <View style={styles.storyTabs}>
        {stories.map((story) => {
          const active = story.id === currentStory.id;
          return (
            <Pressable key={story.id} onPress={() => onChangeStory(story.id)} style={[styles.storyDot, { backgroundColor: active ? story.accent : 'rgba(148,163,184,0.4)' }]} />
          );
        })}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  caption: {
    fontSize: 14,
    opacity: 0.8,
  },
  filterTag: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderColor: 'rgba(148,163,184,0.4)',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },
  photo: {
    borderRadius: 24,
    padding: 24,
    gap: 8,
    minHeight: 120,
    justifyContent: 'flex-end',
  },
  photoBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    backgroundColor: 'rgba(5,6,15,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  photoBadgeText: {
    fontSize: 12,
    color: '#05060F',
  },
  location: {
    fontSize: 14,
    opacity: 0.85,
  },
  storyTabs: {
    flexDirection: 'row',
    gap: 8,
  },
  storyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});


