import { View, Text, StyleSheet, Button } from 'react-native';

import { useTheme } from '../../providers/themeProvider';

export function ThemePreviewCard() {
  const { theme } = useTheme();

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{theme.name}</Text>
      <View style={styles.palette}>
        {theme.palette.map((color) => (
          <View key={color} style={[styles.swatch, { backgroundColor: color }]} />
        ))}
      </View>
      <Button title="管理主题" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#fff',
    gap: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  palette: {
    flexDirection: 'row',
    gap: 8,
  },
  swatch: {
    flex: 1,
    height: 32,
    borderRadius: 8,
  },
});

