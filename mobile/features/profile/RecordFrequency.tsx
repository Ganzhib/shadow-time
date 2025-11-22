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
 * @fileoverview 记录频率组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export function RecordFrequency() {
  return (
    <View style={styles.container}>
      <View style={styles.statItem}>
        <ThemedText style={styles.statValue}>28</ThemedText>
        <ThemedText type="caption">本月记录</ThemedText>
      </View>
      <View style={styles.statItem}>
        <ThemedText style={styles.statValue}>156</ThemedText>
        <ThemedText type="caption">总记录数</ThemedText>
      </View>
      <View style={styles.statItem}>
        <ThemedText style={styles.statValue}>12</ThemedText>
        <ThemedText type="caption">连续天数</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
