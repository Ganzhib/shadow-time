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
 * @fileoverview Entry onboarding flow before entering tabs
 */

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, Pressable, StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';

import { EmotionPulseCard } from '@/components/RecordInputs/EmotionPulseCard';
import { PhotoStoryCard } from '@/components/RecordInputs/PhotoStoryCard';
import { SceneComposer } from '@/components/RecordInputs/SceneComposer';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ThemeCarousel } from '@/components/ThemePreview/ThemeCarousel';
import { TourGuideStepOne } from '@/components/TourGuide/step1';
import { TourGuideStepThree } from '@/components/TourGuide/step3';
import { TourGuideStepTwo } from '@/components/TourGuide/step2';
import {
  emotionPresets,
  memoryInsights,
  photoStories,
  scenePresets,
  themePresets,
  todayTimeline,
} from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();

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
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const handleComingSoon = (title: string) => {
    Alert.alert(title, '接口暂未接入，当前为静态演示。');
  };

  const totalSteps = 3;

  useEffect(() => {
    slideAnim.setValue(0);
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [currentStepIndex, slideAnim]);

  const finishOnboarding = () => {
    router.replace('/(tabs)/record');
  };

  const goToNextStep = () => {
    if (currentStepIndex >= totalSteps - 1) {
      finishOnboarding();
      return;
    }
    setCurrentStepIndex((prev) => prev + 1);
  };

  const skipOnboarding = () => {
    finishOnboarding();
  };

  const renderDiaryStack = () => (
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
      <ThemeCarousel data={themePresets} activeId={themeId} onSelect={setThemeId} />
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
    </View>
  );

  const renderTimelineStack = () => (
    <>
      <View style={[styles.timelinePreview, { borderColor }]}>
        {todayTimeline.map((item) => (
          <View key={item.id} style={styles.timelineRow}>
            <View style={styles.timelineTime}>
              <ThemedText style={styles.timelineTimeText}>{item.time}</ThemedText>
              <View
                style={[
                  styles.timelineDot,
                  { backgroundColor: item.highlight ? '#7B6EF6' : '#475569' },
                ]}
              />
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
      <Pressable
        onPress={() => handleComingSoon('时光轴 · 智能同步')}
        style={[styles.inlineCta, { backgroundColor: actionBackground }]}>
        <ThemedText style={[styles.inlineCtaText, { color: actionText }]}>
          前往时光轴查看更多
        </ThemedText>
      </Pressable>
    </>
  );

  const renderMemoryStack = () => (
    <>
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
      <Pressable
        onPress={() => handleComingSoon('记忆图谱 · AI 推荐')}
        style={[styles.inlineCta, { backgroundColor: '#0F172A' }]}>
        <ThemedText style={[styles.inlineCtaText, { color: '#fff' }]}>
          打开记忆地图查看完整图谱
        </ThemedText>
      </Pressable>
    </>
  );

  const getStepTitle = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return '日记';
      case 1:
        return '时光轴';
      default:
        return '记忆地图';
    }
  };

  const getStepDescription = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return '记录情绪文本、图文与场景皮肤';
      case 1:
        return '纵览全天节奏与即时情绪波动';
      default:
        return '洞察记忆图谱与主题推荐';
    }
  };

  const getStepAccent = (stepIndex: number) => {
    switch (stepIndex) {
      case 0:
        return '#9E8BFF';
      case 1:
        return '#6ED0F6';
      default:
        return '#F7C87C';
    }
  };

  const renderOnboardingControls = (accent: string) => (
    <View style={styles.onboardingControls}>
      <Pressable style={[styles.primaryCta, { backgroundColor: accent }]} onPress={goToNextStep}>
        <ThemedText style={styles.primaryCtaText}>
          {currentStepIndex === totalSteps - 1 ? '开启 Shadow Time' : '下一步'}
        </ThemedText>
      </Pressable>
      <Pressable onPress={skipOnboarding}>
        <ThemedText style={[styles.skipText, { color: mutedText }]}>跳过引导</ThemedText>
      </Pressable>
    </View>
  );

  const getGuideSection = (): ReactNode => {
    switch (currentStepIndex) {
      case 0:
        return (
          <TourGuideStepOne
            borderColor={borderColor}
            surfaceColor={surfaceColor}
            renderDiaryStack={renderDiaryStack}
            renderOnboardingControls={renderOnboardingControls}
          />
        );
      case 1:
        return (
          <TourGuideStepTwo
            borderColor={borderColor}
            surfaceColor={surfaceColor}
            renderTimelineStack={renderTimelineStack}
            renderOnboardingControls={renderOnboardingControls}
          />
        );
      default:
        return (
          <TourGuideStepThree
            borderColor={borderColor}
            surfaceColor={surfaceColor}
            renderMemoryStack={renderMemoryStack}
            renderOnboardingControls={renderOnboardingControls}
          />
        );
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<HeroHeader />}>
      <ThemedView style={styles.heroTextBlock}>
        {/* <ThemedText style={styles.tagline}>Shadow Time</ThemedText> */}
        {/* <ThemedText type="title" style={styles.title}>
          跨端氛围日记 · 引导模式
        </ThemedText> */}
        <ThemedText style={[styles.description, { color: mutedText }]}>
          第 {currentStepIndex + 1} / {totalSteps} 步 · {getStepTitle(currentStepIndex)}
        </ThemedText>
        <ThemedText style={{ color: mutedText, fontSize: 14 }}>
          {getStepDescription(currentStepIndex)}
        </ThemedText>
      </ThemedView>

      <Animated.View
        style={[
          styles.animatedSection,
          {
            opacity: slideAnim,
            transform: [
              {
                translateX: slideAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [36, 0],
                }),
              },
            ],
          },
        ]}>
        {getGuideSection()}
      </Animated.View>

      <View style={styles.progressRow}>
        {Array.from({ length: totalSteps }).map((_, index) => (
          <View
            key={`progress-${index}`}
            style={[
              styles.progressDot,
              { borderColor },
              index <= currentStepIndex
                ? {
                    backgroundColor: getStepAccent(index),
                    borderColor: getStepAccent(index),
                    opacity: 1,
                  }
                : null,
            ]}
          />
        ))}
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
  animatedSection: {
    width: '100%',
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
  onboardingControls: {
    gap: 12,
    marginTop: 8,
  },
  primaryCta: {
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryCtaText: {
    color: '#05060F',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  skipText: {
    fontSize: 14,
  },
  inlineCta: {
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 12,
  },
  inlineCtaText: {
    fontSize: 15,
    letterSpacing: 1,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  progressDot: {
    width: 44,
    height: 4,
    borderRadius: 999,
    opacity: 0.25,
    borderWidth: 1,
  },
});

