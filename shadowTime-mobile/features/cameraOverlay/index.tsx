import { View, Text, StyleSheet } from 'react-native';

export function CameraOverlay() {
  return (
    <View style={styles.overlay}>
      <Text style={styles.text}>滤镜预览（开发中）</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  text: {
    color: '#fff',
  },
});

