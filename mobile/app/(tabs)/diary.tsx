import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

const MOODS = ['温暖', '松弛', '专注', '灵感', '留白'];

const MOCK_CARDS = [
  { id: '1', title: '和朋友夜跑', mood: '兴奋' },
  { id: '2', title: '雨夜 coding', mood: '平静' },
  { id: '3', title: '海边散步', mood: '松弛' },
];

export default function DiaryScreen() {
  const colorScheme = useColorScheme();
  const [draft, setDraft] = useState('');
  const [selectedMood, setSelectedMood] = useState('温暖');

  const translucentBorder = colorScheme === 'dark' ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)';
  const cardSurface = colorScheme === 'dark' ? 'rgba(11,15,30,0.9)' : 'rgba(255,255,255,0.95)';
  const placeholder = colorScheme === 'dark' ? 'rgba(226,232,255,0.5)' : 'rgba(71,85,105,0.7)';
  const badgeBg = colorScheme === 'dark' ? '#111a39' : '#e0e7ff';

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#0b0f21', dark: '#0b0f21' }}
      headerImage={<DiaryHero />}>
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">记录 & 设计氛围</ThemedText>
          <ThemedText style={styles.sectionCaption}>富文本草稿 + Mood 快捷键</ThemedText>
        </View>

        <View style={[styles.editorCard, { borderColor: translucentBorder, backgroundColor: cardSurface }]}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="晚间氛围 · 写下今天的故事..."
            placeholderTextColor={placeholder}
            multiline
            textAlignVertical="top"
            style={styles.textArea}
          />
          <View style={styles.moodRow}>
            {MOODS.map((mood) => (
              <Pressable
                key={mood}
                onPress={() => setSelectedMood(mood)}
                style={[
                  styles.moodChip,
                  {
                    backgroundColor: selectedMood === mood ? '#7B6EF6' : badgeBg,
                    borderColor: translucentBorder,
                  },
                ]}>
                <ThemedText
                  style={{
                    color: selectedMood === mood ? '#fff' : '#0f172a',
                    fontSize: 13,
                    fontWeight: '600',
                  }}>
                  {mood}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle">卡片整理</ThemedText>
          <ThemedText style={styles.sectionCaption}>同步 Web 控制台的收藏</ThemedText>
        </View>

        <View style={styles.cardStack}>
          {MOCK_CARDS.map((card) => (
            <View
              key={card.id}
              style={[
                styles.diaryCard,
                {
                  borderColor: translucentBorder,
                  backgroundColor: cardSurface,
                },
              ]}>
              <ThemedText style={styles.cardTitle}>{card.title}</ThemedText>
              <ThemedText style={styles.cardMood}>情绪：{card.mood}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const DiaryHero = () => (
  <View style={styles.hero}>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroEyebrow}>
      Diary Studio
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroTitle}>
      记录情绪 · 自由排版
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroDescription}>
      结合 Web 控制台的主题色与模板，快速捕捉你的每一次心动。
    </ThemedText>
  </View>
);

const styles = StyleSheet.create({
  section: {
    gap: 16,
  },
  sectionHeader: {
    gap: 4,
  },
  sectionCaption: {
    fontSize: 14,
    opacity: 0.75,
  },
  editorCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    gap: 16,
  },
  textArea: {
    minHeight: 180,
    fontSize: 18,
    lineHeight: 26,
  },
  moodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  moodChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  cardStack: {
    gap: 12,
  },
  diaryCard: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    gap: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  cardMood: {
    fontSize: 14,
    opacity: 0.8,
  },
  hero: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 32,
    gap: 8,
  },
  heroEyebrow: {
    letterSpacing: 6,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '700',
  },
  heroDescription: {
    fontSize: 15,
    lineHeight: 22,
  },
});

