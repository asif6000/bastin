import React from 'react';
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
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { getFullName, getInitials } from '../../src/utils/helpers';
import { useAuth } from '../../src/hooks/useAuth';
import { useAuthStore } from '../../src/store/authStore';
import { useThemeStore } from '../../src/store/themeStore';

interface MenuItem {
  icon: string;
  label: string;
  route?: any;
  onPress?: () => void;
  color?: string;
  right?: React.ReactNode;
}

export default function ProfileScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { user, logout } = useAuth();
  const { settings, updateSettings } = useThemeStore();
  const isDark = settings.darkMode === 'dark' || (settings.darkMode === 'system' && false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const menuSections: MenuItem[][] = [
    [
      { icon: 'calendar-check-outline', label: 'My Bookings', route: '/(tabs)/bookings' },
      { icon: 'star-outline', label: 'My Reviews', route: '/wishlist' },
      { icon: 'heart-outline', label: 'Wishlist', route: '/wishlist' },
      { icon: 'bell-outline', label: 'Notifications', route: '/notifications' },
      { icon: 'tag-outline', label: 'Offers', route: '/offers' },
    ],
    [
      { icon: 'headset-outline', label: 'Support', route: '/support' },
      { icon: 'gift-outline', label: 'Referral', route: '/referral' },
    ],
    [
      {
        icon: 'cog-outline',
        label: 'Settings',
        route: '/settings',
      },
      {
        icon: isDark ? 'moon-waning-crescent' : 'white-balance-sunny',
        label: 'Dark Mode',
        right: (
          <Switch
            value={settings.darkMode === 'dark'}
            onValueChange={(value) =>
              updateSettings({ darkMode: value ? 'dark' : 'light' })
            }
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={settings.darkMode === 'dark' ? colors.white : '#f4f3f4'}
          />
        ),
      },
    ],
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Profile</Text>
        </View>

        <TouchableOpacity
          style={[styles.profileCard, { backgroundColor: colors.card }]}
          onPress={() => {}}
          activeOpacity={0.8}
        >
          <View style={[styles.avatar, { backgroundColor: colors.primarySurface }]}>
            {user?.avatar ? (
              <Text style={[styles.avatarText, { color: colors.primary }]}>A</Text>
            ) : (
              <Text style={[styles.avatarText, { color: colors.primary }]}>
                {getInitials(user?.firstName, user?.lastName)}
              </Text>
            )}
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: colors.textPrimary }]}>
              {getFullName(user?.firstName, user?.lastName)}
            </Text>
            <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
              {user?.email || 'user@example.com'}
            </Text>
            <Text style={[styles.userPhone, { color: colors.textTertiary }]}>
              {user?.phone || '+91 98765 43210'}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
        </TouchableOpacity>

        {menuSections.map((section, sectionIndex) => (
          <View
            key={sectionIndex}
            style={[styles.menuSection, { backgroundColor: colors.card }]}
          >
            {section.map((item, itemIndex) => (
              <React.Fragment key={item.label}>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => {
                    if (item.route) router.push(item.route);
                    if (item.onPress) item.onPress();
                  }}
                  activeOpacity={0.7}
                >
                  <View style={styles.menuItemLeft}>
                    <MaterialCommunityIcons
                      name={(item.icon || 'circle-outline') as any}
                      size={22}
                      color={item.color || colors.textSecondary}
                    />
                    <Text style={[styles.menuItemLabel, { color: colors.textPrimary }]}>
                      {item.label}
                    </Text>
                  </View>
                  {item.right || (
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={20}
                      color={colors.textTertiary}
                    />
                  )}
                </TouchableOpacity>
                {itemIndex < section.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
                )}
              </React.Fragment>
            ))}
          </View>
        ))}

        <View style={[styles.menuSection, { backgroundColor: colors.card }]}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleLogout}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <MaterialCommunityIcons name="logout" size={22} color={colors.error} />
              <Text style={[styles.menuItemLabel, { color: colors.error }]}>Logout</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.versionRow}>
          <Text style={[styles.versionText, { color: colors.textTertiary }]}>
            HomeHero v1.0.0
          </Text>
        </View>

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  userName: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  userEmail: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  userPhone: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  menuSection: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    overflow: 'hidden',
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
  versionRow: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  versionText: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
});
