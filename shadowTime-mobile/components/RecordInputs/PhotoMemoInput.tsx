import { useState } from 'react';
import { View, Button, Image, StyleSheet, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export function PhotoMemoInput() {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState('');

  async function handlePick() {
    const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  }

  return (
    <View style={styles.wrapper}>
      {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}
      <Button title="拍照记录" onPress={handlePick} />
      <TextInput
        placeholder="今天在[地点]拍了这张照片..."
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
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
  preview: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#eee',
    paddingVertical: 8,
  },
});

