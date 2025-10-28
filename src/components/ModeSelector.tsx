import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { useTimerStore } from '../store/timerStore';
import { COLORS } from '../constants';
import { TimerMode } from '../types';
import { soundManager } from '../utils/feedback';

export const ModeSelector: React.FC = () => {
  const { mode, switchMode, isRunning, settings } = useTimerStore();

  const modes: { mode: TimerMode; label: string; icon: string }[] = [
    { mode: 'work', label: 'Focus', icon: '🍅' },
    { mode: 'shortBreak', label: 'Short Break', icon: '☕' },
    { mode: 'longBreak', label: 'Long Break', icon: '🌴' },
  ];

  const handleModeSelect = (selectedMode: TimerMode) => {
    if (isRunning) return; // Don't allow mode change during active session
    
    if (settings.hapticsEnabled) {
      soundManager.playButtonPress();
    }
    
    switchMode(selectedMode);
  };

  const getModeColor = (modeType: TimerMode) => {
    switch (modeType) {
      case 'work':
        return COLORS.TOMATO;
      case 'shortBreak':
        return COLORS.SUCCESS;
      case 'longBreak':
        return COLORS.WARNING;
      default:
        return COLORS.TOMATO;
    }
  };

  return (
    <View style={styles.container}>
      {modes.map((item) => {
        const isActive = mode === item.mode;
        const modeColor = getModeColor(item.mode);

        return (
          <TouchableOpacity
            key={item.mode}
            onPress={() => handleModeSelect(item.mode)}
            disabled={isRunning}
            style={styles.modeButton}
          >
            <MotiView
              animate={{
                backgroundColor: isActive ? modeColor : 'rgba(255, 255, 255, 0.05)',
                scale: isActive ? 1.05 : 1,
              }}
              transition={{
                type: 'timing',
                duration: 200,
              }}
              style={[styles.modeCard, isRunning && styles.disabled]}
            >
              <Text style={styles.modeIcon}>{item.icon}</Text>
              <Text
                style={[
                  styles.modeLabel,
                  { color: isActive ? COLORS.TEXT : COLORS.TEXT_MUTED },
                ]}
              >
                {item.label}
              </Text>
            </MotiView>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  modeButton: {
    flex: 1,
  },
  modeCard: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  modeIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  modeLabel: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
