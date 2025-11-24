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
 * @fileoverview 记录 Tab - 核心记录场景
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { RecordModeSwitch } from '@/features/record/RecordModeSwitch';
import { TextRecordMode } from '@/features/record/TextRecordMode';
import { PhotoRecordMode } from '@/features/record/PhotoRecordMode';
import { VoiceRecordMode } from '@/features/record/VoiceRecordMode';
import { SafeAreaView } from 'react-native-safe-area-context';
export type RecordMode = 'text' | 'photo' | 'voice';

export default function RecordScreen() {
  const [mode, setMode] = useState<RecordMode>('text');
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ThemedView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 记录模式切换 */}
          <RecordModeSwitch mode={mode} onModeChange={setMode} />

          {/* 根据模式显示不同的记录界面 */}
          <View style={styles.recordArea}>
            {mode === 'text' && <TextRecordMode />}
            {mode === 'photo' && <PhotoRecordMode />}
            {mode === 'voice' && <VoiceRecordMode />}
          </View>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  recordArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
});
