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
 * @fileoverview 日记筛选组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet, TextInput, ScrollView, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { emotionPresets, scenePresets } from '@/constants/mockData';
import { Colors, VisualElements } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type DiaryFiltersProps = {
  selectedMood: string | null;
  selectedScene: string | null;
  searchQuery: string;
  onMoodChange: (mood: string | null) => void;
  onSceneChange: (scene: string | null) => void;
  onSearchChange: (query: string) => void;
};

export function DiaryFilters({
  selectedMood,
  selectedScene,
  searchQuery,
  onMoodChange,
  onSceneChange,
  onSearchChange,
}: DiaryFiltersProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={styles.container}>
      {/* 搜索框 */}
      <TextInput
        style={[
          styles.searchInput,
          {
            backgroundColor: colors.backgroundSecondary,
            color: colors.text,
          },
        ]}
        placeholder="搜索日记..."
        placeholderTextColor={colors.textSecondary}
        value={searchQuery}
        onChangeText={onSearchChange}
      />

      {/* 情绪筛选 */}
      <View style={styles.filterSection}>
        <ThemedText type="caption" style={styles.filterLabel}>
          情绪筛选
        </ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          <Pressable
            onPress={() => onMoodChange(null)}
            style={[
              styles.filterChip,
              !selectedMood && { backgroundColor: colors.primary },
            ]}
          >
            <ThemedText style={styles.filterChipText}>全部</ThemedText>
          </Pressable>
          {emotionPresets.map(mood => (
            <Pressable
              key={mood.id}
              onPress={() => onMoodChange(mood.id)}
              style={[
                styles.filterChip,
                selectedMood === mood.id && { backgroundColor: mood.tone },
              ]}
            >
              <ThemedText style={styles.filterChipIcon}>{mood.icon}</ThemedText>
              <ThemedText style={styles.filterChipText}>{mood.label}</ThemedText>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* 场景筛选 */}
      <View style={styles.filterSection}>
        <ThemedText type="caption" style={styles.filterLabel}>
          场景筛选
        </ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          <Pressable
            onPress={() => onSceneChange(null)}
            style={[
              styles.filterChip,
              !selectedScene && { backgroundColor: colors.primary },
            ]}
          >
            <ThemedText style={styles.filterChipText}>全部</ThemedText>
          </Pressable>
          {scenePresets.map(scene => (
            <Pressable
              key={scene.id}
              onPress={() => onSceneChange(scene.id)}
              style={[
                styles.filterChip,
                selectedScene === scene.id && { backgroundColor: colors.primary },
              ]}
            >
              <ThemedText style={styles.filterChipText}>#{scene.label}</ThemedText>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: VisualElements.borderRadius.button,
    fontSize: 14,
  },
  filterSection: {
    gap: 8,
  },
  filterLabel: {
    fontWeight: '600',
  },
  filterChips: {
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: 4,
  },
  filterChipIcon: {
    fontSize: 14,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
