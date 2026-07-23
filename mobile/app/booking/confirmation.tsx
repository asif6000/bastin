import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency, formatDate } from '../../src/utils/helpers';

const { width } = Dimensions.get('window');

export default function ConfirmationScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, []);

  const bookingId = `HH${Date.now().toString(36).toUpperCase()}`;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.checkmarkContainer,
            {
              backgroundColor: colors.successSurface,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <MaterialCommunityIcons name="check-circle" size={80} color={colors.success} />
        </Animated.View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Booking Confirmed!
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your service has been booked successfully
        </Text>

        <View style={[styles.detailsCard, { backgroundColor: colors.card }]}>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Booking ID
            </Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              {bookingId}
            </Text>
          </View>
          <View style={[styles.detailDivider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Service
            </Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              AC General Service
            </Text>
          </View>
          <View style={[styles.detailDivider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Date & Time
            </Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              Today, 10:00 AM
            </Text>
          </View>
          <View style={[styles.detailDivider, { backgroundColor: colors.borderLight }]} />
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>
              Amount Paid
            </Text>
            <Text style={[styles.detailValue, { color: colors.success }]}>
              {formatCurrency(470)}
            </Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Button
            mode="contained"
            onPress={() => router.push('/booking/track/bkg-1')}
            contentStyle={styles.actionContent}
            style={[styles.actionBtn, { backgroundColor: colors.primary }]}
            labelStyle={[styles.actionLabel, { color: colors.white }]}
          >
            Track Booking
          </Button>
          <Button
            mode="outlined"
            onPress={() => router.replace('/(tabs)/home')}
            contentStyle={styles.actionContent}
            style={[styles.actionBtn, { borderColor: colors.border }]}
            textColor={colors.textPrimary}
            labelStyle={{ fontFamily: 'Inter-SemiBold' }}
          >
            Back to Home
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
  },
  checkmarkContainer: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  detailsCard: {
    width: '100%',
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.xxl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  detailLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  detailValue: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  detailDivider: {
    height: 1,
  },
  actionRow: {
    width: '100%',
    gap: spacing.md,
  },
  actionBtn: {
    borderRadius: radius.md,
  },
  actionContent: {
    minHeight: 48,
  },
  actionLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
});
