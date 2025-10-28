import React from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { SessionHistory } from '../components/SessionHistory';
import { COLORS } from '../constants';

export const StatsScreen: React.FC = () => {
  const { stats, sessions } = useTimerStore();

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  };

  const getWeeklyStats = () => {
    const now = Date.now();
    const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
    const weekSessions = sessions.filter(s => s.startTime > weekAgo);
    const weekFocusTime = weekSessions
      .filter(s => s.mode === 'work')
      .reduce((acc, s) => acc + s.duration, 0);
    
    return {
      sessions: weekSessions.length,
      focusTime: weekFocusTime,
    };
  };

  const weeklyStats = getWeeklyStats();

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>📊 Your Stats</Text>
        <Text style={styles.subtitle}>Track your productivity journey</Text>
      </View>

      {/* Overall Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 All Time</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.level}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.xp}</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{stats.totalSessions}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{formatTime(stats.totalFocusTime)}</Text>
            <Text style={styles.statLabel}>Focus Time</Text>
          </View>
        </View>
      </View>

      {/* Streak Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔥 Streaks</Text>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, styles.flexStat]}>
            <Text style={styles.statValue}>{stats.currentStreak}</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
          </View>
          <View style={[styles.statBox, styles.flexStat]}>
            <Text style={styles.statValue}>{stats.longestStreak}</Text>
            <Text style={styles.statLabel}>Longest Streak</Text>
          </View>
        </View>
      </View>

      {/* Weekly Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📅 This Week</Text>
        <View style={styles.statsRow}>
          <View style={[styles.statBox, styles.flexStat]}>
            <Text style={styles.statValue}>{weeklyStats.sessions}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={[styles.statBox, styles.flexStat]}>
            <Text style={styles.statValue}>{formatTime(weeklyStats.focusTime)}</Text>
            <Text style={styles.statLabel}>Focus Time</Text>
          </View>
        </View>
      </View>

      {/* Session History */}
      <SessionHistory />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.TEXT_MUTED,
  },
  section: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.TEXT,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    minWidth: '47%',
  },
  flexStat: {
    flex: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.TOMATO,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    textAlign: 'center',
  },
});
