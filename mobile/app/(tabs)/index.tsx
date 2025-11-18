import { Alert, Pressable, StyleSheet, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

const featureCards = [
  {
    title: '日记编辑',
    description: '富文本 · 场景皮肤 · 合集管理',
    status: '编辑中',
    accent: '#9E8BFF',
  },
  {
    title: '时光轴',
    description: '垂直时间线与情绪分布一览',
    status: '洞察中',
    accent: '#6ED0F6',
  },
  {
    title: '记忆图谱',
    description: '情绪趋势 / 关键词云 / 关联图',
    status: 'AI 增强',
    accent: '#F7C87C',
  },
];

const insights = [
  { label: '今日心情', value: '温暖 · 0.72' },
  { label: '待整理', value: '3 篇日记' },
  { label: '跨端同步', value: '开启' },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();

  const borderColor = colorScheme === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)';
  const surfaceColor = colorScheme === 'dark' ? 'rgba(9,11,24,0.92)' : 'rgba(255,255,255,0.95)';
  const mutedText = colorScheme === 'dark' ? 'rgba(226,232,255,0.7)' : 'rgba(71,85,105,1)';
  const actionBackground = colorScheme === 'dark' ? 'rgba(17,24,39,0.88)' : 'rgba(15,23,42,0.07)';
  const actionText = colorScheme === 'dark' ? '#fff' : '#0f172a';
  const actionSubtle = colorScheme === 'dark' ? 'rgba(255,255,255,0.7)' : 'rgba(15,23,42,0.7)';

  const handleComingSoon = (title: string) => {
    Alert.alert(title, '移动端模块构建中，敬请期待。');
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
          参考 Web 控制台的体验，现在可以在掌心完成快速记录、情绪校准与图谱纵览。
        </ThemedText>
      </ThemedView>

      <View style={styles.insightRow}>
        {insights.map((item) => (
          <View
            key={item.label}
            style={[styles.insightCard, { borderColor, backgroundColor: surfaceColor }]}>
            <ThemedText style={styles.insightLabel}>{item.label}</ThemedText>
            <ThemedText type="subtitle">{item.value}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <ThemedText type="subtitle">核心模块</ThemedText>
        <ThemedText style={{ color: mutedText }}>与 Web 控制台保持一致的三大入口</ThemedText>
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
