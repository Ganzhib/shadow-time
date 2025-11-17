import { ScrollView, Text, StyleSheet } from 'react-native';

import { ThemePreviewCard } from '../components/ThemePreview/ThemePreviewCard';

export default function SettingsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>主题与偏好</Text>
      <ThemePreviewCard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
  },
});

