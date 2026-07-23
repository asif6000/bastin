import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';
type Direction = 'ltr' | 'rtl';

export interface ThemeState {
  theme: Theme;
  direction: Direction;
  setTheme: (theme: Theme) => void;
  setDirection: (dir: Direction) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      direction: 'ltr',
      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },
      setDirection: (direction) => {
        set({ direction });
        document.documentElement.dir = direction;
      },
      toggleTheme: () => {
        const current = get().theme;
        const next = current === 'dark' ? 'light' : 'dark';
        set({ theme: next });
        applyTheme(next);
      },
    }),
    { name: 'theme-storage' }
  )
);

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', prefersDark);
  } else {
    root.classList.toggle('dark', theme === 'dark');
  }
}

if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('theme-storage');
  if (stored) {
    try {
      const { state } = JSON.parse(stored);
      if (state?.theme) applyTheme(state.theme);
    } catch {}
  }
}