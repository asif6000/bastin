import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDate, formatTime } from '../utils/helpers';
import { StatusBadge } from './StatusBadge';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Booking, BookingStatus } from '../types';

interface Props {
  booking: Booking;
  onPress?: () => void;
  style?: ViewStyle;
}

export const BookingCard: React.FC<Props> = ({ booking, onPress, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const isCancelled = booking.status === 'cancelled';
  const isCompleted = booking.status === 'completed';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          opacity: isCancelled ? 0.7 : 1,
        },
        style,
      ]}
    >
      <View style={styles.header}>
        <View style={styles.serviceInfo}>
          <Image
            source={{ uri: booking.service.thumbnail }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View style={styles.serviceText}>
            <Text style={[styles.serviceName, { color: colors.textPrimary }]} numberOfLines={1}>
              {booking.service.name}
            </Text>
            <Text style={[styles.dateText, { color: colors.textSecondary }]}>
              {formatDate(booking.scheduledDate, 'EEE, dd MMM yyyy')} at{' '}
              {booking.scheduledTime}
            </Text>
          </View>
        </View>
        <StatusBadge status={booking.status as BookingStatus} size="small" />
      </View>

      <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

      <View style={styles.footer}>
        <View style={styles.addressRow}>
          <MaterialCommunityIcons
            name="map-marker-outline"
            size={16}
            color={colors.textTertiary}
          />
          <Text style={[styles.addressText, { color: colors.textTertiary }]} numberOfLines={1}>
            {booking.address.addressLine1}, {booking.address.city}
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Total:</Text>
          <Text style={[styles.price, { color: colors.textPrimary }]}>
            {formatCurrency(booking.totalAmount)}
          </Text>
        </View>
      </View>

      {(isCompleted && !booking.review) && (
        <View style={[styles.reviewPrompt, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="star-outline" size={16} color={colors.primary} />
          <Text style={[styles.reviewPromptText, { color: colors.primary }]}>
            Rate your experience
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  serviceInfo: {
    flexDirection: 'row',
    flex: 1,
    gap: spacing.md,
    marginRight: spacing.md,
  },
  thumbnail: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
  },
  serviceText: {
    flex: 1,
    gap: 2,
  },
  serviceName: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  dateText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  divider: {
    height: 1,
    marginVertical: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    marginRight: spacing.md,
  },
  addressText: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  priceLabel: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  price: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  reviewPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  reviewPromptText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
});