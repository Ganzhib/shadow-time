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
 * @fileoverview 语音日记模式 - 用声音记录情绪
 * @author 甘智斌
 * @created 2025
 */

import { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, ScrollView, TextInput, Alert } from 'react-native';
import { Audio } from 'expo-av';
import { ThemedText } from '@/components/themed-text';
import { MoodChips } from '@/components/MoodChips';
import { emotionPresets } from '@/constants/mockData';
import { Colors, VisualElements, NeutralColors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { recordAPI } from '@/services/api';

type RecordingState = 'idle' | 'recording' | 'paused' | 'completed';
type BackgroundSound = '雨声' | '咖啡馆' | '轻音乐' | '无';

export function VoiceRecordMode() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [duration, setDuration] = useState(0);
  const [selectedMood, setSelectedMood] = useState<string>('normal');
  const [transcription, setTranscription] = useState('');
  const [backgroundSound, setBackgroundSound] = useState<BackgroundSound>('无');
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const durationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const backgroundSounds: BackgroundSound[] = ['雨声', '咖啡馆', '轻音乐', '无'];

  useEffect(() => {
    // 请求录音权限
    (async () => {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('需要录音权限', '请允许应用访问麦克风以使用语音记录功能');
      }
    })();

    // 设置音频模式
    Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      if (recording) {
        recording.stopAndUnloadAsync();
      }
    };
  }, []);

  const startDurationTimer = () => {
    durationIntervalRef.current = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);
  };

  const stopDurationTimer = () => {
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current);
      durationIntervalRef.current = null;
    }
  };

  const handleStartRecording = async () => {
    try {
      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(newRecording);
      setRecordingState('recording');
      setDuration(0);
      startDurationTimer();
    } catch (error) {
      console.error('开始录音失败:', error);
      Alert.alert('错误', '无法开始录音，请检查麦克风权限');
    }
  };

  const handlePauseRecording = async () => {
    if (!recording) return;
    
    try {
      await recording.pauseAsync();
      setRecordingState('paused');
      stopDurationTimer();
    } catch (error) {
      console.error('暂停录音失败:', error);
    }
  };

  const handleResumeRecording = async () => {
    if (!recording) return;
    
    try {
      await recording.startAsync();
      setRecordingState('recording');
      startDurationTimer();
    } catch (error) {
      console.error('继续录音失败:', error);
    }
  };

  const handleStopRecording = async () => {
    if (!recording) return;
    
    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setAudioUri(uri);
      setRecordingState('completed');
      stopDurationTimer();
      setRecording(null);
      
      // TODO: 这里可以调用语音转写 API
      // 暂时使用占位文本
      setTranscription('语音转写功能开发中...');
    } catch (error) {
      console.error('停止录音失败:', error);
      Alert.alert('错误', '停止录音时出错');
    }
  };

  const handleSave = async () => {
    if (!audioUri) {
      Alert.alert('错误', '没有录音文件');
      return;
    }

    try {
      // 准备文件对象用于上传
      const fileName = `voice_${Date.now()}.m4a`;

      // 上传并保存
      await recordAPI.createVoice(
        {
          uri: audioUri,
          name: fileName,
          type: 'audio/m4a',
        },
        {
          mood: selectedMood,
          duration,
          tags: backgroundSound !== '无' ? [backgroundSound] : [],
        }
      );

      Alert.alert('成功', '语音日记已保存', [
        {
          text: '确定',
          onPress: () => {
            // 重置状态
            setRecordingState('idle');
            setDuration(0);
            setTranscription('');
            setAudioUri(null);
          },
        },
      ]);
    } catch (error) {
      console.error('保存语音日记失败:', error);
      Alert.alert('错误', '保存失败，请重试');
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      {/* 录音控制区域 */}
      <View style={[styles.recordingArea, { backgroundColor: colors.backgroundSecondary }]}>
        {/* 波形动画占位 */}
        <View style={styles.waveformContainer}>
          {recordingState === 'recording' ? (
            <ThemedText style={styles.waveformPlaceholder}>🎵 录音中...</ThemedText>
          ) : recordingState === 'paused' ? (
            <ThemedText style={styles.waveformPlaceholder}>⏸️ 已暂停</ThemedText>
          ) : recordingState === 'completed' ? (
            <ThemedText style={styles.waveformPlaceholder}>✅ 录音完成</ThemedText>
          ) : (
            <ThemedText style={styles.waveformPlaceholder}>🎙️ 准备录音</ThemedText>
          )}
        </View>

        {/* 录音时长 */}
        <ThemedText style={styles.duration}>{formatDuration(duration)}</ThemedText>

        {/* 录音按钮 */}
        <View style={styles.controlButtons}>
          {recordingState === 'idle' && (
            <Pressable
              onPress={handleStartRecording}
              style={[styles.recordButton, { backgroundColor: colors.primary }]}
            >
              <ThemedText style={styles.recordButtonIcon}>🎙️</ThemedText>
              <ThemedText style={styles.recordButtonText}>长按录音</ThemedText>
            </Pressable>
          )}

          {recordingState === 'recording' && (
            <>
              <Pressable
                onPress={handlePauseRecording}
                style={[styles.controlButton, { backgroundColor: colors.backgroundSecondary }]}
              >
                <ThemedText style={styles.controlButtonText}>⏸️ 暂停</ThemedText>
              </Pressable>
              <Pressable
                onPress={handleStopRecording}
                style={[styles.controlButton, { backgroundColor: colors.primary }]}
              >
                <ThemedText style={styles.controlButtonText}>⏹️ 完成</ThemedText>
              </Pressable>
            </>
          )}

          {recordingState === 'paused' && (
            <>
              <Pressable
                onPress={handleResumeRecording}
                style={[styles.controlButton, { backgroundColor: colors.primary }]}
              >
                <ThemedText style={styles.controlButtonText}>▶️ 继续</ThemedText>
              </Pressable>
              <Pressable
                onPress={handleStopRecording}
                style={[styles.controlButton, { backgroundColor: colors.backgroundSecondary }]}
              >
                <ThemedText style={styles.controlButtonText}>⏹️ 完成</ThemedText>
              </Pressable>
            </>
          )}
        </View>
      </View>

      {/* 录音完成后的编辑区域 */}
      {recordingState === 'completed' && (
        <>
          {/* 情绪选择 */}
          <View style={styles.section}>
            <ThemedText type="captionMedium" style={styles.sectionTitle}>
              选择情绪
            </ThemedText>
            <MoodChips
              data={emotionPresets}
              activeId={selectedMood}
              onSelect={setSelectedMood}
            />
          </View>

          {/* 语音转写文字 */}
          <View style={styles.section}>
            <ThemedText type="captionMedium" style={styles.sectionTitle}>
              语音转写（可编辑）
            </ThemedText>
            <TextInput
              style={[
                styles.transcriptionInput,
                {
                  backgroundColor: colors.backgroundSecondary,
                  color: colors.text,
                },
              ]}
              placeholder="语音转写内容将显示在这里..."
              placeholderTextColor={colors.textSecondary}
              multiline
              value={transcription}
              onChangeText={setTranscription}
              textAlignVertical="top"
            />
          </View>

          {/* 背景音效选择 */}
          <View style={styles.section}>
            <ThemedText type="captionMedium" style={styles.sectionTitle}>
              添加背景音效
            </ThemedText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.soundsContainer}
            >
              {backgroundSounds.map(sound => {
                const isSelected = sound === backgroundSound;
                return (
                  <Pressable
                    key={sound}
                    onPress={() => setBackgroundSound(sound)}
                    style={[
                      styles.soundButton,
                      isSelected && {
                        backgroundColor: colors.primary,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.soundLabel,
                        isSelected && styles.soundLabelActive,
                      ]}
                    >
                      {sound}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* 保存按钮 */}
          <Pressable
            onPress={handleSave}
            style={[
              styles.saveButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <ThemedText style={styles.saveButtonText}>完成</ThemedText>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
  },
  recordingArea: {
    borderRadius: VisualElements.borderRadius.card,
    padding: 24,
    alignItems: 'center',
    gap: 20,
    ...VisualElements.shadow.card,
  },
  waveformContainer: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveformPlaceholder: {
    fontSize: 24,
  },
  duration: {
    fontSize: 32,
    fontWeight: '600',
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  recordButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: VisualElements.borderRadius.button,
    alignItems: 'center',
    gap: 8,
  },
  recordButtonIcon: {
    fontSize: 32,
  },
  recordButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  controlButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: VisualElements.borderRadius.button,
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontWeight: '600',
  },
  transcriptionInput: {
    minHeight: 150,
    borderRadius: VisualElements.borderRadius.card,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
  },
  soundsContainer: {
    gap: 8,
  },
  soundButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: VisualElements.borderRadius.button,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  soundLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  soundLabelActive: {
    fontWeight: '600',
    color: NeutralColors.black,
  },
  saveButton: {
    paddingVertical: 12,
    borderRadius: VisualElements.borderRadius.button,
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: NeutralColors.black,
  },
});
