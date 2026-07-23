import { createTheme, type ThemeOptions } from '@mui/material/styles';

type DeepPartial<T> = T extends object ? { [P in keyof T]?: DeepPartial<T[P]> } : T;
type MuiPaletteColor = { main: string; light: string; dark: string; contrastText: string };

declare module '@mui/material/styles' {
  interface Palette {
    accent: MuiPaletteColor;
    glass: { light: string; dark: string; border: string };
  }
  interface PaletteOptions {
    accent?: DeepPartial<MuiPaletteColor>;
    glass?: { light: string; dark: string; border: string };
  }
}

const premiumComponents: ThemeOptions['components'] = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        scrollBehavior: 'smooth',
      },
      '*::-webkit-scrollbar': {
        width: 6,
        height: 6,
      },
      '*::-webkit-scrollbar-track': {
        background: 'transparent',
      },
      '*::-webkit-scrollbar-thumb': {
        background: 'rgb(203 213 225)',
        borderRadius: 8,
      },
      '*::-webkit-scrollbar-thumb:hover': {
        background: 'rgb(148 163 184)',
      },
    },
  },
  MuiButton: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        borderRadius: 12,
        fontWeight: 600,
        padding: '8px 16px',
        fontSize: '0.875rem',
        transition: 'all 0.2s ease-in-out',
        '@media (min-width: 600px)': {
          padding: '10px 24px',
          fontSize: '0.9375rem',
        },
        '&:hover': {
          transform: 'translateY(-1px)',
          boxShadow: '0 8px 25px rgba(37,99,235,0.3)',
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      },
      contained: {
        boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
        '&:hover': {
          boxShadow: '0 8px 25px rgba(37,99,235,0.35)',
        },
      },
      outlined: {
        borderWidth: 2,
        '&:hover': {
          borderWidth: 2,
        },
      },
      sizeLarge: {
        padding: '12px 24px',
        fontSize: '0.9375rem',
        borderRadius: 14,
        '@media (min-width: 600px)': {
          padding: '14px 32px',
          fontSize: '1rem',
        },
      },
      sizeSmall: {
        padding: '6px 12px',
        fontSize: '0.75rem',
        borderRadius: 10,
        '@media (min-width: 600px)': {
          padding: '6px 16px',
          fontSize: '0.8125rem',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 20,
        boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 10px 40px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)',
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: 16,
      },
      elevation1: {
        boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)',
      },
      elevation2: {
        boxShadow: '0 4px 6px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.06)',
      },
      elevation8: {
        boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 12,
          transition: 'all 0.2s ease',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#2563EB',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: 2,
          },
        },
        '& .MuiInputLabel-root': {
          fontWeight: 500,
        },
      },
    },
  },
  MuiSelect: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        fontWeight: 500,
      },
    },
  },
  MuiTab: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '0.9375rem',
        borderRadius: '8px 8px 0 0',
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: 20,
        boxShadow: '0 25px 50px rgba(0,0,0,0.15)',
      },
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        border: 'none',
      },
    },
  },
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: '0.8125rem',
      },
    },
  },
  MuiAvatar: {
    styleOverrides: {
      root: {
        fontWeight: 600,
      },
    },
  },
  MuiBadge: {
    styleOverrides: {
      badge: {
        fontWeight: 600,
      },
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: {
        '& .MuiTableCell-head': {
          fontWeight: 600,
          fontSize: '0.8125rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        },
      },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        padding: '14px 16px',
      },
    },
  },
  MuiLinearProgress: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        height: 8,
      },
      bar: {
        borderRadius: 8,
      },
    },
  },
  MuiSpeedDial: {
    styleOverrides: {
      fab: {
        borderRadius: 16,
      },
    },
  },
  MuiAccordion: {
    styleOverrides: {
      root: {
        borderRadius: '12px !important',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        '&:before': { display: 'none' },
        '&.Mui-expanded': {
          margin: '8px 0',
        },
      },
    },
  },
  MuiAccordionSummary: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
};

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2563EB', light: '#3B82F6', dark: '#1D4ED8', contrastText: '#FFFFFF' },
    secondary: { main: '#0F172A', light: '#1E293B', dark: '#020617', contrastText: '#FFFFFF' },
    accent: { main: '#10B981' },
    error: { main: '#EF4444', light: '#F87171', dark: '#DC2626' },
    warning: { main: '#F59E0B', light: '#FBBF24', dark: '#D97706' },
    success: { main: '#22C55E', light: '#4ADE80', dark: '#16A34A' },
    info: { main: '#06B6D4', light: '#22D3EE', dark: '#0891B2' },
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: '#0F172A', secondary: '#475569', disabled: '#94A3B8' },
    divider: '#E2E8F0',
    glass: { light: 'rgba(255,255,255,0.7)', dark: 'rgba(15,23,42,0.7)', border: 'rgba(255,255,255,0.2)' },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 800, fontSize: '3.5rem', lineHeight: 1.2, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, fontSize: '2.5rem', lineHeight: 1.25, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, fontSize: '2rem', lineHeight: 1.3, letterSpacing: '-0.01em' },
    h4: { fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.35 },
    h5: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
    h6: { fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.4 },
    subtitle1: { fontWeight: 500, fontSize: '1rem', lineHeight: 1.5 },
    subtitle2: { fontWeight: 500, fontSize: '0.875rem', lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.7 },
    body2: { fontSize: '0.875rem', lineHeight: 1.7 },
    button: { fontWeight: 600, fontSize: '0.9375rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5, fontWeight: 500 },
    overline: { fontSize: '0.75rem', lineHeight: 1.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' },
  },
  shape: { borderRadius: 16 },
  spacing: 8,
  components: premiumComponents,
});

const darkTheme = createTheme({
  ...lightTheme,
  palette: {
    mode: 'dark',
    primary: { main: '#3B82F6', light: '#60A5FA', dark: '#2563EB', contrastText: '#FFFFFF' },
    secondary: { main: '#1E293B', light: '#334155', dark: '#0F172A', contrastText: '#FFFFFF' },
    accent: { main: '#34D399' },
    error: { main: '#F87171', light: '#FCA5A5', dark: '#EF4444' },
    warning: { main: '#FBBF24', light: '#FDE68A', dark: '#F59E0B' },
    success: { main: '#4ADE80', light: '#86EFAC', dark: '#22C55E' },
    info: { main: '#22D3EE', light: '#67E8F9', dark: '#06B6D4' },
    background: { default: '#020617', paper: '#0F172A' },
    text: { primary: '#F8FAFC', secondary: '#94A3B8', disabled: '#475569' },
    divider: '#1E293B',
    glass: { light: 'rgba(255,255,255,0.05)', dark: 'rgba(15,23,42,0.8)', border: 'rgba(255,255,255,0.08)' },
  },
  components: premiumComponents,
});

export { lightTheme, darkTheme };
