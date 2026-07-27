import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { useThemeStore } from '../src/store/themeStore';
import { useAuth } from '../src/hooks/useAuth';
import { APP_VERSION } from '../src/utils/constants';
import type { ThemeMode } from '../src/types';

export default function SettingsScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { logout } = useAuth();
  const { settings, updateSettings } = useThemeStore();
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const themeOptions: { label: string; value: ThemeMode }[] = [
    { label: 'System', value: 'system' },
    { label: 'Light', value: 'light' },
    { label: 'Dark', value: 'dark' },
  ];

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure? This action cannot be undone. All your data will be permanently removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            setSnackbar('Account deletion requested');
          },
        },
      ]
    );
  };

  const renderSection = (
    title: string,
    items: { icon: string; label: string; right?: React.ReactNode; onPress?: () => void }[]
  ) => (
    <View style={[styles.section, { backgroundColor: colors.card }]}>
      <Text style={[styles.sectionTitle, { color: colors.textTertiary }]}>{title}</Text>
      {items.map((item, idx) => (
        <React.Fragment key={item.label}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={item.onPress}
            activeOpacity={item.onPress ? 0.7 : 1}
          >
            <View style={styles.menuItemLeft}>
              <MaterialCommunityIcons
                name={item.icon as any}
                size={22}
                color={colors.textSecondary}
              />
              <Text style={[styles.menuItemLabel, { color: colors.textPrimary }]}>{item.label}</Text>
            </View>
            {item.right || (
              item.onPress ? (
                <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textTertiary} />
              ) : null
            )}
          </TouchableOpacity>
          {idx < items.length - 1 && (
            <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Settings" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {renderSection('APPEARANCE', [
          {
            icon: 'theme-light-dark',
            label: 'Theme',
            right: (
              <View style={styles.themeOptions}>
                {themeOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    style={[
                      styles.themeOption,
                      {
                        backgroundColor:
                          settings.darkMode === opt.value ? colors.primary : colors.surfaceVariant,
                      },
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      updateSettings({ darkMode: opt.value });
                    }}
                  >
                    <Text
                      style={[
                        styles.themeOptionText,
                        {
                          color: settings.darkMode === opt.value ? colors.white : colors.textSecondary,
                        },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ),
          },
        ])}

        {renderSection('NOTIFICATIONS', [
          {
            icon: 'bell-outline',
            label: 'Push Notifications',
            right: (
              <Switch
                value={settings.notificationsEnabled}
                onValueChange={(v) => updateSettings({ notificationsEnabled: v })}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={settings.notificationsEnabled ? colors.white : '#f4f3f4'}
              />
            ),
          },
          {
            icon: 'email-outline',
            label: 'Email Notifications',
            right: (
              <Switch
                value={settings.promotionalNotifications}
                onValueChange={(v) => updateSettings({ promotionalNotifications: v })}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={settings.promotionalNotifications ? colors.white : '#f4f3f4'}
              />
            ),
          },
          {
            icon: 'message-outline',
            label: 'SMS Notifications',
            right: (
              <Switch
                value={settings.serviceReminders}
                onValueChange={(v) => updateSettings({ serviceReminders: v })}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={settings.serviceReminders ? colors.white : '#f4f3f4'}
              />
            ),
          },
        ])}

        {renderSection('ACCOUNT', [
          { icon: 'lock-outline', label: 'Change Password', onPress: () => setSnackbar('Feature coming soon') },
          { icon: 'translate', label: 'Language', right: <Text style={[styles.valueText, { color: colors.textSecondary }]}>English</Text> },
        ])}

        {renderSection('SUPPORT', [
          { icon: 'help-circle-outline', label: 'Help Center', onPress: () => router.push('/support') },
          { icon: 'file-document-outline', label: 'Terms & Conditions', onPress: () => router.push('/terms') },
          { icon: 'shield-check-outline', label: 'Privacy Policy', onPress: () => router.push('/privacy') },
          { icon: 'information-outline', label: 'About Us', onPress: () => router.push('/about') },
        ])}

        {renderSection('ABOUT', [
          { icon: 'information-outline', label: 'App Version', right: <Text style={[styles.valueText, { color: colors.textSecondary }]}>{APP_VERSION}</Text> },
          { icon: 'delete-outline', label: 'Delete Account', onPress: handleDeleteAccount },
        ])}

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textTertiary }]}>
            HomeHero v{APP_VERSION}
          </Text>
        </View>

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>

      <Snackbar
        visible={!!snackbar}
        onDismiss={() => setSnackbar(null)}
        duration={2000}
      >
        {snackbar}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  section: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuItemLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  divider: {
    height: 1,
    marginLeft: spacing.xxxxl + spacing.md,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  themeOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
    minHeight: 32,
    justifyContent: 'center',
  },
  themeOptionText: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Medium',
  },
  valueText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
});
