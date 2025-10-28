import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';

// Haptic feedback functions
export const haptics = {
  light: async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },

  medium: async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  },

  heavy: async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  },

  success: async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },

  warning: async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  },

  error: async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  },

  selection: async () => {
    await Haptics.selectionAsync();
  },
};

// Sound manager
class SoundManager {
  private sounds: { [key: string]: Audio.Sound } = {};

  async playButtonPress() {
    try {
      await haptics.light();
    } catch (error) {
      console.log('Haptics not available:', error);
    }
  }

  async playTimerComplete() {
    try {
      await haptics.success();
    } catch (error) {
      console.log('Haptics not available:', error);
    }
  }

  async playSessionStart() {
    try {
      await haptics.medium();
    } catch (error) {
      console.log('Haptics not available:', error);
    }
  }

  async playTick() {
    // Light haptic for last 5 seconds
    try {
      await haptics.light();
    } catch (error) {
      console.log('Haptics not available:', error);
    }
  }

  // Cleanup
  async unloadAll() {
    for (const key in this.sounds) {
      await this.sounds[key].unloadAsync();
    }
    this.sounds = {};
  }
}

export const soundManager = new SoundManager();
