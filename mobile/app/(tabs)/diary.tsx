/**
 * Copyright (c) 2025 [Your Name]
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
 * @fileoverview 日记记录页面 - 支持富文本编辑、情绪速记、图文组合等功能
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, TextInput, View } from 'react-native';

import { MoodChips } from '@/components/MoodChips';
import { SceneComposer } from '@/components/RecordInputs/SceneComposer';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  diaryCollections,
  emotionPresets,
  photoStories,
  scenePresets,
} from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

const quickActions = [
  { id: 'voice', label: '语音转文字', hint: '离线可用' },
  { id: 'photo', label: '拍照 + 滤镜', hint: '自动带地理位' },
  { id: 'canvas', label: '涂鸦标注', hint: '跟随主题配色' },
];

export default function DiaryScreen() {
  const colorScheme = useColorScheme();
  const translucentBorder = colorScheme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)';
  const placeholder = colorScheme === 'dark' ? 'rgba(226,232,255,0.5)' : 'rgba(71,85,105,0.7)';
  const muted = colorScheme === 'dark' ? 'rgba(226,232,255,0.7)' : 'rgba(71,85,105,1)';

  const [sceneId, setSceneId] = useState(scenePresets[0].id);
  const [draft, setDraft] = useState(scenePresets[0].suggestion);
  const [activeEmotion, setActiveEmotion] = useState(emotionPresets[0].id);
  const [selectedCollection, setSelectedCollection] = useState(diaryCollections[0].id);
  const [isPrivate, setIsPrivate] = useState(false);
  const [note, setNote] = useState('今天在杭州的雨夜，调通了一个顽固的 bug。');

  const emotion = emotionPresets.find((item) => item.id === activeEmotion) ?? emotionPresets[0];

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#0b0f21', dark: '#0b0f21' }}
      headerImage={<DiaryHero />}>
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">富文本草稿</ThemedText>
          <ThemedText style={styles.sectionCaption}>README 指定的场景标签 + 自动补全</ThemedText>
        </View>
        <SceneComposer
          value={draft}
          onChange={setDraft}
          presets={scenePresets}
          activeId={sceneId}
          onSelectPreset={setSceneId}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActionRow}>
          {quickActions.map((action) => (
            <View key={action.id} style={[styles.quickAction, { borderColor: translucentBorder }]}>
              <ThemedText type="subtitle" style={styles.quickActionTitle}>
                {action.label}
              </ThemedText>
              <ThemedText style={{ color: muted, fontSize: 13 }}>{action.hint}</ThemedText>
            </View>
          ))}
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">情绪速记</ThemedText>
          <ThemedText style={styles.sectionCaption}>不用打字，挑图标 + 关键词即可</ThemedText>
        </View>
        <MoodChips data={emotionPresets} activeId={activeEmotion} onSelect={setActiveEmotion} />
        <View style={[styles.summaryBox, { borderColor: translucentBorder }]}>
          <ThemedText>
            2025.11.18 下午，带着「{emotion.label}」的情绪，因为「{emotion.keywords.join(' / ')}」，系统自动生成氛围文案。
          </ThemedText>
        </View>

        <View style={[styles.toggleRow, { borderColor: translucentBorder }]}>
          <View>
            <ThemedText type="subtitle">私密加密</ThemedText>
            <ThemedText style={{ color: muted, fontSize: 13 }}>开启后需要密码解锁</ThemedText>
          </View>
          <Switch value={isPrivate} onValueChange={setIsPrivate} />
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">合集整理</ThemedText>
          <ThemedText style={styles.sectionCaption}>拖拽组合 / 同步 Web</ThemedText>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.collectionRow}>
          {diaryCollections.map((item) => {
            const active = item.id === selectedCollection;
            return (
              <Pressable key={item.id} onPress={() => setSelectedCollection(item.id)} style={[styles.collectionCard, { borderColor: active ? item.accent : translucentBorder, backgroundColor: active ? `${item.accent}1f` : 'transparent' }]}>
                <ThemedText type="subtitle">{item.title}</ThemedText>
                <ThemedText style={{ color: muted, fontSize: 13 }}>{item.snippet}</ThemedText>
                <ThemedText style={styles.collectionCount}>{item.count} 篇</ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">图文补充</ThemedText>
          <ThemedText style={styles.sectionCaption}>默认同步拍照滤镜 / 地点</ThemedText>
        </View>
        <View style={[styles.attachmentCard, { borderColor: translucentBorder }]}>
          <ThemedText style={{ color: muted, fontSize: 13 }}>最近拍摄</ThemedText>
          {photoStories.map((story) => (
            <View key={story.id} style={styles.attachmentRow}>
              <View style={[styles.attachmentDot, { backgroundColor: story.accent }]} />
              <View style={{ flex: 1 }}>
                <ThemedText>{story.title}</ThemedText>
                <ThemedText style={{ color: muted, fontSize: 12 }}>{story.location}</ThemedText>
              </View>
              <ThemedText>{story.filter}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">本地缓存</ThemedText>
          <ThemedText style={styles.sectionCaption}>弱网场景优先保证记录安全</ThemedText>
        </View>
        <View style={[styles.noteCard, { borderColor: translucentBorder }]}>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="写下要提醒同步的内容"
            placeholderTextColor={placeholder}
            style={styles.noteInput}
            multiline
          />
          <View style={styles.noteFooter}>
            <ThemedText style={{ color: muted, fontSize: 13 }}>将自动在网络恢复后同步</ThemedText>
            <Pressable onPress={() => setNote('')} style={styles.clearButton}>
              <ThemedText style={styles.clearButtonText}>清空</ThemedText>
            </Pressable>
          </View>
        </View>

        <View style={[styles.syncRow, { borderColor: translucentBorder }]}>
          <View>
            <ThemedText type="subtitle">同步到 Web</ThemedText>
            <ThemedText style={{ color: muted, fontSize: 13 }}>1 秒内更新控制台</ThemedText>
          </View>
          <Pressable style={styles.syncButton}>
            <ThemedText style={styles.syncButtonText}>立即同步</ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const DiaryHero = () => (
  <View style={styles.hero}>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroEyebrow}>
      Diary Studio
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroTitle}>
      记录情绪 · 自由排版
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroDescription}>
      结合 Web 控制台的主题色与模板，快速捕捉你的每一次心动。
    </ThemedText>
  </View>
);

const styles = StyleSheet.create({
  section: {
    gap: 16,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionCaption: {
    fontSize: 14,
    opacity: 0.75,
  },
  quickActionRow: {
    gap: 12,
    paddingVertical: 4,
  },
  quickAction: {
    borderWidth: 1,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 12,
    minWidth: 160,
  },
  quickActionTitle: {
    fontSize: 16,
  },
  summaryBox: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
  },
  toggleRow: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  collectionRow: {
    gap: 14,
  },
  collectionCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    width: 220,
    gap: 6,
  },
  collectionCount: {
    fontSize: 14,
    fontWeight: '600',
  },
  attachmentCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    gap: 12,
  },
  attachmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  attachmentDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  noteCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    gap: 12,
  },
  noteInput: {
    minHeight: 100,
    fontSize: 16,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(123,110,246,0.5)',
  },
  clearButtonText: {
    color: '#7B6EF6',
    fontSize: 13,
    fontWeight: '600',
  },
  syncRow: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  syncButton: {
    backgroundColor: '#7B6EF6',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  syncButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  hero: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 32,
    gap: 8,
  },
  heroEyebrow: {
    letterSpacing: 6,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '700',
  },
  heroDescription: {
    fontSize: 15,
    lineHeight: 22,
  },
});

