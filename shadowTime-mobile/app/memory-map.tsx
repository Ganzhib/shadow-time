import { SafeAreaView, Text, StyleSheet } from 'react-native';

export default function MemoryMapScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>记忆图谱</Text>
      <Text style={styles.body}>TODO: Tabs for 情绪趋势 / 关键词 / 关联图</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    color: '#666',
  },
});

