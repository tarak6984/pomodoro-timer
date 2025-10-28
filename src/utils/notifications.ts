import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const notificationService = {
  // Request permissions
  async requestPermissions(): Promise<boolean> {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Notification permissions not granted');
      return false;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#ff6b6b',
      });
    }

    return true;
  },

  // Schedule session complete notification
  async scheduleSessionComplete(sessionType: 'work' | 'break') {
    const hasPermission = await this.requestPermissions();
    if (!hasPermission) return;

    const title = sessionType === 'work' ? '🍅 Focus Session Complete!' : '☕ Break Time Over!';
    const body =
      sessionType === 'work'
        ? 'Great work! Time for a well-deserved break.'
        : 'Break complete! Ready to focus again?';

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: null, // Immediate
    });
  },

  // Schedule timed notification
  async scheduleTimedNotification(seconds: number, title: string, body: string) {
    const hasPermission = await this.requestPermissions();
    if (!hasPermission) return null;

    return await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds,
        repeats: false,
      },
    });
  },

  // Cancel all notifications
  async cancelAll() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },

  // Cancel specific notification
  async cancelNotification(notificationId: string) {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  },

  // Send encouraging notification during work session
  async sendEncouragingNotification() {
    const messages = [
      "You're doing great! Keep focusing! 🔥",
      'Halfway there! Stay strong! 💪',
      'Almost done! You got this! 🎯',
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🍅 Keep Going!',
        body: randomMessage,
        sound: false,
      },
      trigger: null,
    });
  },
};
