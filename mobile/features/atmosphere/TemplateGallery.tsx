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

import { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { MoodColors } from '@/constants/theme';
import { atmosphereAPI } from '@/services';
import type { Template } from '@/services';

export function TemplateGallery() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await atmosphereAPI.getTemplates();
      setTemplates(data);
    } catch (err) {
      console.error('加载模板失败:', err);
      setError('加载失败，请重试');
    } finally {
      setLoading(false);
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

  if (templates.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <ThemedText style={styles.emptyText}>暂无模板</ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {templates.map(template => (
        <Pressable key={template.id} onPress={() => console.log('使用模板:', template.id)}>
          <Card backgroundColor={MoodColors.calm} style={styles.templateCard}>
            <ThemedText style={styles.templateName}>{template.name}</ThemedText>
            <ThemedText type="caption" style={styles.templateDescription}>
              {template.description}
            </ThemedText>
            <ThemedText type="caption" style={styles.templateCategory}>
              #{template.category}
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    gap: 8,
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
  templateDescription: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.8,
  },
  templateCategory: {
    fontSize: 13,
  },
  hint: {
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#ff6b6b',
  },
  emptyText: {
    fontSize: 16,
  },
});
