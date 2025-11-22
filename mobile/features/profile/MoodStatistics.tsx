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
 * @fileoverview 情绪统计组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { MoodColors } from '@/constants/theme';

const moodStats = [
  { mood: '开心', percentage: 30, color: MoodColors.happy },
  { mood: '平静', percentage: 25, color: MoodColors.calm },
  { mood: '治愈', percentage: 20, color: MoodColors.healing },
  { mood: '其他', percentage: 25, color: MoodColors.normal },
];

export function MoodStatistics() {
  return (
    <View style={styles.container}>
      {moodStats.map(stat => (
        <View key={stat.mood} style={styles.statRow}>
          <View style={styles.statInfo}>
            <View style={[styles.colorDot, { backgroundColor: stat.color }]} />
            <ThemedText style={styles.moodLabel}>{stat.mood}</ThemedText>
          </View>
          <ThemedText style={styles.percentage}>{stat.percentage}%</ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  moodLabel: {
    fontSize: 14,
  },
  percentage: {
    fontSize: 16,
    fontWeight: '600',
  },
});
