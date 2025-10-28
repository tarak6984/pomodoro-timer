import React, { useEffect } from 'react';
import { StatusBar, Text as RNText } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from './src/screens/HomeScreen';
import { StatsScreen } from './src/screens/StatsScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { usePersistedStore } from './src/hooks/usePersistedStore';
import { notificationService } from './src/utils/notifications';
import { COLORS } from './src/constants';

const Tab = createBottomTabNavigator();

export default function App() {
  // Initialize persistent storage
  usePersistedStore();

  // Request notification permissions on mount
  useEffect(() => {
    notificationService.requestPermissions();
  }, []);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.BACKGROUND} />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: COLORS.TOMATO,
            background: COLORS.BACKGROUND,
            card: COLORS.BACKGROUND,
            text: COLORS.TEXT,
            border: 'rgba(255, 255, 255, 0.1)',
            notification: COLORS.TOMATO,
          },
          fonts: {
            regular: {
              fontFamily: 'System',
              fontWeight: '400',
            },
            medium: {
              fontFamily: 'System',
              fontWeight: '500',
            },
            bold: {
              fontFamily: 'System',
              fontWeight: '700',
            },
            heavy: {
              fontFamily: 'System',
              fontWeight: '900',
            },
          },
        }}
      >
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: COLORS.BACKGROUND,
              borderTopWidth: 1,
              borderTopColor: 'rgba(255, 255, 255, 0.1)',
              paddingBottom: 8,
              paddingTop: 8,
              height: 60,
            },
            tabBarActiveTintColor: COLORS.TOMATO,
            tabBarInactiveTintColor: COLORS.TEXT_MUTED,
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
          }}
        >
          <Tab.Screen 
            name="Timer" 
            component={HomeScreen}
            options={{
              tabBarIcon: ({ color }) => <RNText style={{ fontSize: 24 }}>🍅</RNText>,
            }}
          />
          <Tab.Screen 
            name="Stats" 
            component={StatsScreen}
            options={{
              tabBarIcon: ({ color }) => <RNText style={{ fontSize: 24 }}>📊</RNText>,
            }}
          />
          <Tab.Screen 
            name="Settings" 
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ color }) => <RNText style={{ fontSize: 24 }}>⚙️</RNText>,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
