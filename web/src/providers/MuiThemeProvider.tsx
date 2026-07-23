import { useMemo, type ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import { useThemeStore } from '@/store/themeStore';
import { lightTheme, darkTheme } from '@/lib/muiTheme';

export function MuiThemeWrapper({ children }: { children: ReactNode }) {
  const { theme } = useThemeStore();

  const muiTheme = useMemo(() => {
    const mode = theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : theme;
    return mode === 'dark' ? darkTheme : lightTheme;
  }, [theme]);

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
