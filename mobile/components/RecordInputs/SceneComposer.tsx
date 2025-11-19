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
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { ScenePreset } from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

type SceneComposerProps = {
  value: string;
  onChange: (val: string) => void;
  presets: ScenePreset[];
  activeId: string;
  onSelectPreset: (id: string) => void;
};

export const SceneComposer = memo(function SceneComposer({
  value,
  onChange,
  presets,
  activeId,
  onSelectPreset,
}: SceneComposerProps) {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)';
  const placeholder = colorScheme === 'dark' ? 'rgba(248,250,252,0.5)' : 'rgba(71,85,105,0.7)';

  const activePreset = presets.find((p) => p.id === activeId);

  return (
    <View style={[styles.card, { borderColor }]}>
      <View style={styles.header}>
        <View>
          <ThemedText type="subtitle">快速文字</ThemedText>
          <ThemedText style={styles.caption}>场景标签自动补全文案</ThemedText>
        </View>
        {activePreset ? (
          <Pressable style={styles.autofill} onPress={() => onChange(activePreset.suggestion)}>
            <ThemedText style={styles.autofillText}>一键补全</ThemedText>
          </Pressable>
        ) : null}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagRow}>
        {presets.map((preset) => {
          const active = preset.id === activeId;
          return (
            <Pressable key={preset.id} onPress={() => onSelectPreset(preset.id)} style={[styles.tag, { borderColor: active ? '#7B6EF6' : borderColor, backgroundColor: active ? 'rgba(123,110,246,0.15)' : 'transparent' }]}>
              <ThemedText style={[styles.tagLabel, { color: active ? '#7B6EF6' : undefined }]}>{preset.label}</ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>
      {activePreset ? (
        <ThemedText style={styles.helper}>{activePreset.helperText}</ThemedText>
      ) : null}

      <TextInput value={value} multiline textAlignVertical="top" placeholder="2025.11.18 晚间，记录此刻的温度..." placeholderTextColor={placeholder} onChangeText={onChange} style={styles.textArea} />
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  caption: {
    fontSize: 14,
    opacity: 0.75,
  },
  autofill: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#7B6EF6',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  autofillText: {
    color: '#7B6EF6',
    fontSize: 13,
    fontWeight: '600',
  },
  tagRow: {
    gap: 10,
  },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
  },
  tagLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  helper: {
    fontSize: 13,
    opacity: 0.8,
  },
  textArea: {
    minHeight: 140,
    fontSize: 18,
    lineHeight: 26,
  },
});


