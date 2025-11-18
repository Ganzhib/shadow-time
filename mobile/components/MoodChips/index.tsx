import { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { EmotionPreset } from '@/constants/mockData';

type MoodChipsProps = {
  data: EmotionPreset[];
  activeId: string;
  onSelect: (id: string) => void;
};

export const MoodChips = memo(function MoodChips({ data, activeId, onSelect }: MoodChipsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {data.map((item) => {
        const active = item.id === activeId;

        return (
          <Pressable key={item.id} onPress={() => onSelect(item.id)} style={[styles.chip, { borderColor: active ? item.tone : 'rgba(148,163,184,0.4)', backgroundColor: active ? item.tone : 'transparent' }]}>
            <View style={styles.row}>
              <ThemedText style={styles.icon}>{item.icon}</ThemedText>
              <ThemedText style={[styles.label, { color: active ? '#05060F' : undefined }]}>{item.label}</ThemedText>
            </View>
            <ThemedText style={[styles.summary, { color: active ? '#05060Fcc' : 'rgba(148,163,184,0.9)' }]} numberOfLines={1}>
              {item.summary}
            </ThemedText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: 12,
    paddingVertical: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
    minWidth: 150,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    fontSize: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  summary: {
    fontSize: 12,
  },
});


