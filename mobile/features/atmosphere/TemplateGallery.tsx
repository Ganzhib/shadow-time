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
 * @fileoverview 日记模板画廊
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { MoodColors } from '@/constants/theme';

const templates = [
  { id: '1', name: '旅行日记', scene: '旅行', color: MoodColors.happy },
  { id: '2', name: '节日记录', scene: '节日', color: MoodColors.surprised },
  { id: '3', name: '独处时光', scene: '独处', color: MoodColors.calm },
  { id: '4', name: '美食探店', scene: '美食', color: MoodColors.healing },
];

export function TemplateGallery() {
  return (
    <View style={styles.container}>
      {templates.map(template => (
        <Pressable key={template.id} onPress={() => console.log('使用模板:', template.id)}>
          <Card backgroundColor={template.color} style={styles.templateCard}>
            <ThemedText style={styles.templateName}>{template.name}</ThemedText>
            <ThemedText type="caption" style={styles.templateScene}>
              #{template.scene}
            </ThemedText>
          </Card>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  templateCard: {
    minHeight: 100,
    justifyContent: 'center',
  },
  templateName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  templateScene: {
    fontSize: 13,
  },
});
