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

import { View, StyleSheet, Pressable } from 'react-native';
import { ThemedText } from '@/components/themed-text';

const stickers = ['🌈', '⭐', '💧', '☕', '🌸', '🍃', '🌙', '☀️', '🎈', '🎨', '📚', '🎵'];

export function StickerGallery() {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>贴纸素材</ThemedText>
      <View style={styles.grid}>
        {stickers.map((sticker, index) => (
          <Pressable
            key={index}
            style={styles.stickerButton}
            onPress={() => console.log('选择贴纸:', sticker)}
          >
            <ThemedText style={styles.sticker}>{sticker}</ThemedText>
          </Pressable>
        ))}
      </View>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  stickerButton: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
  },
  sticker: {
    fontSize: 32,
  },
});
