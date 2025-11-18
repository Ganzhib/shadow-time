import { memo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { ThemePreset } from '@/constants/mockData';

type ThemeCarouselProps = {
  data: ThemePreset[];
  activeId: string;
  onSelect: (id: string) => void;
};

export const ThemeCarousel = memo(function ThemeCarousel({
  data,
  activeId,
  onSelect,
}: ThemeCarouselProps) {
  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => {
        const active = item.id === activeId;
        return (
          <Pressable onPress={() => onSelect(item.id)} style={[styles.card, { borderColor: active ? item.gradient[0] : 'rgba(148,163,184,0.3)', backgroundColor: `${item.gradient[0]}20` }]}>
            <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: `${item.gradient[1]}aa` }]}>
                <ThemedText style={styles.badgeText}>
                  {item.time} · {item.weather}
                </ThemedText>
              </View>
              <View style={[styles.badge, { backgroundColor: `${item.gradient[0]}aa` }]}>
                <ThemedText style={styles.badgeText}>{item.mood}</ThemedText>
              </View>
            </View>

            <ThemedText type="subtitle">{item.name}</ThemedText>
            <ThemedText style={styles.texture}>{item.texture}</ThemedText>
            <ThemedText style={styles.hint}>点击应用到 Web & 移动端</ThemedText>
          </Pressable>
        );
      }}
    />
  );
});

const styles = StyleSheet.create({
  list: {
    gap: 14,
    paddingVertical: 4,
  },
  card: {
    width: 220,
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    gap: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    fontSize: 12,
    color: '#fff',
  },
  texture: {
    fontSize: 14,
    opacity: 0.85,
  },
  hint: {
    fontSize: 12,
    opacity: 0.7,
  },
});


