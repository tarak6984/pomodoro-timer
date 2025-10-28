import React from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { Timer } from '../components/Timer';
import { StatsCard } from '../components/StatsCard';
import { JokeDisplay } from '../components/JokeDisplay';
import { ModeSelector } from '../components/ModeSelector';
import { COLORS } from '../constants';

export const HomeScreen: React.FC = () => {
  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>🍅 Funny Pomodo Timer</Text>
        <Text style={styles.subtitle}>Stay Focused. Stay Funny.</Text>
      </View>

      <ModeSelector />
      <Timer />
      <StatsCard />
      <JokeDisplay />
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
    marginBottom: 40,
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
});
