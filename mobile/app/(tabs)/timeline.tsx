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
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { timelineMonths, todayTimeline } from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TimelineScreen() {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  const accent = '#7B6EF6';
  const muted = colorScheme === 'dark' ? 'rgba(226,232,255,0.7)' : 'rgba(71,85,105,1)';

  const [monthId, setMonthId] = useState(timelineMonths[2].id);
  const [activeEntry, setActiveEntry] = useState(todayTimeline[0].id);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<TimelineHero />}>
      <ThemedView style={{ gap: 20 }}>
        <ThemedText type="subtitle">垂直时光轴</ThemedText>
        <ThemedText style={styles.caption}>README 中描述的「按月份切换 + 情绪分布」体验</ThemedText>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthRow}>
          {timelineMonths.map((month) => {
            const active = month.id === monthId;
            return (
              <Pressable key={month.id} onPress={() => setMonthId(month.id)} style={[styles.monthChip, { borderColor: active ? accent : borderColor, backgroundColor: active ? 'rgba(123,110,246,0.15)' : 'transparent' }]}>
                <ThemedText style={[styles.monthLabel, { color: active ? accent : undefined }]}>{month.label}</ThemedText>
                <ThemedText style={{ color: muted, fontSize: 12 }}>{month.insight}</ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={[styles.timelineColumn, { borderColor }]}>
          {todayTimeline.map((item, index) => {
            const active = item.id === activeEntry;
            return (
              <Pressable key={item.id} onPress={() => setActiveEntry(item.id)} style={styles.timelineItem}>
                <View style={styles.iconWrapper}>
                  <View style={[styles.node, { borderColor: active ? accent : borderColor, backgroundColor: active ? accent : '#05060F' }]} />
                  {index !== todayTimeline.length - 1 && <View style={[styles.connector, { borderColor }]} />}
                </View>
                <View style={styles.itemContent}>
                  <ThemedText style={styles.itemDate}>{item.time}</ThemedText>
                  <ThemedText type="subtitle" style={styles.itemTitle}>
                    {item.title}
                  </ThemedText>
                  <View style={styles.moodLine}>
                    <ThemedText style={styles.itemMood}>情绪 {item.mood}</ThemedText>
                    <View style={[styles.moodBubble, { backgroundColor: active ? '#F7C87C' : 'rgba(148,163,184,0.15)' }]}>
                      <ThemedText style={styles.moodBubbleText}>{item.sentiment}</ThemedText>
                    </View>
                  </View>
                  {active && item.location ? (
                    <ThemedText style={{ color: muted, fontSize: 13 }}>地点 · {item.location}</ThemedText>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.tipCard, { borderColor }]}>
          <ThemedText type="subtitle">交互惊喜</ThemedText>
          <ThemedText style={{ color: muted }}>
            长按节点会出现 README 提到的情绪小气泡动画（当前为示意）。滑动到「去年今日」时会提醒「卡片自动加时光滤镜」。
          </ThemedText>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const TimelineHero = () => (
  <View style={styles.hero}>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroLabel}>
      Timeline
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroTitle}>
      垂直视图 · 情绪曲线
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroDescription}>
      对齐 Web 控制台的分层视图，移动端也能一眼掌握全天节奏。
    </ThemedText>
  </View>
);

const styles = StyleSheet.create({
  caption: {
    fontSize: 14,
    opacity: 0.8,
  },
  monthRow: {
    gap: 10,
    paddingVertical: 4,
  },
  monthChip: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 4,
  },
  monthLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  timelineColumn: {
    borderLeftWidth: 1,
    paddingLeft: 24,
    gap: 24,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 16,
  },
  iconWrapper: {
    width: 24,
    alignItems: 'center',
  },
  node: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    backgroundColor: '#05060F',
  },
  connector: {
    flex: 1,
    width: 1,
    borderLeftWidth: 1,
    marginTop: 4,
  },
  itemContent: {
    flex: 1,
    gap: 4,
  },
  itemDate: {
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  itemTitle: {
    fontSize: 20,
  },
  itemMood: {
    fontSize: 14,
    opacity: 0.8,
  },
  moodLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  moodBubble: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  moodBubbleText: {
    fontSize: 13,
    fontWeight: '600',
  },
  tipCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    gap: 6,
  },
  hero: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 32,
    gap: 10,
  },
  heroLabel: {
    letterSpacing: 6,
    textTransform: 'uppercase',
    fontSize: 12,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '700',
  },
  heroDescription: {
    fontSize: 15,
    lineHeight: 22,
  },
});

