import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

import { useSession } from '../../providers/sessionProvider';
import { apiClient } from '../../services/apiClient';

export function QuickTextInput() {
  const [text, setText] = useState('');
  const { token } = useSession();

  async function handleSave() {
    if (!text.trim()) return;
    await apiClient.post(
      '/diaries',
      { content: text, type: 'quick-text' },
      { headers: { Authorization: `Bearer ${token}` } },
    );
    setText('');
  }

  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholder="晚间，今天..."
        value={text}
        onChangeText={setText}
        style={styles.input}
        multiline={true}
      />
      <Button title="记录" onPress={handleSave} />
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
  input: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
});

