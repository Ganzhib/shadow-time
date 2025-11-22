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
 * @fileoverview 文字速记模式 - 极简输入框 + 情绪标签 + 场景预设
 * @author 甘智斌
 * @created 2025
 */

import { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodChips } from '@/components/MoodChips';
import { emotionPresets, scenePresets } from '@/constants/mockData';
import { Colors, Typography, VisualElements, NeutralColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { MoodType } from '@/constants/theme';

export function TextRecordMode() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<string>('normal');
  const [selectedScenes, setSelectedScenes] = useState<string[]>([]);
  const [isPrivate, setIsPrivate] = useState(false);

  // 自动保存草稿
  useEffect(() => {
    const timer = setInterval(() => {
      if (content.trim()) {
        // TODO: 保存草稿到本地存储
        console.log('自动保存草稿:', content);
      }
    }, 10000); // 每10秒保存一次

    return () => clearInterval(timer);
  }, [content]);

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    // 自动添加情绪前缀
    const mood = emotionPresets.find(e => e.id === moodId);
    if (mood && !content.startsWith(`[${mood.label}]`)) {
      setContent(`[${mood.label}] ${content}`);
    }
  };

  const handleSceneToggle = (sceneId: string) => {
    setSelectedScenes(prev => {
      if (prev.includes(sceneId)) {
        return prev.filter(id => id !== sceneId);
      } else {
        return [...prev, sceneId];
      }
    });
  };

  const handleSave = () => {
    // TODO: 保存日记
    console.log('保存日记:', {
      content,
      mood: selectedMood,
      scenes: selectedScenes,
      isPrivate,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <View style={styles.container}>
      {/* 情绪标签选择 */}
      <View style={styles.section}>
        <ThemedText type="captionMedium" style={styles.sectionTitle}>
          选择情绪
        </ThemedText>
        <MoodChips
          data={emotionPresets}
          activeId={selectedMood}
          onSelect={handleMoodSelect}
        />
      </View>

      {/* 输入框 */}
      <View style={styles.section}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: colors.backgroundSecondary,
              color: colors.text,
            },
          ]}
          placeholder="记录此刻的心情..."
          placeholderTextColor={colors.textSecondary}
          multiline
          value={content}
          onChangeText={setContent}
          textAlignVertical="top"
        />
      </View>

      {/* 场景预设 */}
      <View style={styles.section}>
        <ThemedText type="captionMedium" style={styles.sectionTitle}>
          添加场景标签
        </ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scenesContainer}
        >
          {scenePresets.map(scene => {
            const isSelected = selectedScenes.includes(scene.id);
            return (
              <Pressable
                key={scene.id}
                onPress={() => handleSceneToggle(scene.id)}
                style={[
                  styles.sceneTag,
                  isSelected && {
                    backgroundColor: colors.primary,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.sceneLabel,
                    isSelected && styles.sceneLabelActive,
                  ]}
                >
                  #{scene.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* 隐私设置和保存按钮 */}
      <View style={styles.footer}>
        <Pressable
          onPress={() => setIsPrivate(!isPrivate)}
          style={styles.privacyButton}
        >
          <ThemedText style={styles.privacyIcon}>
            {isPrivate ? '🔒' : '🌍'}
          </ThemedText>
          <ThemedText type="caption">
            {isPrivate ? '私密' : '公开'}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={handleSave}
          style={[
            styles.saveButton,
            { backgroundColor: colors.primary },
          ]}
        >
          <ThemedText style={styles.saveButtonText}>完成</ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  input: {
    minHeight: 200,
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
    fontSize: Typography.input.fontSize,
    lineHeight: Typography.input.lineHeight,
    ...VisualElements.shadow.card,
  },
  scenesContainer: {
    gap: 8,
  },
  sceneTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  sceneLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  sceneLabelActive: {
    fontWeight: '600',
    color: NeutralColors.black,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  privacyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  privacyIcon: {
    fontSize: 16,
  },
  saveButton: {
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: VisualElements.borderRadius.button,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: NeutralColors.black,
  },
});
