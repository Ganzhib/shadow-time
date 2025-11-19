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
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { ThemedText } from '@/components/themed-text';
import type { ThemePreset } from '@/constants/mockData';

type ThemeCarouselProps = {
  data: ThemePreset[];
  activeId: string;
  onSelect: (id: string) => void;
};

export const ThemeCarousel = memo(function ThemeCarousel({
  data,
  activeId,
  onSelect,
}: ThemeCarouselProps) {
  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const active = item.id === activeId;
        const borderColor = active ? item.gradient[0] : 'rgba(148,163,184,0.3)';
        return (
          <Pressable onPress={() => onSelect(item.id)} style={[styles.card, { borderColor }]}>
            <LinearGradient
              colors={item.gradient}
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={[styles.cardGradient, { opacity: active ? 1 : 0.85 }]}
            >
              <View style={styles.badgeRow}>
                <View style={[styles.badge, { backgroundColor: `${item.gradient[1]}aa` }]}>
                  <ThemedText style={styles.badgeText}>
                    {item.time} · {item.weather}
                  </ThemedText>
                </View>
                <View style={[styles.badge, { backgroundColor: `${item.gradient[0]}aa` }]}>
                  <ThemedText style={styles.badgeText}>{item.mood}</ThemedText>
                </View>
              </View>

              <ThemedText type="subtitle">{item.name}</ThemedText>
              <ThemedText style={styles.texture}>{item.texture}</ThemedText>
              <ThemedText style={styles.hint}>点击应用到 Web & 移动端</ThemedText>
            </LinearGradient>
          </Pressable>
        );
      }}
    />
  );
});

const styles = StyleSheet.create({
  list: {
    gap: 14,
    paddingVertical: 4,
  },
  card: {
    width: 220,
    borderRadius: 28,
    borderWidth: 1,
  },
  cardGradient: {
    borderRadius: 26,
    padding: 18,
    gap: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#fff',
  },
  texture: {
    fontSize: 14,
    opacity: 0.85,
  },
  hint: {
    fontSize: 12,
    opacity: 0.7,
  },
});


