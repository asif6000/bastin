import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode, AppSettings } from '../types';

interface ThemeState {
  themeMode: ThemeMode;
  settings: AppSettings;
  setThemeMode: (mode: ThemeMode) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: AppSettings = {
  darkMode: 'system',
  language: 'en',
  notificationsEnabled: true,
  promotionalNotifications: true,
  serviceReminders: true,
  locationEnabled: true,
  hapticEnabled: true,
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      settings: defaultSettings,
      setThemeMode: (mode: ThemeMode) =>
        set({ themeMode: mode, settings: { ...defaultSettings, darkMode: mode } }),
      updateSettings: (newSettings: Partial<AppSettings>) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
          themeMode: newSettings.darkMode || state.themeMode,
        })),
      resetSettings: () =>
        set({ themeMode: 'system', settings: defaultSettings }),
    }),
    {
      name: 'theme-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);