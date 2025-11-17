import * as Notifications from 'expo-notifications';

export async function requestNotificationPermission() {
  const settings = await Notifications.requestPermissionsAsync();
  return settings.granted;
}

export async function scheduleReminder(title: string, body: string, trigger: Date) {
  return Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger,
  });
}

