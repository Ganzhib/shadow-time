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
 * @fileoverview 日记日历视图组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

type DiaryCalendarProps = {
  moodFilter: string | null;
  sceneFilter: string | null;
};

export function DiaryCalendar({ moodFilter, sceneFilter }: DiaryCalendarProps) {
  // TODO: 实现日历视图
  return (
    <View style={styles.container}>
      <ThemedText style={styles.placeholder}>
        📅 日历视图开发中...
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  placeholder: {
    fontSize: 18,
  },
});
