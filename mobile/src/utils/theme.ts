import { MD3DarkTheme, MD3LightTheme, adaptNavigationTheme } from 'react-native-paper';
import {
  DefaultTheme as NavigationLight,
  DarkTheme as NavigationDark,
} from '@react-navigation/native';
import { colors, ColorTokens } from './colors';
import { spacing, radius, iconSize } from './spacing';
import { typography, fontFamily, fontSize, fontWeight } from './typography';

const { LightTheme: AdaptedLight, DarkTheme: AdaptedDark } = adaptNavigationTheme({
  reactNavigationLight: NavigationLight,
  reactNavigationDark: NavigationDark,
});

export const lightTheme = {
  ...MD3LightTheme,
  ...AdaptedLight,
  colors: {
    ...MD3LightTheme.colors,
    ...AdaptedLight.colors,
    ...colors.light,
    primary: colors.light.primary,
    onPrimary: colors.light.white,
    primaryContainer: colors.light.primarySurface,
    onPrimaryContainer: colors.light.primaryDark,
    secondary: colors.light.secondary,
    onSecondary: colors.light.white,
    secondaryContainer: colors.light.secondarySurface,
    onSecondaryContainer: colors.light.secondaryDark,
    error: colors.light.error,
    onError: colors.light.white,
    errorContainer: colors.light.errorSurface,
    onErrorContainer: colors.light.errorDark,
    background: colors.light.background,
    onBackground: colors.light.textPrimary,
    surface: colors.light.surface,
    onSurface: colors.light.textPrimary,
    surfaceVariant: colors.light.surfaceVariant,
    onSurfaceVariant: colors.light.textSecondary,
    outline: colors.light.border,
    outlineVariant: colors.light.borderLight,
    elevation: {
      level0: 'transparent',
      level1: colors.light.surface,
      level2: colors.light.surfaceVariant,
      level3: colors.light.surface,
      level4: colors.light.surface,
      level5: colors.light.surface,
    },
    backdrop: colors.light.overlay,
    scrim: colors.light.overlay,
  },
  spacing,
  radius,
  iconSize,
  typography,
  fontFamily,
  fontSize,
  fontWeight,
  dark: false,
};

export const darkTheme = {
  ...MD3DarkTheme,
  ...AdaptedDark,
  colors: {
    ...MD3DarkTheme.colors,
    ...AdaptedDark.colors,
    ...colors.dark,
    primary: colors.dark.primary,
    onPrimary: colors.dark.textInverse,
    primaryContainer: colors.dark.primarySurface,
    onPrimaryContainer: colors.dark.primaryLight,
    secondary: colors.dark.secondary,
    onSecondary: colors.dark.textInverse,
    secondaryContainer: colors.dark.secondarySurface,
    onSecondaryContainer: colors.dark.secondaryLight,
    error: colors.dark.error,
    onError: colors.dark.textInverse,
    errorContainer: colors.dark.errorSurface,
    onErrorContainer: colors.dark.errorLight,
    background: colors.dark.background,
    onBackground: colors.dark.textPrimary,
    surface: colors.dark.surface,
    onSurface: colors.dark.textPrimary,
    surfaceVariant: colors.dark.surfaceVariant,
    onSurfaceVariant: colors.dark.textSecondary,
    outline: colors.dark.border,
    outlineVariant: colors.dark.borderLight,
    elevation: {
      level0: 'transparent',
      level1: colors.dark.surface,
      level2: colors.dark.surfaceVariant,
      level3: colors.dark.surface,
      level4: colors.dark.surface,
      level5: colors.dark.surface,
    },
    backdrop: colors.dark.overlay,
    scrim: colors.dark.overlay,
  },
  spacing,
  radius,
  iconSize,
  typography,
  fontFamily,
  fontSize,
  fontWeight,
  dark: true,
};

export type AppTheme = typeof lightTheme;
export { colors, spacing, radius, iconSize, typography, fontFamily, fontSize, fontWeight };