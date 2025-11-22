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
 * @fileoverview 卡片组件 - 遵循氛围化视觉语言设计
 * @author 甘智斌
 * @created 2025
 */

import { StyleSheet, View, type ViewProps } from 'react-native';
import { NeutralColors, VisualElements } from '@/constants/theme';

type CardProps = ViewProps & {
  backgroundColor?: string;
};

/**
 * 卡片组件
 * 采用圆角设计（圆角半径 12px），轻微阴影，增强层次感
 */
export function Card({ style, backgroundColor = NeutralColors.white, ...props }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor },
        VisualElements.shadow.card,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
  },
});
