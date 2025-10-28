import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useTimerStore } from '../store/timerStore';
import { COLORS } from '../constants';
import { soundManager } from '../utils/feedback';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const Timer: React.FC = () => {
  const {
    isRunning,
    timeRemaining,
    mode,
    startTimer,
    pauseTimer,
    resetTimer,
    tick,
    settings,
  } = useTimerStore();

  const progress = useSharedValue(1);
  const size = 280;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  useEffect(() => {
    const interval = setInterval(() => {
      if (isRunning) {
        tick();
        // Haptic feedback for last 5 seconds
        if (timeRemaining <= 5 && timeRemaining > 0 && settings.hapticsEnabled) {
          soundManager.playTick();
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, tick, timeRemaining, settings.hapticsEnabled]);

  useEffect(() => {
    const totalDuration =
      mode === 'work'
        ? settings.workDuration
        : mode === 'shortBreak'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;

    progress.value = withTiming(timeRemaining / totalDuration, { duration: 300 });
  }, [timeRemaining, mode, settings]);

  const animatedProps = useAnimatedProps(() => {
    const strokeDashoffset = circumference * (1 - progress.value);
    return {
      strokeDashoffset,
    };
  });

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeColor = () => {
    switch (mode) {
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
      <View style={styles.timerContainer}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getModeColor()}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            animatedProps={animatedProps}
            strokeLinecap="round"
            rotation="-90"
            origin={`${size / 2}, ${size / 2}`}
          />
        </Svg>
        <View style={styles.timeDisplay}>
          <Text style={styles.timeText}>{formatTime(timeRemaining)}</Text>
          <Text style={styles.modeText}>
            {mode === 'work' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
          </Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => {
            if (settings.hapticsEnabled) {
              soundManager.playButtonPress();
            }
            if (isRunning) {
              pauseTimer();
            } else {
              soundManager.playSessionStart();
              startTimer();
            }
          }}
        >
          <Text style={styles.buttonText}>{isRunning ? 'Pause' : 'Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => {
            if (settings.hapticsEnabled) {
              soundManager.playButtonPress();
            }
            resetTimer();
          }}
        >
          <Text style={styles.buttonTextSecondary}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  timerContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  timeDisplay: {
    position: 'absolute',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: COLORS.TEXT,
  },
  modeText: {
    fontSize: 18,
    color: COLORS.TEXT_MUTED,
    marginTop: 8,
  },
  controls: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.TOMATO,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.TEXT_MUTED,
  },
  buttonText: {
    color: COLORS.TEXT,
    fontSize: 18,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: COLORS.TEXT_MUTED,
    fontSize: 18,
    fontWeight: '600',
  },
});
