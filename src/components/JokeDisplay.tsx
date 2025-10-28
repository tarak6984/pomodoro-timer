import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { useTimerStore } from '../store/timerStore';
import { COLORS, JOKES, COACH_PERSONAS } from '../constants';

export const JokeDisplay: React.FC = () => {
  const { settings, timeRemaining } = useTimerStore();
  const [currentJoke, setCurrentJoke] = useState('');

  useEffect(() => {
    if (timeRemaining === 0) {
      const jokes = JOKES[settings.selectedPersona];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      setCurrentJoke(randomJoke);
    }
  }, [timeRemaining, settings.selectedPersona]);

  if (!currentJoke) return null;

  const persona = COACH_PERSONAS[settings.selectedPersona];

  return (
    <MotiView
      from={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'timing', duration: 500 }}
      style={styles.container}
    >
      <Text style={styles.emoji}>{persona.emoji}</Text>
      <Text style={styles.jokeText}>{currentJoke}</Text>
      <Text style={styles.personaName}>{persona.name}</Text>
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  jokeText: {
    fontSize: 16,
    color: COLORS.TEXT,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 12,
  },
  personaName: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    fontWeight: '600',
  },
});
