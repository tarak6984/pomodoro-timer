import React from 'react';
import { StyleSheet, View, ScrollView, Text, TouchableOpacity, Switch } from 'react-native';
import { useTimerStore } from '../store/timerStore';
import { COLORS, COACH_PERSONAS, JOKES } from '../constants';
import { CoachPersona } from '../types';
import { soundManager } from '../utils/feedback';
import { MotiView } from 'moti';

export const SettingsScreen: React.FC = () => {
  const { settings, updateSettings } = useTimerStore();

  const handlePersonaChange = (persona: CoachPersona) => {
    if (settings.hapticsEnabled) {
      soundManager.playButtonPress();
    }
    updateSettings({ selectedPersona: persona });
  };

  const handleToggle = (key: keyof typeof settings, value: boolean) => {
    if (settings.hapticsEnabled) {
      soundManager.playButtonPress();
    }
    updateSettings({ [key]: value });
  };

  const formatDuration = (seconds: number): string => {
    return `${Math.floor(seconds / 60)} min`;
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      {/* Persona Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎭 Choose Your Coach</Text>
        <Text style={styles.sectionDesc}>
          Select a persona to guide your focus journey
        </Text>
        <View style={styles.personaGrid}>
          {(Object.keys(COACH_PERSONAS) as CoachPersona[]).map((persona) => {
            const personaData = COACH_PERSONAS[persona];
            const isSelected = settings.selectedPersona === persona;
            const sampleJoke = JOKES[persona][0];

            return (
              <TouchableOpacity
                key={persona}
                onPress={() => handlePersonaChange(persona)}
                style={styles.personaButton}
              >
                <MotiView
                  animate={{
                    backgroundColor: isSelected 
                      ? 'rgba(255, 107, 107, 0.2)' 
                      : 'rgba(255, 255, 255, 0.05)',
                    borderColor: isSelected ? COLORS.TOMATO : 'transparent',
                    scale: isSelected ? 1.02 : 1,
                  }}
                  transition={{ type: 'timing', duration: 200 }}
                  style={[styles.personaCard, isSelected && styles.selectedPersona]}
                >
                  <Text style={styles.personaEmoji}>{personaData.emoji}</Text>
                  <Text style={styles.personaName}>{personaData.name}</Text>
                  <Text style={styles.personaJoke} numberOfLines={2}>
                    "{sampleJoke}"
                  </Text>
                </MotiView>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Timer Durations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⏱️ Timer Durations</Text>
        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingLabel}>Work Session</Text>
            <Text style={styles.settingValue}>{formatDuration(settings.workDuration)}</Text>
          </View>
          <Text style={styles.settingHint}>Default: 25 min</Text>
        </View>
        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingLabel}>Short Break</Text>
            <Text style={styles.settingValue}>{formatDuration(settings.shortBreakDuration)}</Text>
          </View>
          <Text style={styles.settingHint}>Default: 5 min</Text>
        </View>
        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingLabel}>Long Break</Text>
            <Text style={styles.settingValue}>{formatDuration(settings.longBreakDuration)}</Text>
          </View>
          <Text style={styles.settingHint}>Default: 15 min</Text>
        </View>
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Preferences</Text>
        
        <View style={styles.toggleItem}>
          <View style={styles.toggleLabel}>
            <Text style={styles.settingLabel}>Auto-start Breaks</Text>
            <Text style={styles.settingDesc}>Start break timer automatically</Text>
          </View>
          <Switch
            value={settings.autoStartBreaks}
            onValueChange={(v) => handleToggle('autoStartBreaks', v)}
            trackColor={{ false: '#3e3e3e', true: COLORS.TOMATO }}
            thumbColor={settings.autoStartBreaks ? COLORS.TEXT : '#f4f3f4'}
          />
        </View>

        <View style={styles.toggleItem}>
          <View style={styles.toggleLabel}>
            <Text style={styles.settingLabel}>Auto-start Work</Text>
            <Text style={styles.settingDesc}>Start work timer after breaks</Text>
          </View>
          <Switch
            value={settings.autoStartWork}
            onValueChange={(v) => handleToggle('autoStartWork', v)}
            trackColor={{ false: '#3e3e3e', true: COLORS.TOMATO }}
            thumbColor={settings.autoStartWork ? COLORS.TEXT : '#f4f3f4'}
          />
        </View>

        <View style={styles.toggleItem}>
          <View style={styles.toggleLabel}>
            <Text style={styles.settingLabel}>Sound Effects</Text>
            <Text style={styles.settingDesc}>Play sounds on completion</Text>
          </View>
          <Switch
            value={settings.soundEnabled}
            onValueChange={(v) => handleToggle('soundEnabled', v)}
            trackColor={{ false: '#3e3e3e', true: COLORS.TOMATO }}
            thumbColor={settings.soundEnabled ? COLORS.TEXT : '#f4f3f4'}
          />
        </View>

        <View style={styles.toggleItem}>
          <View style={styles.toggleLabel}>
            <Text style={styles.settingLabel}>Haptic Feedback</Text>
            <Text style={styles.settingDesc}>Vibrate on interactions</Text>
          </View>
          <Switch
            value={settings.hapticsEnabled}
            onValueChange={(v) => handleToggle('hapticsEnabled', v)}
            trackColor={{ false: '#3e3e3e', true: COLORS.TOMATO }}
            thumbColor={settings.hapticsEnabled ? COLORS.TEXT : '#f4f3f4'}
          />
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ℹ️ About</Text>
        <View style={styles.aboutCard}>
          <Text style={styles.aboutText}>Funny Pomodo Timer v1.0.0</Text>
          <Text style={styles.aboutSubtext}>Built with ❤️ by InvertoLabs</Text>
          <Text style={styles.aboutTagline}>
            "Stay Focused. Stay Funny. Get Rich."
          </Text>
        </View>
      </View>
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
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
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
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    marginBottom: 16,
  },
  personaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  personaButton: {
    width: '48%',
  },
  personaCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  selectedPersona: {
    borderColor: COLORS.TOMATO,
  },
  personaEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  personaName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  personaJoke: {
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT,
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 14,
    color: COLORS.TOMATO,
  },
  settingHint: {
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
  },
  settingDesc: {
    fontSize: 12,
    color: COLORS.TEXT_MUTED,
  },
  toggleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  toggleLabel: {
    flex: 1,
    marginRight: 16,
  },
  aboutCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  aboutText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.TEXT,
    marginBottom: 8,
  },
  aboutSubtext: {
    fontSize: 14,
    color: COLORS.TEXT_MUTED,
    marginBottom: 12,
  },
  aboutTagline: {
    fontSize: 12,
    color: COLORS.TOMATO,
    fontStyle: 'italic',
  },
});
