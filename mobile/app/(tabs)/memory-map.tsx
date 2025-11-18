import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

const TREND = [
  { label: '周一', value: 0.6 },
  { label: '周二', value: 0.4 },
  { label: '周三', value: 0.8 },
  { label: '周四', value: 0.5 },
  { label: '周五', value: 0.7 },
];

const KEYWORDS = [
  { text: '代码', weight: 24 },
  { text: '旅行', weight: 20 },
  { text: '咖啡', weight: 18 },
  { text: '雨夜', weight: 16 },
  { text: '朋友', weight: 22 },
];

const ASSOCIATIONS = [
  { source: '我', target: '小李' },
  { source: '我', target: '西湖' },
  { source: '小李', target: '咖啡' },
];

export default function MemoryMapScreen() {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)';
  const pillBg = colorScheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)';

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<MemoryHero />}>
      <ThemedView style={{ gap: 18 }}>
        <ThemedText type="subtitle">记忆图谱</ThemedText>
        <ThemedText style={styles.caption}>情绪趋势 / 关键词云 / 关联图一站式浏览</ThemedText>

        <View style={[styles.surface, { borderColor }]}>
          <ThemedText type="subtitle">情绪趋势</ThemedText>
          <View style={styles.trendRow}>
            {TREND.map((point) => (
              <View key={point.label} style={styles.barWrapper}>
                <View style={[styles.bar, { height: 160 * point.value }]} />
                <ThemedText style={styles.barLabel}>{point.label}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.surface, { borderColor }]}>
          <ThemedText type="subtitle">关键词云</ThemedText>
          <View style={styles.keywordCloud}>
            {KEYWORDS.map((keyword) => (
              <View
                key={keyword.text}
                style={[
                  styles.keywordPill,
                  { paddingVertical: 6, paddingHorizontal: 14, backgroundColor: pillBg },
                ]}>
                <ThemedText style={{ fontSize: keyword.weight / 2 }}>{keyword.text}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.surface, { borderColor }]}>
          <ThemedText type="subtitle">关联图谱</ThemedText>
          <View style={styles.associationList}>
            {ASSOCIATIONS.map((link) => (
              <View key={`${link.source}-${link.target}`} style={styles.connection}>
                <ThemedText style={styles.connectionNode}>{link.source}</ThemedText>
                <View style={styles.connector} />
                <ThemedText style={styles.connectionNode}>{link.target}</ThemedText>
              </View>
            ))}
          </View>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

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

