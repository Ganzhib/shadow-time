import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MOOD_PRESETS } from '../../utils/moodPresets';

export function MoodQuickCapture() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>情绪速记</Text>
      <View style={styles.grid}>
        {MOOD_PRESETS.map((mood) => (
          <Pressable key={mood.id} style={[styles.mood, { backgroundColor: mood.color }]}>
            <Text style={styles.moodText}>{mood.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#fff',
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mood: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  moodText: {
    color: '#fff',
    fontWeight: '600',
  },
});

