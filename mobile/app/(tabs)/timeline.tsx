import { StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

const TIMELINE = [
  { id: '1', date: '21:30', title: '和朋友夜跑', mood: '兴奋 · 0.82' },
  { id: '2', date: '19:05', title: '雨夜 coding', mood: '平静 · 0.63' },
  { id: '3', date: '13:20', title: '午后咖啡', mood: '放松 · 0.57' },
  { id: '4', date: '09:10', title: '晨间冥想', mood: '专注 · 0.74' },
];

export default function TimelineScreen() {
  const colorScheme = useColorScheme();
  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  const accent = '#7B6EF6';

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#05060F', dark: '#05060F' }}
      headerImage={<TimelineHero />}>
      <ThemedView style={{ gap: 20 }}>
        <ThemedText type="subtitle">垂直时光轴</ThemedText>
        <ThemedText style={styles.caption}>同步云端日记，纵览一天的情绪起伏</ThemedText>

        <View style={[styles.timelineColumn, { borderColor }]}>
          {TIMELINE.map((item, index) => (
            <View key={item.id} style={styles.timelineItem}>
              <View style={styles.iconWrapper}>
                <View style={[styles.node, { borderColor: accent }]} />
                {index !== TIMELINE.length - 1 && <View style={[styles.connector, { borderColor }]} />}
              </View>
              <View style={styles.itemContent}>
                <ThemedText style={styles.itemDate}>{item.date}</ThemedText>
                <ThemedText type="subtitle" style={styles.itemTitle}>
                  {item.title}
                </ThemedText>
                <ThemedText style={styles.itemMood}>{item.mood}</ThemedText>
              </View>
            </View>
          ))}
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

