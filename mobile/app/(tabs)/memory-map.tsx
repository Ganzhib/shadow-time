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
import { Pressable, StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  associationGraph,
  emotionTrendWeek,
  keywordCloud,
  memoryInsights,
} from '@/constants/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';

type TabId = 'trend' | 'keywords' | 'graph';

export default function MemoryMapScreen() {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)';
  const pillBg = colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';
  const muted = colorScheme === 'dark' ? 'rgba(226,232,255,0.7)' : 'rgba(71,85,105,1)';

  const [tab, setTab] = useState<TabId>('trend');

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<MemoryHero />}>
      <ThemedView style={{ gap: 18 }}>
        <ThemedText type="subtitle">记忆图谱</ThemedText>
        <ThemedText style={styles.caption}>README 里的「情绪趋势 / 关键词 / 关联图」在此呈现</ThemedText>

        <View style={styles.insightRow}>
          {memoryInsights.map((insight) => (
            <View key={insight.label} style={[styles.insightCard, { borderColor }]}>
              <ThemedText style={styles.insightLabel}>{insight.label}</ThemedText>
              <ThemedText type="subtitle">{insight.value}</ThemedText>
              <ThemedText style={{ color: muted, fontSize: 13 }}>{insight.description}</ThemedText>
            </View>
          ))}
        </View>

        <View style={styles.tabs}>
          {tabLabels.map((item) => {
            const active = item.id === tab;
            return (
              <Pressable key={item.id} onPress={() => setTab(item.id)} style={[styles.tabButton, { backgroundColor: active ? '#7B6EF6' : pillBg }]}>
                <ThemedText style={{ color: active ? '#fff' : undefined }}>{item.label}</ThemedText>
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.surface, { borderColor }]}>{renderTabContent(tab, { borderColor, pillBg, muted })}</View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const tabLabels: { id: TabId; label: string }[] = [
  { id: 'trend', label: '情绪趋势' },
  { id: 'keywords', label: '关键词云' },
  { id: 'graph', label: '关联图谱' },
];

const renderTabContent = (
  tab: TabId,
  palette: { borderColor: string; pillBg: string; muted: string },
) => {
  switch (tab) {
    case 'trend':
      return (
        <View style={{ gap: 12 }}>
          <ThemedText style={styles.caption}>周视角 · 情绪指数</ThemedText>
          <View style={styles.trendRow}>
            {emotionTrendWeek.map((point) => (
              <View key={point.day} style={styles.barWrapper}>
                <View style={[styles.bar, { height: 160 * point.value }]} />
                <ThemedText style={styles.barLabel}>{point.day}</ThemedText>
              </View>
            ))}
          </View>
          <ThemedText style={{ color: palette.muted, fontSize: 13 }}>
            指数{'>'}0.65 会触发暖色滤镜推荐，指数{'<'}0.45 会建议开启「留白主题」。
          </ThemedText>
        </View>
      );
    case 'keywords':
      return (
        <View style={{ gap: 12 }}>
          <ThemedText style={styles.caption}>本周高频词</ThemedText>
          <View style={styles.keywordCloud}>
            {keywordCloud.map((keyword) => (
              <View
                key={keyword.text}
                style={[styles.keywordPill, { paddingVertical: 6, paddingHorizontal: 14, backgroundColor: palette.pillBg }]}>
                <ThemedText style={{ fontSize: 8 + keyword.weight }}>{keyword.text}</ThemedText>
              </View>
            ))}
          </View>
          <ThemedText style={{ color: palette.muted, fontSize: 13 }}>
            点击关键词即可筛选对应日记（当前为静态占位）。
          </ThemedText>
        </View>
      );
    case 'graph':
    default:
      return (
        <View style={{ gap: 12 }}>
          <ThemedText style={styles.caption}>人物 / 地点 / 事件</ThemedText>
          <View style={styles.associationList}>
            {associationGraph.map((link) => (
              <View key={`${link.source}-${link.target}`} style={styles.connection}>
                <ThemedText style={styles.connectionNode}>{link.source}</ThemedText>
                <View style={styles.connector} />
                <ThemedText style={styles.connectionNode}>{link.target}</ThemedText>
              </View>
            ))}
          </View>
          <ThemedText style={{ color: palette.muted, fontSize: 13 }}>
            完整版本会用 D3.js 绘制可拖拽节点，这里展示数据结构与文案逻辑。
          </ThemedText>
        </View>
      );
  }
};

const MemoryHero = () => (
  <View style={styles.hero}>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroLabel}>
      Memory Map
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroTitle}>
      让记忆关系更立体
    </ThemedText>
    <ThemedText lightColor="#fff" darkColor="#fff" style={styles.heroDescription}>
      来自 Web 控制台的 AI 分析组件，移动端也能随时查看。
    </ThemedText>
  </View>
);

const styles = StyleSheet.create({
  caption: {
    fontSize: 14,
    opacity: 0.8,
  },
  insightRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  insightCard: {
    flex: 1,
    minWidth: 140,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    gap: 4,
  },
  insightLabel: {
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  tabs: {
    flexDirection: 'row',
    gap: 10,
  },
  tabButton: {
    flex: 1,
    borderRadius: 999,
    alignItems: 'center',
    paddingVertical: 10,
  },
  surface: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    gap: 16,
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 12,
  },
  barWrapper: {
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  bar: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#7B6EF6',
  },
  barLabel: {
    fontSize: 12,
    letterSpacing: 2,
  },
  keywordCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  keywordPill: {
    borderRadius: 999,
  },
  associationList: {
    gap: 10,
  },
  connection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  connector: {
    flex: 1,
    height: 1,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  connectionNode: {
    fontSize: 16,
    fontWeight: '600',
  },
  hero: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 32,
    gap: 8,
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

