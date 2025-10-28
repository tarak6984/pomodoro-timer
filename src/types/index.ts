export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export type CoachPersona = 'robotron' | 'zen' | 'pirate' | 'roastlord';

export interface TimerSession {
  id: string;
  startTime: number;
  endTime: number;
  mode: TimerMode;
  completed: boolean;
  duration: number;
}

export interface UserStats {
  totalSessions: number;
  totalFocusTime: number;
  currentStreak: number;
  longestStreak: number;
  xp: number;
  coins: number;
  level: number;
}

export interface TimerSettings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  autoStartWork: boolean;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  selectedPersona: CoachPersona;
}

export interface Joke {
  id: string;
  text: string;
  persona: CoachPersona;
  type: 'motivational' | 'funny' | 'roast';
}
