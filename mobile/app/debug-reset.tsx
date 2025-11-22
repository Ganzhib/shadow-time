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
 * @fileoverview 调试工具：重置导览状态
 */

import { View, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { useOnboardingStore } from '@/features/onboarding';

export default function DebugResetScreen() {
  const router = useRouter();
  const { resetOnboarding, isCompleted, currentStep } = useOnboardingStore();

  const handleReset = () => {
    Alert.alert(
      '重置导览',
      '确定要重置导览状态吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          onPress: () => {
            resetOnboarding();
            Alert.alert('成功', '导览状态已重置', [
              {
                text: '返回',
                onPress: () => router.replace('/'),
              },
            ]);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        调试工具
      </ThemedText>

      <View style={styles.infoCard}>
        <ThemedText style={styles.label}>导览状态：</ThemedText>
        <ThemedText style={styles.value}>
          {isCompleted ? '✅ 已完成' : '❌ 未完成'}
        </ThemedText>
      </View>

      <View style={styles.infoCard}>
        <ThemedText style={styles.label}>当前步骤：</ThemedText>
        <ThemedText style={styles.value}>{currentStep}</ThemedText>
      </View>

      <Pressable style={styles.resetButton} onPress={handleReset}>
        <ThemedText style={styles.resetButtonText}>
          🔄 重置导览状态
        </ThemedText>
      </Pressable>

      <Pressable
        style={styles.backButton}
        onPress={() => router.replace('/')}>
        <ThemedText style={styles.backButtonText}>
          ← 返回首页
        </ThemedText>
      </Pressable>

      <ThemedText style={styles.hint}>
        💡 提示：重置后会清除导览完成状态，下次启动会重新显示导览
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  infoCard: {
    padding: 16,
    backgroundColor: 'rgba(123, 110, 246, 0.1)',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
  },
  resetButton: {
    backgroundColor: '#7B6EF6',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  resetButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#7B6EF6',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7B6EF6',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
    marginTop: 20,
  },
});
