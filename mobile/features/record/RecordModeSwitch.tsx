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
 * @fileoverview 记录模式切换组件 - 横向滑动切换
 * @author 甘智斌
 * @created 2025
 */

import { useRef } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { ThemedText } from '../../components/themed-text';
import { Colors, VisualElements } from '../../constants/theme';
import { useColorScheme } from '../../hooks/use-color-scheme';
import { createModeSwitchAnimation } from '../../utils/animations';
import type { RecordMode } from '../../app/(tabs)/record';

type RecordModeSwitchProps = {
  mode: RecordMode;
  onModeChange: (mode: RecordMode) => void;
};

const modes: Array<{ key: RecordMode; label: string; icon: string }> = [
  { key: 'text', label: '文字速记', icon: '✍️' },
  { key: 'photo', label: '图文组合', icon: '📷' },
  { key: 'voice', label: '语音日记', icon: '🎙️' },
];

export function RecordModeSwitch({ mode, onModeChange }: RecordModeSwitchProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const handleModeChange = (newMode: RecordMode, index: number) => {
    if (newMode === mode) return;
    
    const switchAnimation = createModeSwitchAnimation(translateX, scale, index * 120);
    switchAnimation();
    onModeChange(newMode);
  };

  return (
    <View style={styles.container}>
      <View style={styles.modesContainer}>
        {modes.map((item, index) => {
          const isActive = item.key === mode;
          
          return (
            <Pressable
              key={item.key}
              onPress={() => handleModeChange(item.key, index)}
              style={[
                styles.modeButton,
                isActive && {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <ThemedText style={styles.modeIcon}>{item.icon}</ThemedText>
              <ThemedText
                style={[
                  styles.modeLabel,
                  isActive && styles.modeLabelActive,
                ]}
              >
                {item.label}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  modesContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: VisualElements.borderRadius.button,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  modeIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  modeLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  modeLabelActive: {
    fontWeight: '600',
  },
});
