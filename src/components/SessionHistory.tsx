import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { COLORS } from '../constants';

export const SessionHistory: React.FC = () => {
  const { sessions } = useTimerStore();

  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const today = new Date();
    
    const isToday = date.toDateString() === today.toDateString();
    
    if (isToday) {
      return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
    
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    return `${mins}m`;
  };

  const getModeIcon = (mode: string): string => {
    switch (mode) {
      case 'work':
        return '🍅';
      case 'shortBreak':
        return '☕';
      case 'longBreak':
        return '🌴';
      default:
        return '⏱️';
    }
  };

  const getModeLabel = (mode: string): string => {
    switch (mode) {
      case 'work':
        return 'Focus';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Session';
    }
  };

  if (sessions.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>📊 Session History</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🍅</Text>
          <Text style={styles.emptyText}>No sessions yet</Text>
          <Text style={styles.emptySubtext}>Complete your first Pomodoro to see it here!</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Session History</Text>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {sessions.slice(0, 10).map((session, index) => (
          <View key={session.id} style={styles.sessionCard}>
            <View style={styles.sessionLeft}>
              <Text style={styles.sessionIcon}>{getModeIcon(session.mode)}</Text>
              <View style={styles.sessionInfo}>
                <Text style={styles.sessionMode}>{getModeLabel(session.mode)}</Text>
                <Text style={styles.sessionTime}>{formatTime(session.startTime)}</Text>
              </View>
            </View>
            <View style={styles.sessionRight}>
              <Text style={styles.sessionDuration}>{formatDuration(session.duration)}</Text>
              {session.completed && <Text style={styles.completedBadge}>✓</Text>}
            </View>
          </View>
        ))}
        {sessions.length > 10 && (
          <Text style={styles.moreText}>
            + {sessions.length - 10} more sessions
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.TEXT,
    marginBottom: 16,
  },
  scrollView: {
    maxHeight: 300,
  },
  scrollContent: {
    gap: 8,
  },
  sessionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
  },
  sessionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sessionIcon: {
    fontSize: 24,
  },
  sessionInfo: {
    gap: 2,
  },
  sessionMode: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT,
  },
  sessionTime: {
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
  },
  sessionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sessionDuration: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.TEXT_MUTED,
  },
  completedBadge: {
    fontSize: 16,
    color: COLORS.SUCCESS,
  },
  moreText: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
    marginTop: 12,
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    textAlign: 'center',
  },
});
