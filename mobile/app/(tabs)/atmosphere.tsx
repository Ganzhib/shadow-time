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
 * @fileoverview 氛围馆 Tab - 灵感与素材库
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { TemplateGallery } from '@/features/atmosphere/TemplateGallery';
import { StickerGallery } from '@/features/atmosphere/StickerGallery';
import { PublicDiaries } from '@/features/atmosphere/PublicDiaries';
import { Colors, VisualElements } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
type TabType = 'templates' | 'stickers' | 'public';

export default function AtmosphereScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [activeTab, setActiveTab] = useState<TabType>('templates');

  const tabs: Array<{ key: TabType; label: string; icon: string }> = [
    { key: 'templates', label: '日记模板', icon: '📝' },
    { key: 'stickers', label: '氛围素材', icon: '🎨' },
    { key: 'public', label: '公开氛围', icon: '🌟' },
  ];

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ThemedView style={styles.container}>
        {/* 顶部标题 */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            氛围馆
          </ThemedText>
          <ThemedText type="caption" style={styles.headerSubtitle}>
            发现灵感，丰富你的日记
          </ThemedText>
        </View>

        {/* Tab 切换 */}
        <View style={styles.tabs}>
          {tabs.map(tab => {
            const isActive = tab.key === activeTab;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={[
                  styles.tab,
                  isActive && {
                    backgroundColor: colors.primary,
                  },
                ]}
              >
                <ThemedText style={styles.tabIcon}>{tab.icon}</ThemedText>
                <ThemedText
                  style={[
                    styles.tabLabel,
                    isActive && styles.tabLabelActive,
                  ]}
                >
                  {tab.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        {/* 内容区域 */}
        <ScrollView
          style={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'templates' && <TemplateGallery />}
          {activeTab === 'stickers' && <StickerGallery />}
          {activeTab === 'public' && <PublicDiaries />}
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
    gap: 6,
  },
  tabIcon: {
    fontSize: 18,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  tabLabelActive: {
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
});
