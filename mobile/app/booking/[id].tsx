import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency, formatDate, formatTime } from '../../src/utils/helpers';
import { Header } from '../../src/components/Header';
import { BookingTimeline } from '../../src/components/BookingTimeline';
import { StatusBadge } from '../../src/components/StatusBadge';
import { sampleBookings } from '../../src/utils/dummyData';
import type { Booking, BookingStatus } from '../../src/types';

export default function BookingDetailScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const booking = sampleBookings.find((b) => b.id === id) as Booking | undefined;

  if (!booking) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header showBack title="Booking" />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>Booking not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isPending = booking.status === 'pending' || booking.status === 'confirmed';
  const isCompleted = booking.status === 'completed';
  const isCancelled = booking.status === 'cancelled';
  const isInProgress =
    booking.status === 'assigned' ||
    booking.status === 'on_the_way' ||
    booking.status === 'in_progress';

  const handleCancel = () => {
    Alert.alert('Cancel Booking', 'Are you sure you want to cancel this booking?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        },
      },
    ]);
  };

  const handleCall = (phone?: string) => {
    if (phone) {
      Linking.openURL(`tel:${phone}`);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Booking Details" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.statusSection, { backgroundColor: colors.card }]}>
          <View style={styles.statusHeader}>
            <Text style={[styles.serviceName, { color: colors.textPrimary }]}>
              {booking.service.name}
            </Text>
            <StatusBadge status={booking.status as BookingStatus} />
          </View>
          <Text style={[styles.bookingId, { color: colors.textTertiary }]}>
            ID: {booking.id}
          </Text>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Status</Text>
          <BookingTimeline
            currentStatus={booking.status as BookingStatus}
          />
          {isInProgress && (
            <TouchableOpacity
              style={[styles.trackBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push(`/booking/track/${booking.id}`)}
            >
              <MaterialCommunityIcons name="map-marker-path" size={20} color={colors.white} />
              <Text style={styles.trackBtnText}>Track Live</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Service Info</Text>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Category</Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              {booking.service.category.name}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Date</Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              {formatDate(booking.scheduledDate, 'EEE, dd MMM yyyy')}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Time</Text>
            <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
              {booking.scheduledTime}
            </Text>
          </View>
          {booking.startTime && (
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Started</Text>
              <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                {formatTime(booking.startTime)}
              </Text>
            </View>
          )}
          {booking.endTime && (
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Completed</Text>
              <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                {formatTime(booking.endTime)}
              </Text>
            </View>
          )}
        </View>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Address</Text>
          <View style={styles.addressContent}>
            <MaterialCommunityIcons name="map-marker-outline" size={18} color={colors.textSecondary} />
            <View style={styles.addressInfo}>
              <Text style={[styles.addressLabel, { color: colors.textPrimary }]}>
                {booking.address.label}
              </Text>
              <Text style={[styles.addressLine, { color: colors.textSecondary }]}>
                {booking.address.addressLine1}
              </Text>
              {booking.address.addressLine2 && (
                <Text style={[styles.addressLine, { color: colors.textSecondary }]}>
                  {booking.address.addressLine2}
                </Text>
              )}
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Price Breakdown</Text>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Base Price</Text>
            <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
              {formatCurrency(booking.basePrice)}
            </Text>
          </View>
          {booking.addOnsTotal > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Add-Ons</Text>
              <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
                {formatCurrency(booking.addOnsTotal)}
              </Text>
            </View>
          )}
          {booking.couponDiscount > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.error }]}>Discount</Text>
              <Text style={[styles.priceValue, { color: colors.error }]}>
                -{formatCurrency(booking.couponDiscount)}
              </Text>
            </View>
          )}
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Tax</Text>
            <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
              {formatCurrency(booking.taxAmount)}
            </Text>
          </View>
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total</Text>
            <Text style={[styles.totalValue, { color: colors.textPrimary }]}>
              {formatCurrency(booking.totalAmount)}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Paid</Text>
            <Text style={[styles.priceValue, { color: colors.success }]}>
              {formatCurrency(booking.paidAmount)}
            </Text>
          </View>
          {booking.totalAmount - booking.paidAmount > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Due</Text>
              <Text style={[styles.priceValue, { color: colors.warning }]}>
                {formatCurrency(booking.totalAmount - booking.paidAmount)}
              </Text>
            </View>
          )}
        </View>

        {booking.tracking && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Technician</Text>
            <View style={styles.techRow}>
              <View style={[styles.techAvatar, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="account" size={24} color={colors.primary} />
              </View>
              <View style={styles.techInfo}>
                <Text style={[styles.techName, { color: colors.textPrimary }]}>
                  {booking.tracking.technicianName}
                </Text>
                <Text style={[styles.techRating, { color: colors.accent }]}>
                  {booking.tracking.technicianRating} ★
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.callBtn, { backgroundColor: colors.successSurface }]}
                onPress={() => handleCall(booking.tracking?.technicianPhone)}
              >
                <MaterialCommunityIcons name="phone" size={20} color={colors.success} />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {booking.cancellationReason && (
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.error }]}>Cancellation Reason</Text>
            <Text style={[styles.cancellationText, { color: colors.textSecondary }]}>
              {booking.cancellationReason}
            </Text>
          </View>
        )}

        {booking.invoiceId && (
          <TouchableOpacity
            style={[styles.invoiceBtn, { backgroundColor: colors.card }]}
            onPress={() => router.push(`/invoice/${booking.invoiceId}`)}
          >
            <MaterialCommunityIcons name="file-document-outline" size={20} color={colors.primary} />
            <Text style={[styles.invoiceBtnText, { color: colors.primary }]}>
              View Invoice
            </Text>
            <MaterialCommunityIcons name="chevron-right" size={20} color={colors.primary} />
          </TouchableOpacity>
        )}

        <View style={styles.actionSection}>
          {isCompleted && !booking.review && (
            <Button
              mode="contained"
              icon="star-outline"
              onPress={() => router.push(`/review/${booking.id}`)}
              contentStyle={styles.actionContent}
              style={[styles.actionBtn, { backgroundColor: colors.primary }]}
              labelStyle={{ color: colors.white, fontFamily: 'Inter-SemiBold' }}
            >
              Rate Your Experience
            </Button>
          )}
          {isPending && (
            <Button
              mode="outlined"
              icon="close"
              onPress={handleCancel}
              contentStyle={styles.actionContent}
              style={[styles.actionBtn, { borderColor: colors.error }]}
              textColor={colors.error}
              labelStyle={{ fontFamily: 'Inter-SemiBold' }}
            >
              Cancel Booking
            </Button>
          )}
          {isInProgress && (
            <Button
              mode="outlined"
              icon="chat-outline"
              onPress={() => router.push(`/chat/${booking.id}`)}
              contentStyle={styles.actionContent}
              style={[styles.actionBtn, { borderColor: colors.border }]}
              textColor={colors.textPrimary}
              labelStyle={{ fontFamily: 'Inter-SemiBold' }}
            >
              Chat with Technician
            </Button>
          )}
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
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  statusSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  serviceName: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    flex: 1,
  },
  bookingId: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  section: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  detailValue: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  addressContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  addressInfo: {
    flex: 1,
    gap: 2,
  },
  addressLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  addressLine: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  priceLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  priceValue: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    marginTop: spacing.xs,
  },
  totalLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Bold',
  },
  totalValue: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  trackBtnText: {
    color: '#FFFFFF',
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  techRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  techAvatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  techInfo: {
    flex: 1,
    gap: 2,
  },
  techName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  techRating: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  callBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancellationText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  invoiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  invoiceBtnText: {
    flex: 1,
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  actionSection: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  actionBtn: {
    borderRadius: radius.md,
  },
  actionContent: {
    minHeight: 48,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
});
