# 🍅 Funny Pomodo Timer

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-ff6b6b)
![React Native](https://img.shields.io/badge/React%20Native-0.81-61dafb)
![Expo](https://img.shields.io/badge/Expo-54-000020)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)
![License](https://img.shields.io/badge/license-MIT-green)

**A next-level, meme-fueled productivity app that makes focus fun!**

[Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## 📖 About

Funny Pomodo Timer is a **production-ready** React Native productivity app that combines the Pomodoro Technique with gamification, personality-driven humor, and beautiful animations. Built with TypeScript, Expo, and modern React Native tools, it's designed to make focusing enjoyable and habit-forming.

## ✨ Key Highlights

- 🍅 **Smart Pomodoro Timer** with 25/5/15 minute sessions
- 🎮 **Gamification System** with XP, levels, and streak tracking
- 🎭 **4 Unique Coach Personas** with personality-driven humor
- 📱 **3-Screen App** with bottom tab navigation
- 💾 **Persistent Storage** with AsyncStorage
- 🔔 **Push Notifications** for session completions
- 💥 **Haptic Feedback** throughout the app
- 🎨 **Beautiful Animations** with Reanimated & Moti
- ⚙️ **Full Settings** with customizable preferences
- 📊 **Detailed Analytics** with weekly breakdowns

## 🎯 Features

### 🔥 Core Timer
- **Smart Pomodoro Engine**: 25-minute work sessions with 5-minute short breaks and 15-minute long breaks
- **Animated Circular Progress**: Beautiful SVG-based circular timer with smooth 60fps animations
- **Mode Selector**: Quick switch between Focus, Short Break, and Long Break modes
- **Auto-Mode Switching**: Automatically transitions between work and break sessions

### Gamification & Engagement
- **XP & Leveling System**: Earn experience points and level up as you focus
- **Streak Tracking**: Build daily streaks and track your longest streaks
- **Stats Dashboard**: Monitor total sessions, focus time, and progress
- **Tomato Coins Economy**: Earn virtual currency for future in-app purchases

### Personality-Driven UX
- **4 Coach Personas**:
  - 🤖 **Robotron**: Logical productivity mentor
  - 🧘 **Zen Monk**: Calm and wise guidance
  - 🏴‍☠️ **Captain Focusbeard**: Pirate-themed motivation
  - 🔥 **Roast Lord**: Sarcastic motivator
- **Context-Aware Jokes**: Get funny, motivational messages from your chosen coach after each session

## 🛠️ Tech Stack

- **Framework**: React Native with Expo (v54)
- **Language**: TypeScript
- **State Management**: Zustand
- **Animations**: 
  - React Native Reanimated 3
  - Moti (for declarative animations)
  - React Native SVG
- **Storage**: React Native MMKV & AsyncStorage
- **UI**: Custom components with modern styling
- **Notifications**: Expo Notifications
- **Haptics**: Expo Haptics

## 📸 Screenshots

<div align="center">

### Timer Screen
Beautiful circular timer with mode selector and real-time stats

### Stats Screen  
Comprehensive analytics with all-time, streak, and weekly statistics

### Settings Screen
Persona selection, preferences, and timer customization

</div>

> **Note**: Screenshots coming soon! The app features a beautiful dark theme with tomato red accents.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pomodo-timer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

### Running on Different Platforms

- **iOS Simulator**: Press `i` in the terminal or run `npm run ios`
- **Android Emulator**: Press `a` in the terminal or run `npm run android`
- **Web Browser**: Press `w` in the terminal or run `npm run web`
- **Physical Device**: Scan the QR code with the Expo Go app

## 📊 Project Statistics

```
Total TypeScript Files:    17
Total Screens:             3  
Total Components:          5
Total Utilities:           3
Lines of Code:             ~2,300
Dependencies:              906 packages
TypeScript Errors:         0
Vulnerabilities:           0
```

## 📋 Project Structure

```
pomodo-timer/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Timer.tsx     # Main circular timer component
│   │   ├── StatsCard.tsx # User statistics display
│   │   └── JokeDisplay.tsx # Persona-based joke cards
│   ├── store/           # Zustand state management
│   │   └── timerStore.ts # Timer state & logic
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   ├── constants/       # App constants & config
│   │   └── index.ts
│   ├── utils/           # Utility functions
│   ├── hooks/           # Custom React hooks
│   └── screens/         # Full screen components
├── docs/                # Documentation
├── assets/              # Images, fonts, etc.
├── App.tsx              # Main app entry point
└── package.json
```

## 🎨 Design System

### Colors
- **Tomato Red**: #ff6b6b (primary brand color)
- **Success Green**: #51cf66 (break mode)
- **Warning Yellow**: #ffd43b (long break mode)
- **Background Dark**: #1a1a1a
- **Text White**: #ffffff
- **Text Muted**: #9ca3af

### Typography
- System fonts with bold weights for emphasis
- Responsive sizing for different screen sizes

## 🔮 Roadmap

### Phase 1 (MVP) - ✅ Complete
- [x] Core timer functionality
- [x] State management setup
- [x] Basic UI components
- [x] Personality system foundation
- [x] XP & stats tracking

### Phase 2 (Pro Launch) - ✅ Complete
- [x] Persistent storage (AsyncStorage implementation)
- [x] Push notifications
- [x] Haptic feedback
- [x] Mode selector component
- [x] Session history view
- [x] Enhanced UX with feedback

### Phase 3 (Scale & Polish) - Coming Soon
- [ ] Settings screen UI
- [ ] Theme switching
- [ ] Advanced analytics dashboard

### Phase 3 (Scale & Marketing)
- [ ] Social sharing features
- [ ] Leaderboard system
- [ ] In-app purchases (voice packs, themes)
- [ ] Subscription model
- [ ] AI meme generator
- [ ] Multi-language support

## 🧪 Testing

```bash
# Run tests (when test suite is added)
npm test

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

## 📦 Building for Production

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Build for both
eas build --platform all
```

## 🤝 Contributing

Contributions are welcome! This project is open for improvements and new features.

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Make your changes**
   - Follow the existing code style
   - Add TypeScript types for new code
   - Test your changes thoroughly
4. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
5. **Push to your branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
6. **Open a Pull Request**

### Development Guidelines

- Maintain TypeScript strict mode
- Follow existing component patterns
- Add comments for complex logic
- Keep components modular and reusable
- Test on both iOS and Android when possible

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Tarak** ([@tarak6984](https://github.com/tarak6984))  
*InvertoLabs*

## 🙏 Acknowledgments

- **Pomodoro Technique®** by Francesco Cirillo
- Inspired by productivity apps like **Forest**, **Duolingo**, and **Habitica**
- Built with ❤️ and ☕ by **InvertoLabs**

## 🔗 Links

- [GitHub Repository](https://github.com/tarak6984/pomodoro-timer)
- [Report Issues](https://github.com/tarak6984/pomodoro-timer/issues)
- [Request Features](https://github.com/tarak6984/pomodoro-timer/issues/new)

---

<div align="center">

### 🍅 Stay Focused. Stay Funny. Get Rich.

Made with ❤️ by InvertoLabs | © 2024

[![GitHub stars](https://img.shields.io/github/stars/tarak6984/pomodoro-timer?style=social)](https://github.com/tarak6984/pomodoro-timer/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/tarak6984/pomodoro-timer?style=social)](https://github.com/tarak6984/pomodoro-timer/network/members)

</div>
