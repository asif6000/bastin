import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useThemeStore, type ThemeState } from '@/store/themeStore';

const ThemeContext = createContext<ThemeState | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const store = useThemeStore();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (store.theme === 'system') {
        document.documentElement.classList.toggle('dark', mediaQuery.matches);
      }
    };
    mediaQuery.addEventListener('change', handleChange);

    if (store.theme === 'system') {
      document.documentElement.classList.toggle('dark', mediaQuery.matches);
    } else {
      document.documentElement.classList.toggle('dark', store.theme === 'dark');
    }

    document.documentElement.dir = store.direction;

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [store.theme, store.direction]);

  return (
    <ThemeContext.Provider value={store}>{children}</ThemeContext.Provider>
  );
}