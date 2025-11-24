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
 * @fileoverview 氛围素材画廊
 * @author 甘智斌
 * @created 2025
 */

import { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { atmosphereAPI } from '@/services';
import type { Sticker, StickerCategory } from '@/services';

export function StickerGallery() {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [categories, setCategories] = useState<StickerCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadStickers();
  }, [selectedCategory]);

  const loadData = async () => {
    try {
      const cats = await atmosphereAPI.getStickerCategories();
      setCategories(cats);
    } catch (err) {
      console.error('加载分类失败:', err);
    }
  };

  const loadStickers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await atmosphereAPI.getStickers(selectedCategory);
      setStickers(data);
    } catch (err) {
      console.error('加载贴纸失败:', err);
      setError('加载失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>贴纸素材</ThemedText>
      
      {/* 分类选择 */}
      {categories.length > 0 && (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
        >
          <Pressable
            style={[styles.categoryButton, !selectedCategory && styles.categoryButtonActive]}
            onPress={() => setSelectedCategory(undefined)}
          >
            <ThemedText style={[styles.categoryText, !selectedCategory && styles.categoryTextActive]}>
              全部
            </ThemedText>
          </Pressable>
          {categories.map(cat => (
            <Pressable
              key={cat.id}
              style={[styles.categoryButton, selectedCategory === cat.name && styles.categoryButtonActive]}
              onPress={() => setSelectedCategory(cat.name)}
            >
              <ThemedText style={[styles.categoryText, selectedCategory === cat.name && styles.categoryTextActive]}>
                {cat.name} ({cat.count})
              </ThemedText>
            </Pressable>
          ))}
        </ScrollView>
      )}

      {/* 贴纸网格 */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <ThemedText style={styles.errorText}>{error}</ThemedText>
        </View>
      ) : stickers.length === 0 ? (
        <View style={styles.centerContainer}>
          <ThemedText style={styles.emptyText}>暂无贴纸</ThemedText>
        </View>
      ) : (
        <View style={styles.grid}>
          {stickers.map((sticker) => (
            <Pressable
              key={sticker.id}
              style={styles.stickerButton}
              onPress={() => console.log('选择贴纸:', sticker.name)}
            >
              <ThemedText style={styles.stickerName}>{sticker.name}</ThemedText>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  categoryScroll: {
    marginBottom: 16,
  },
  categoryContainer: {
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryText: {
    fontSize: 14,
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  stickerButton: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
  },
  stickerName: {
    fontSize: 12,
    textAlign: 'center',
  },
  centerContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#ff6b6b',
  },
  emptyText: {
    fontSize: 16,
  },
});
