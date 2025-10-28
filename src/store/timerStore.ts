import { create } from 'zustand';
import { TimerMode, TimerSettings, UserStats, TimerSession } from '../types';
import { TIMER_DURATIONS, XP_REWARDS } from '../constants';
import { notificationService } from '../utils/notifications';
import { soundManager } from '../utils/feedback';

interface TimerState {
  // Timer state
  isRunning: boolean;
  mode: TimerMode;
  timeRemaining: number;
  sessionsCompleted: number;
  
  // Settings
  settings: TimerSettings;
  
  // User stats
  stats: UserStats;
  
  // Sessions history
  sessions: TimerSession[];
  
  // Actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
  switchMode: (mode: TimerMode) => void;
  completeSession: () => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
  addXP: (amount: number) => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  // Initial state
  isRunning: false,
  mode: 'work',
  timeRemaining: TIMER_DURATIONS.WORK,
  sessionsCompleted: 0,
  
  settings: {
    workDuration: TIMER_DURATIONS.WORK,
    shortBreakDuration: TIMER_DURATIONS.SHORT_BREAK,
    longBreakDuration: TIMER_DURATIONS.LONG_BREAK,
    autoStartBreaks: false,
    autoStartWork: false,
    soundEnabled: true,
    hapticsEnabled: true,
    selectedPersona: 'robotron',
  },
  
  stats: {
    totalSessions: 0,
    totalFocusTime: 0,
    currentStreak: 0,
    longestStreak: 0,
    xp: 0,
    coins: 0,
    level: 1,
  },
  
  sessions: [],
  
  // Actions
  startTimer: () => set({ isRunning: true }),
  
  pauseTimer: () => set({ isRunning: false }),
  
  resetTimer: () => {
    const { mode, settings } = get();
    const duration = mode === 'work' 
      ? settings.workDuration 
      : mode === 'shortBreak' 
        ? settings.shortBreakDuration 
        : settings.longBreakDuration;
    
    set({ timeRemaining: duration, isRunning: false });
  },
  
  tick: () => {
    const { timeRemaining, isRunning } = get();
    
    if (!isRunning || timeRemaining <= 0) return;
    
    const newTime = timeRemaining - 1;
    
    if (newTime <= 0) {
      get().completeSession();
    } else {
      set({ timeRemaining: newTime });
    }
  },
  
  switchMode: (mode: TimerMode) => {
    const { settings } = get();
    const duration = mode === 'work' 
      ? settings.workDuration 
      : mode === 'shortBreak' 
        ? settings.shortBreakDuration 
        : settings.longBreakDuration;
    
    set({ mode, timeRemaining: duration, isRunning: false });
  },
  
  completeSession: () => {
    const { mode, sessionsCompleted, stats, settings } = get();
    
    const newSession: TimerSession = {
      id: Date.now().toString(),
      startTime: Date.now(),
      endTime: Date.now(),
      mode,
      completed: true,
      duration: mode === 'work' ? TIMER_DURATIONS.WORK : TIMER_DURATIONS.SHORT_BREAK,
    };
    
    const xpGain = mode === 'work' ? XP_REWARDS.WORK_SESSION : XP_REWARDS.BREAK_TAKEN;
    const newStreak = stats.currentStreak + 1;
    
    set({
      isRunning: false,
      timeRemaining: 0,
      sessionsCompleted: sessionsCompleted + 1,
      sessions: [newSession, ...get().sessions],
      stats: {
        ...stats,
        totalSessions: stats.totalSessions + 1,
        totalFocusTime: mode === 'work' ? stats.totalFocusTime + TIMER_DURATIONS.WORK : stats.totalFocusTime,
        currentStreak: newStreak,
        longestStreak: Math.max(stats.longestStreak, newStreak),
        xp: stats.xp + xpGain,
        level: Math.floor((stats.xp + xpGain) / 100) + 1,
      },
    });
    
    // Trigger haptic and notification
    if (settings.hapticsEnabled) {
      soundManager.playTimerComplete();
    }
    notificationService.scheduleSessionComplete(mode === 'work' ? 'work' : 'break');
    
    // Auto-switch to next mode
    const nextMode = mode === 'work' 
      ? (sessionsCompleted + 1) % 4 === 0 ? 'longBreak' : 'shortBreak'
      : 'work';
    
    setTimeout(() => get().switchMode(nextMode), 1000);
  },
  
  updateSettings: (newSettings: Partial<TimerSettings>) => {
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    }));
  },
  
  addXP: (amount: number) => {
    set((state) => ({
      stats: {
        ...state.stats,
        xp: state.stats.xp + amount,
        level: Math.floor((state.stats.xp + amount) / 100) + 1,
      },
    }));
  },
}));
