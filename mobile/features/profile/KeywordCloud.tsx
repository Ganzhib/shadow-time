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
 * @fileoverview 关键词云组件
 * @author 甘智斌
 * @created 2025
 */

import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';

const keywords = [
  { text: '代码', size: 22 },
  { text: '朋友', size: 20 },
  { text: '旅行', size: 18 },
  { text: '咖啡', size: 16 },
  { text: '夜跑', size: 14 },
  { text: '雨夜', size: 12 },
];

export function KeywordCloud() {
  return (
    <View style={styles.container}>
      {keywords.map((keyword, index) => (
        <View
          key={index}
          style={[
            styles.keyword,
            { opacity: 0.5 + (keyword.size / 44) },
          ]}
        >
          <ThemedText style={{ fontSize: keyword.size }}>
            {keyword.text}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    paddingVertical: 8,
  },
  keyword: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
