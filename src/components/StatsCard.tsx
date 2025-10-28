import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { COLORS } from '../constants';

export const StatsCard: React.FC = () => {
  const { stats } = useTimerStore();

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{stats.level}</Text>
        <Text style={styles.statLabel}>Level</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{stats.xp}</Text>
        <Text style={styles.statLabel}>XP</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{stats.currentStreak}</Text>
        <Text style={styles.statLabel}>Streak</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statValue}>{formatTime(stats.totalFocusTime)}</Text>
        <Text style={styles.statLabel}>Focus Time</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.TOMATO,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
    textTransform: 'uppercase',
  },
});
