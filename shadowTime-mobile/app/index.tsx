import { View, StyleSheet, ScrollView } from 'react-native';

import { QuickTextInput } from '../components/RecordInputs/QuickTextInput';
import { MoodQuickCapture } from '../components/RecordInputs/MoodQuickCapture';
import { PhotoMemoInput } from '../components/RecordInputs/PhotoMemoInput';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <QuickTextInput />
      <PhotoMemoInput />
      <MoodQuickCapture />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
  },
});

