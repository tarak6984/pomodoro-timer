# Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Start with specific platform
npm run android  # Android emulator
npm run ios      # iOS simulator (macOS only)
npm run web      # Web browser
```

## Development Workflow

### 1. Project Architecture

The project follows a feature-based architecture:

```
src/
├── components/      # Reusable UI components
├── store/          # Global state management (Zustand)
├── types/          # TypeScript interfaces and types
├── constants/      # App configuration and constants
├── hooks/          # Custom React hooks
├── utils/          # Helper functions
└── screens/        # Full-screen components
```

### 2. State Management

We use **Zustand** for state management. The main timer state is in `src/store/timerStore.ts`:

```typescript
// Access state in components
import { useTimerStore } from '../store/timerStore';

function MyComponent() {
  const { isRunning, startTimer } = useTimerStore();
  // ...
}
```

### 3. Adding New Features

#### Adding a New Component

1. Create file in `src/components/`
2. Export as named export
3. Import and use in App.tsx or other components

```typescript
// src/components/MyComponent.tsx
import React from 'react';
import { View, Text } from 'react-native';

export const MyComponent: React.FC = () => {
  return (
    <View>
      <Text>Hello</Text>
    </View>
  );
};
```

#### Adding New State

1. Update types in `src/types/index.ts`
2. Add to Zustand store in `src/store/timerStore.ts`
3. Add actions and selectors

```typescript
// In timerStore.ts
interface TimerState {
  // ... existing state
  newFeature: boolean;
  setNewFeature: (value: boolean) => void;
}

export const useTimerStore = create<TimerState>((set) => ({
  // ... existing state
  newFeature: false,
  setNewFeature: (value) => set({ newFeature: value }),
}));
```

### 4. Styling Guidelines

- Use inline StyleSheet.create() for component-specific styles
- Reference COLORS from `src/constants/index.ts`
- Use consistent spacing (multiples of 4 or 8)
- Leverage Reanimated for smooth animations

```typescript
import { COLORS } from '../constants';

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.BACKGROUND,
    padding: 20,
    borderRadius: 12,
  },
});
```

### 5. Animation Patterns

#### Using Reanimated

```typescript
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';

const opacity = useSharedValue(0);

// Animate
opacity.value = withTiming(1, { duration: 300 });
```

#### Using Moti

```typescript
import { MotiView } from 'moti';

<MotiView
  from={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ type: 'timing', duration: 500 }}
>
  {/* content */}
</MotiView>
```

### 6. Testing

```bash
# Type checking
npx tsc --noEmit

# Run tests (when added)
npm test

# Run linter (when configured)
npm run lint
```

### 7. Common Tasks

#### Changing Timer Durations

Edit `src/constants/index.ts`:

```typescript
export const TIMER_DURATIONS = {
  WORK: 25 * 60,        // 25 minutes
  SHORT_BREAK: 5 * 60,  // 5 minutes
  LONG_BREAK: 15 * 60,  // 15 minutes
};
```

#### Adding New Personas

1. Add to CoachPersona type in `src/types/index.ts`
2. Add to COACH_PERSONAS in `src/constants/index.ts`
3. Add jokes to JOKES object

```typescript
// constants/index.ts
export const COACH_PERSONAS = {
  // ... existing
  newpersona: { emoji: '🎭', name: 'New Persona' },
};

export const JOKES = {
  // ... existing
  newpersona: [
    'Joke 1',
    'Joke 2',
    'Joke 3',
  ],
};
```

#### Modifying XP Rewards

Edit `src/constants/index.ts`:

```typescript
export const XP_REWARDS = {
  WORK_SESSION: 10,
  BREAK_TAKEN: 5,
  STREAK_BONUS: 2,
};
```

### 8. Debugging

#### React Native Debugger

```bash
# Open debugger
npm start
# Press 'j' to open debugger
```

#### Console Logs

```typescript
console.log('Debug:', value);
console.warn('Warning:', value);
console.error('Error:', value);
```

#### Zustand DevTools

Add middleware for development:

```typescript
import { devtools } from 'zustand/middleware';

export const useTimerStore = create<TimerState>()(
  devtools(
    (set) => ({
      // ... state
    }),
    { name: 'TimerStore' }
  )
);
```

### 9. Performance Tips

- Use `React.memo()` for expensive components
- Avoid inline functions in render
- Use `useCallback()` and `useMemo()` when needed
- Keep Reanimated values on UI thread when possible

### 10. Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## Troubleshooting

### Metro bundler issues
```bash
# Clear cache
npx expo start -c
```

### TypeScript errors
```bash
# Rebuild TypeScript
npx tsc --noEmit
```

### Dependency issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Reanimated Documentation](https://docs.swmansion.com/react-native-reanimated/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Moti Documentation](https://moti.fyi/)

---

Happy coding! 🍅
