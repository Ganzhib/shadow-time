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
 * @fileoverview 我的日记 Tab - 沉浸式回顾
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { DiaryTimeline } from '@/features/diary/DiaryTimeline';
import { DiaryCalendar } from '@/features/diary/DiaryCalendar';
import { DiaryFilters } from '@/features/diary/DiaryFilters';
import { Colors, VisualElements } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ViewMode = 'timeline' | 'calendar';

export default function MyDiaryScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ThemedView style={styles.container}>
        {/* 顶部筛选和视图切换 */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            我的日记
          </ThemedText>

          <View style={styles.viewModeSwitch}>
            <Pressable
              onPress={() => setViewMode('timeline')}
              style={[
                styles.viewModeButton,
                viewMode === 'timeline' && {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.viewModeText,
                  viewMode === 'timeline' && styles.viewModeTextActive,
                ]}
              >
                时间轴
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => setViewMode('calendar')}
              style={[
                styles.viewModeButton,
                viewMode === 'calendar' && {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <ThemedText
                style={[
                  styles.viewModeText,
                  viewMode === 'calendar' && styles.viewModeTextActive,
                ]}
              >
                日历
              </ThemedText>
            </Pressable>
          </View>
        </View>

        {/* 筛选器 */}
        <DiaryFilters
          selectedMood={selectedMood}
          selectedScene={selectedScene}
          searchQuery={searchQuery}
          onMoodChange={setSelectedMood}
          onSceneChange={setSelectedScene}
          onSearchChange={setSearchQuery}
        />

        {/* 日记展示区域 */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {viewMode === 'timeline' ? (
            <DiaryTimeline
              moodFilter={selectedMood}
              sceneFilter={selectedScene}
              searchQuery={searchQuery}
            />
          ) : (
            <DiaryCalendar
              moodFilter={selectedMood}
              sceneFilter={selectedScene}
            />
          )}
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  viewModeSwitch: {
    flexDirection: 'row',
    gap: 8,
  },
  viewModeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  viewModeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  viewModeTextActive: {
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
});
