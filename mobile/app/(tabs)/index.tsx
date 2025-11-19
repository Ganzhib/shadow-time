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
 * @fileoverview [Brief description of this file]
 * @author 甘智斌
 * @created 2025
 */

import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { EmotionPulseCard } from '@/components/RecordInputs/EmotionPulseCard';
import { PhotoStoryCard } from '@/components/RecordInputs/PhotoStoryCard';
import { SceneComposer } from '@/components/RecordInputs/SceneComposer';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ThemeCarousel } from '@/components/ThemePreview/ThemeCarousel';
import {
  emotionPresets,
  memoryInsights,
  photoStories,
  scenePresets,
  themePresets,
  todayTimeline,
} from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

const featureCards = [
  {
    title: '日记编辑',
    description: '富文本 · 场景皮肤 · 合集管理',
    status: '随手记',
    accent: '#9E8BFF',
  },
  {
    title: '时光轴',
    description: '垂直时间线与情绪分布一览',
    status: '实时同步',
    accent: '#6ED0F6',
  },
  {
    title: '记忆图谱',
    description: '情绪趋势 / 关键词云 / 关联图',
    status: 'AI 增强',
    accent: '#F7C87C',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  const surfaceColor = colorScheme === 'dark' ? 'rgba(9,11,24,0.92)' : 'rgba(255,255,255,0.95)';
  const mutedText = colorScheme === 'dark' ? 'rgba(226,232,255,0.7)' : 'rgba(71,85,105,1)';
  const actionBackground = colorScheme === 'dark' ? 'rgba(17,24,39,0.88)' : 'rgba(15,23,42,0.07)';
  const actionText = colorScheme === 'dark' ? '#fff' : '#0f172a';
  const actionSubtle = colorScheme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(15,23,42,0.7)';

  const [draft, setDraft] = useState(scenePresets[2].suggestion);
  const [sceneId, setSceneId] = useState(scenePresets[2].id);
  const [photoId, setPhotoId] = useState(photoStories[0].id);
  const [emotionId, setEmotionId] = useState(emotionPresets[0].id);
  const [themeId, setThemeId] = useState(themePresets[0].id);

  const handleComingSoon = (title: string) => {
    Alert.alert(title, '接口暂未接入，当前为静态演示。');
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<HeroHeader />}>
      <ThemedView style={styles.heroTextBlock}>
        <ThemedText style={styles.tagline}>Shadow Time</ThemedText>
        <ThemedText type="title" style={styles.title}>
          跨端氛围日记 · 移动端
        </ThemedText>
        <ThemedText style={[styles.description, { color: mutedText }]}>
          对齐 README 中的三种随手记方式、主题系统与图谱洞察，接口先留空。
        </ThemedText>
      </ThemedView>

      <View style={styles.insightRow}>
        {memoryInsights.map((insight) => (
          <View
            key={insight.label}
            style={[styles.insightCard, { borderColor, backgroundColor: surfaceColor }]}>
            <ThemedText style={styles.insightLabel}>{insight.label}</ThemedText>
            <ThemedText type="subtitle">{insight.value}</ThemedText>
            <ThemedText style={{ color: mutedText, fontSize: 13 }}>{insight.description}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">随手记 · 三种方式</ThemedText>
        <ThemedText style={{ color: mutedText }}>文字 / 图文 / 情绪速记</ThemedText>
      </View>

      <View style={{ gap: 16 }}>
        <SceneComposer
          value={draft}
          onChange={setDraft}
          presets={scenePresets}
          activeId={sceneId}
          onSelectPreset={setSceneId}
        />
        <PhotoStoryCard stories={photoStories} currentId={photoId} onChangeStory={setPhotoId} />
        <EmotionPulseCard presets={emotionPresets} activeId={emotionId} onSelect={setEmotionId} />
      </View>

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">主题推荐</ThemedText>
        <ThemedText style={{ color: mutedText }}>根据时间 / 天气 / 情绪自动匹配</ThemedText>
      </View>
      <ThemeCarousel data={themePresets} activeId={themeId} onSelect={setThemeId} />

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">模块入口</ThemedText>
        <ThemedText style={{ color: mutedText }}>与 Web 端保持一致的三大核心</ThemedText>
      </View>

      <View style={styles.cardGrid}>
        {featureCards.map((card) => (
          <Pressable
            key={card.title}
            onPress={() => handleComingSoon(card.title)}
            style={[
              styles.featureCard,
              { borderColor, backgroundColor: surfaceColor, shadowColor: card.accent },
            ]}
            android_ripple={{ color: 'rgba(255,255,255,0.08)' }}>
            <View style={[styles.badge, { backgroundColor: card.accent }]}>
              <ThemedText style={styles.badgeText}>{card.status}</ThemedText>
            </View>
            <ThemedText type="subtitle" style={styles.cardTitle}>
              {card.title}
            </ThemedText>
            <ThemedText style={[styles.cardDescription, { color: mutedText }]}>
              {card.description}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">今日节奏</ThemedText>
        <ThemedText style={{ color: mutedText }}>纵览时间线与情绪评分</ThemedText>
      </View>

      <View style={[styles.timelinePreview, { borderColor }]}>
        {todayTimeline.map((item) => (
          <View key={item.id} style={styles.timelineRow}>
            <View style={styles.timelineTime}>
              <ThemedText style={styles.timelineTimeText}>{item.time}</ThemedText>
              <View style={[styles.timelineDot, { backgroundColor: item.highlight ? '#7B6EF6' : '#475569' }]} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText type="subtitle">{item.title}</ThemedText>
              <ThemedText style={{ color: mutedText, fontSize: 14 }}>
                情绪 {item.mood} · 指数 {item.sentiment}
              </ThemedText>
            </View>
            {item.location ? <ThemedText style={styles.locationChip}>{item.location}</ThemedText> : null}
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">快速行动</ThemedText>
      </View>

      <View style={styles.actionsRow}>
        <ActionPill
          title="新建日记"
          description="捕捉此刻情绪"
          onPress={() => handleComingSoon('新建日记')}
          backgroundColor={actionBackground}
          titleColor={actionText}
          descriptionColor={actionSubtle}
        />
        <ActionPill
          title="同步到云"
          description="加密备份"
          onPress={() => handleComingSoon('同步到云')}
          backgroundColor={actionBackground}
          titleColor={actionText}
          descriptionColor={actionSubtle}
        />
      </View>
    </ParallaxScrollView>
  );
}

const HeroHeader = () => (
  <View style={styles.heroHeader}>
    <View style={styles.heroGlow} />
    <View style={styles.heroContent}>
      <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroKicker}>
        氛围感记录
      </ThemedText>
      <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroHeading}>
        Shadow Time
      </ThemedText>
      <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroSubheading}>
        记忆图谱与情绪的沉浸式时间线
      </ThemedText>
    </View>
  </View>
);

type ActionPillProps = {
  title: string;
  description: string;
  onPress: () => void;
  backgroundColor: string;
  titleColor: string;
  descriptionColor: string;
};

const ActionPill = ({
  title,
  description,
  onPress,
  backgroundColor,
  titleColor,
  descriptionColor,
}: ActionPillProps) => (
  <Pressable style={[styles.actionPill, { backgroundColor }]} onPress={onPress}>
    <ThemedText type="subtitle" style={[styles.actionTitle, { color: titleColor }]}>
      {title}
    </ThemedText>
    <ThemedText style={[styles.actionDescription, { color: descriptionColor }]}>
      {description}
    </ThemedText>
  </Pressable>
);

const styles = StyleSheet.create({
  heroHeader: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 32,
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 180,
    backgroundColor: '#7B6EF6',
    opacity: 0.45,
    top: 40,
    right: -30,
  },
  heroContent: {
    gap: 8,
  },
  heroKicker: {
    textTransform: 'uppercase',
    letterSpacing: 6,
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
  },
  heroHeading: {
    fontSize: 42,
    fontWeight: '700',
    color: '#fff',
  },
  heroSubheading: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
  },
  heroTextBlock: {
    gap: 12,
    paddingBottom: 8,
  },
  tagline: {
    textTransform: 'uppercase',
    letterSpacing: 6,
    fontSize: 12,
  },
  title: {
    lineHeight: 36,
  },
  description: {
    fontSize: 16,
    lineHeight: 22,
  },
  insightRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  insightCard: {
    flex: 1,
    minWidth: 150,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    gap: 4,
  },
  insightLabel: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 4,
  },
  sectionHeader: {
    marginTop: 16,
    gap: 4,
  },
  cardGrid: {
    gap: 16,
  },
  featureCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    gap: 8,
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#05060F',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 24,
  },
  cardDescription: {
    fontSize: 16,
    lineHeight: 22,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  timelinePreview: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
    gap: 18,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  timelineTime: {
    alignItems: 'center',
    gap: 6,
  },
  timelineTimeText: {
    fontSize: 12,
    letterSpacing: 1,
  },
  timelineDot: {
    width: 6,
    height: 32,
    borderRadius: 999,
  },
  locationChip: {
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.45)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
  },
  actionPill: {
    flex: 1,
    minWidth: 160,
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 18,
  },
  actionTitle: {
    fontSize: 18,
  },
  actionDescription: {
    fontSize: 14,
  },
});
