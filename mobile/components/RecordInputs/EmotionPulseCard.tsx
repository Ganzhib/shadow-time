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
import type { EmotionPreset } from '@/constants/mockData';

type EmotionPulseCardProps = {
  presets: EmotionPreset[];
  activeId: string;
  onSelect: (id: string) => void;
};

export const EmotionPulseCard = memo(function EmotionPulseCard({
  presets,
  activeId,
  onSelect,
}: EmotionPulseCardProps) {
  const activePreset = presets.find((preset) => preset.id === activeId) ?? presets[0];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <ThemedText type="subtitle">情绪速记</ThemedText>
          <ThemedText style={styles.caption}>选择情绪 + 关键词自动生成文案</ThemedText>
        </View>
      </View>

      <View style={styles.moodRow}>
        {presets.map((preset) => {
          const active = preset.id === activeId;
          return (
            <Pressable key={preset.id} onPress={() => onSelect(preset.id)} style={[styles.moodCard, { backgroundColor: active ? preset.tone : 'rgba(148,163,184,0.12)', borderColor: active ? preset.tone : 'transparent' }]}>
              <ThemedText style={styles.moodIcon}>{preset.icon}</ThemedText>
              <ThemedText style={styles.moodLabel}>{preset.label}</ThemedText>
            </Pressable>
          );
        })}
      </View>

      <ThemedText style={styles.caption}>关键词</ThemedText>
      <View style={styles.keywordRow}>
        {activePreset.keywords.map((keyword) => (
          <View key={keyword} style={styles.keywordChip}>
            <ThemedText style={styles.keywordText}>{keyword}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.summaryBox}>
        <ThemedText style={styles.summaryText}>
          2025.11.18 下午，带着「{activePreset.label}」的情绪，因为「{activePreset.keywords.join(' · ')}」，
          {activePreset.summary}
        </ThemedText>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    gap: 12,
    borderColor: 'rgba(148,163,184,0.25)',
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
  moodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moodCard: {
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    minWidth: 92,
  },
  moodIcon: {
    fontSize: 18,
  },
  moodLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  keywordRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  keywordChip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(148,163,184,0.12)',
  },
  keywordText: {
    fontSize: 13,
    fontWeight: '600',
  },
  summaryBox: {
    borderRadius: 18,
    padding: 16,
    backgroundColor: 'rgba(123,110,246,0.12)',
  },
  summaryText: {
    fontSize: 15,
    lineHeight: 22,
  },
});


