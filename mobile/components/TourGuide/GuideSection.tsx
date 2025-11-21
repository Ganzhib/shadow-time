import { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type GuideSectionProps = {
  kicker: string;
  title: string;
  description: string;
  accent: string;
  borderColor: string;
  surfaceColor: string;
  children: ReactNode;
};

export const GuideSection = ({
  kicker,
  title,
  description,
  accent,
  borderColor,
  surfaceColor,
  children,
}: GuideSectionProps) => (
  <View style={[styles.guideSection, { borderColor, backgroundColor: surfaceColor }]}>
    <View style={styles.guideHeaderRow}>
      <View style={{ flex: 1 }}>
        <ThemedText style={[styles.guideKicker, { color: accent }]}>{kicker}</ThemedText>
        <ThemedText type="title" style={styles.guideTitle}>
          {title}
        </ThemedText>
        <ThemedText style={styles.guideDescription}>{description}</ThemedText>
      </View>
    </View>
    <View style={{ gap: 16 }}>{children}</View>
  </View>
);

const styles = StyleSheet.create({
  guideSection: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    gap: 20,
  },
  guideHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  guideKicker: {
    fontSize: 13,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  guideTitle: {
    marginTop: 4,
  },
  guideDescription: {
    marginTop: 4,
    fontSize: 15,
    lineHeight: 22,
  },
});

