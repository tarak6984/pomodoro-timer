export const TIMER_DURATIONS = {
  WORK: 25 * 60, // 25 minutes in seconds
  SHORT_BREAK: 5 * 60, // 5 minutes
  LONG_BREAK: 15 * 60, // 15 minutes
};

export const XP_REWARDS = {
  WORK_SESSION: 10,
  BREAK_TAKEN: 5,
  STREAK_BONUS: 2,
};

export const COLORS = {
  TOMATO: '#ff6b6b',
  TOMATO_DARK: '#fa5252',
  BACKGROUND: '#1a1a1a',
  TEXT: '#ffffff',
  TEXT_MUTED: '#9ca3af',
  SUCCESS: '#51cf66',
  WARNING: '#ffd43b',
};

export const COACH_PERSONAS: Record<string, { emoji: string; name: string }> = {
  robotron: { emoji: '🤖', name: 'Robotron' },
  zen: { emoji: '🧘', name: 'Zen Monk' },
  pirate: { emoji: '🏴‍☠️', name: 'Captain Focusbeard' },
  roastlord: { emoji: '🔥', name: 'Roast Lord' },
};

export const JOKES = {
  robotron: [
    'Productivity protocol initiated. Humans are 73.4% more effective with intervals.',
    'Break time computed. Rest cycles optimize neural efficiency by 42%.',
    'Focus achieved. You are now operating at maximum capacity.',
  ],
  zen: [
    'The focused mind is like still water. Beautiful work.',
    'In the space between effort and rest, wisdom grows.',
    'You have cultivated presence. The tomato smiles upon you.',
  ],
  pirate: [
    'Arrr! Ye plundered another session of focus treasure!',
    'Shiver me timbers! That be some fine concentratin\' matey!',
    'Time fer a break, ye scallywag! Even pirates rest!',
  ],
  roastlord: [
    'Oh wow, you actually finished a session. Shocked.',
    'Congrats on doing the bare minimum. Want a medal?',
    'Finally focused for once. Miracles do happen.',
  ],
};
