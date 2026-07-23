import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Clipboard,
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
import { formatCurrency } from '../src/utils/helpers';

const referralCode = 'HERO50';
const referralLink = 'https://homehero.app/ref/HERO50';
const referralHistory = [
  { id: '1', name: 'Amit S.', date: '15 Jul 2025', reward: 50, status: 'completed' },
  { id: '2', name: 'Priya K.', date: '12 Jul 2025', reward: 50, status: 'completed' },
  { id: '3', name: 'Rahul M.', date: '05 Jul 2025', reward: 50, status: 'completed' },
  { id: '4', name: 'Neha G.', date: '28 Jun 2025', reward: 50, status: 'completed' },
];

export default function ReferralScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const handleCopyCode = () => {
    Clipboard.setString(referralCode);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSnackbar('Referral code copied!');
  };

  const handleShare = async () => {
    try {
      await Clipboard.setString(referralLink);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSnackbar('Referral link copied! Share it with your friends.');
    } catch {
      setSnackbar('Failed to share');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Referral" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.heroCard, { backgroundColor: colors.primary }]}>
          <MaterialCommunityIcons name="gift-outline" size={48} color="#FFFFFF" />
          <Text style={styles.heroTitle}>Refer & Earn</Text>
          <Text style={styles.heroDesc}>
            Invite your friends and earn ₹50 for every successful referral!
          </Text>
          <TouchableOpacity
            style={styles.shareBtn}
            onPress={handleShare}
          >
            <MaterialCommunityIcons name="share-variant" size={20} color={colors.primary} />
            <Text style={[styles.shareBtnText, { color: colors.primary }]}>Share Now</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.referralSection}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
            Your Referral Code
          </Text>
          <TouchableOpacity
            style={[styles.codeCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={handleCopyCode}
          >
            <Text style={[styles.code, { color: colors.primary }]}>{referralCode}</Text>
            <View style={[styles.copyIcon, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="content-copy" size={20} color={colors.primary} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.statValue, { color: colors.primary }]}>4</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Referrals</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.statValue, { color: colors.success }]}>
              {formatCurrency(200)}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Earned</Text>
          </View>
        </View>

        <View style={styles.historySection}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Referral History
          </Text>
          {referralHistory.map((item, i) => (
            <View
              key={item.id}
              style={[
                styles.historyItem,
                { borderBottomColor: colors.borderLight },
                i === referralHistory.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={[styles.historyAvatar, { backgroundColor: colors.successSurface }]}>
                <Text style={[styles.historyAvatarText, { color: colors.success }]}>
                  {item.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.historyInfo}>
                <Text style={[styles.historyName, { color: colors.textPrimary }]}>{item.name}</Text>
                <Text style={[styles.historyDate, { color: colors.textTertiary }]}>{item.date}</Text>
              </View>
              <Text style={[styles.historyReward, { color: colors.success }]}>
                +{formatCurrency(item.reward)}
              </Text>
            </View>
          ))}
        </View>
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

import { useState } from 'react';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  heroCard: {
    margin: spacing.lg,
    padding: spacing.xxl,
    borderRadius: radius.xl,
    alignItems: 'center',
    gap: spacing.md,
  },
  heroTitle: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  heroDesc: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    lineHeight: 22,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  shareBtnText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Bold',
  },
  referralSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
    marginBottom: spacing.sm,
  },
  codeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  code: {
    fontSize: fontSize.h3,
    fontFamily: 'Inter-Bold',
    letterSpacing: 2,
  },
  copyIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: radius.lg,
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  statLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  historySection: {
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.md,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  historyAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  historyAvatarText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Bold',
  },
  historyInfo: {
    flex: 1,
    gap: 2,
  },
  historyName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  historyDate: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  historyReward: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
});
