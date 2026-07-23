import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { BookingStatus, TrackingStatus } from '../types';

interface TimelineStep {
  status: string;
  label: string;
  icon: string;
  time?: string;
}

interface Props {
  currentStatus: BookingStatus;
  trackingStatus?: TrackingStatus;
  timeline?: TimelineStep[];
  style?: ViewStyle;
}

const bookingFlow: TimelineStep[] = [
  { status: 'pending', label: 'Booking Placed', icon: 'calendar-check-outline' },
  { status: 'confirmed', label: 'Confirmed', icon: 'check-circle-outline' },
  { status: 'assigned', label: 'Technician Assigned', icon: 'account-check-outline' },
  { status: 'on_the_way', label: 'On the Way', icon: 'truck-fast-outline' },
  { status: 'in_progress', label: 'Service Started', icon: 'progress-clock' },
  { status: 'completed', label: 'Completed', icon: 'check-circle' },
];

const trackingFlow: TimelineStep[] = [
  { status: 'accepted', label: 'Accepted', icon: 'check-circle-outline' },
  { status: 'on_the_way', label: 'On the Way', icon: 'truck-fast-outline' },
  { status: 'arrived', label: 'Arrived', icon: 'home-outline' },
  { status: 'in_progress', label: 'In Progress', icon: 'progress-clock' },
  { status: 'completed', label: 'Completed', icon: 'check-circle' },
];

const stepIndex: Record<string, number> = {
  pending: 0,
  confirmed: 1,
  assigned: 2,
  on_the_way: 3,
  in_progress: 4,
  completed: 5,
  cancelled: -1,
  rescheduled: -1,
  accepted: 0,
  arrived: 2,
};

export const BookingTimeline: React.FC<Props> = ({
  currentStatus,
  trackingStatus,
  timeline,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const steps = timeline || (trackingStatus ? trackingFlow : bookingFlow);
  const current = trackingStatus
    ? stepIndex[trackingStatus] || 0
    : stepIndex[currentStatus] || 0;

  const isCancelled = currentStatus === 'cancelled';
  const isRescheduled = currentStatus === 'rescheduled';

  if (isCancelled) {
    return (
      <View style={[styles.container, style]}>
        <View style={styles.cancelledContainer}>
          <View style={[styles.cancelledIcon, { backgroundColor: colors.errorSurface }]}>
            <MaterialCommunityIcons name="close-circle" size={32} color={colors.error} />
          </View>
          <View style={styles.cancelledInfo}>
            <Text style={[styles.cancelledTitle, { color: colors.error }]}>Booking Cancelled</Text>
          </View>
        </View>
      </View>
    );
  }

  if (isRescheduled) {
    return (
      <View style={[styles.container, style]}>
        <View style={styles.cancelledContainer}>
          <View style={[styles.cancelledIcon, { backgroundColor: colors.warningSurface }]}>
            <MaterialCommunityIcons name="calendar-edit" size={32} color={colors.warning} />
          </View>
          <View style={styles.cancelledInfo}>
            <Text style={[styles.cancelledTitle, { color: colors.warning }]}>Rescheduled</Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {steps.map((step, index) => {
        const isActive = index <= current;
        const isCurrent = index === current;
        const isLast = index === steps.length - 1;

        return (
          <View key={step.status} style={styles.stepRow}>
            <View style={styles.stepIndicator}>
              <View style={[styles.dot, {
                backgroundColor: isActive ? colors.primary : colors.border,
                width: isCurrent ? 36 : 28,
                height: isCurrent ? 36 : 28,
                borderRadius: isCurrent ? 18 : 14,
              }]}>
                <MaterialCommunityIcons
                  name={step.icon as any}
                  size={isCurrent ? 18 : 14}
                  color={isActive ? colors.white : colors.textDisabled}
                />
              </View>
              {!isLast && (
                <View style={[styles.line, {
                  backgroundColor: isActive ? colors.primary : colors.border,
                }]} />
              )}
            </View>
            <View style={[styles.stepContent, { opacity: isActive ? 1 : 0.5 }]}>
              <Text style={[styles.stepLabel, {
                color: isActive ? colors.textPrimary : colors.textTertiary,
                fontFamily: isCurrent ? 'Inter-Bold' : 'Inter-Medium',
              }]}>
                {step.label}
              </Text>
              {step.time && (
                <Text style={[styles.stepTime, { color: colors.textTertiary }]}>
                  {step.time}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  stepIndicator: {
    alignItems: 'center',
    width: 36,
  },
  dot: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    minHeight: 24,
    marginVertical: 4,
  },
  stepContent: {
    flex: 1,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xl,
  },
  stepLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  stepTime: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  cancelledContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  cancelledIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelledInfo: {
    flex: 1,
  },
  cancelledTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
});
