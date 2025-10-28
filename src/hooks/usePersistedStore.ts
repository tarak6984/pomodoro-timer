import { useEffect } from 'react';
import { useTimerStore } from '../store/timerStore';
import { storageHelpers, STORAGE_KEYS } from '../utils/storage';
import { UserStats, TimerSettings, TimerSession } from '../types';

export const usePersistedStore = () => {
  const { stats, settings, sessions, updateSettings } = useTimerStore();

  // Load persisted data on mount
  useEffect(() => {
    const loadPersistedData = async () => {
      // Load stats
      const savedStats = await storageHelpers.getItem<UserStats>(STORAGE_KEYS.STATS);
      if (savedStats) {
        useTimerStore.setState({ stats: savedStats });
      }

      // Load settings
      const savedSettings = await storageHelpers.getItem<TimerSettings>(STORAGE_KEYS.SETTINGS);
      if (savedSettings) {
        useTimerStore.setState({ settings: savedSettings });
      }

      // Load sessions
      const savedSessions = await storageHelpers.getItem<TimerSession[]>(STORAGE_KEYS.SESSIONS);
      if (savedSessions) {
        useTimerStore.setState({ sessions: savedSessions });
      }
    };

    loadPersistedData();
  }, []);

  // Persist stats whenever they change
  useEffect(() => {
    storageHelpers.setItem(STORAGE_KEYS.STATS, stats);
  }, [stats]);

  // Persist settings whenever they change
  useEffect(() => {
    storageHelpers.setItem(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  // Persist sessions whenever they change (limit to last 100)
  useEffect(() => {
    const sessionsToSave = sessions.slice(0, 100);
    storageHelpers.setItem(STORAGE_KEYS.SESSIONS, sessionsToSave);
  }, [sessions]);
};
