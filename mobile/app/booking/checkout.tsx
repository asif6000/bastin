import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button, TextInput, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency } from '../../src/utils/helpers';
import { Header } from '../../src/components/Header';
import { PaymentMethodSelector } from '../../src/components/PaymentMethodSelector';
import { useCartStore } from '../../src/store/cartStore';
import type { PaymentMethod } from '../../src/types';

export default function CheckoutScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const {
    items,
    selectedAddress,
    selectedCoupon,
    scheduledDate,
    scheduledTime,
    notes,
    setCoupon,
    setNotes,
    getSubtotal,
    getAddOnsTotal,
    getCouponDiscount,
    getTaxAmount,
    getTotal,
    clearCart,
  } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const service = items[0]?.service;
  const addOns = items[0]?.addOns || [];

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (couponCode.toUpperCase() === 'BIGSAVE') {
      setAppliedCoupon(true);
      setCoupon({
        id: '3',
        code: 'BIGSAVE',
        title: 'Big Save ₹200',
        description: '₹200 off on orders above ₹999',
        discountType: 'fixed',
        discountValue: 200,
        minOrderAmount: 999,
        validFrom: '2024-01-01T00:00:00Z',
        validUntil: '2025-12-31T23:59:59Z',
        usageLimit: 10,
        usedCount: 5,
        isActive: true,
      });
      setSnackbar('Coupon applied!');
    } else {
      setSnackbar('Invalid coupon code');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(false);
    setCouponCode('');
    setCoupon(null);
  };

  const handlePay = async () => {
    if (!paymentMethod) {
      setSnackbar('Please select a payment method');
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      clearCart();
      router.replace('/booking/confirmation');
    }, 2000);
  };

  if (!service) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header showBack title="Checkout" />
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No items in cart</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Checkout" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Service Summary</Text>
            <View style={styles.serviceRow}>
              <View style={[styles.serviceIcon, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name="toolbox-outline" size={24} color={colors.primary} />
              </View>
              <View style={styles.serviceInfo}>
                <Text style={[styles.serviceName, { color: colors.textPrimary }]}>
                  {service.name}
                </Text>
                <Text style={[styles.serviceMeta, { color: colors.textSecondary }]}>
                  {scheduledDate} at {scheduledTime}
                </Text>
              </View>
              <Text style={[styles.servicePrice, { color: colors.textPrimary }]}>
                {formatCurrency(service.discountedPrice || service.basePrice)}
              </Text>
            </View>
            {addOns.map((addOn) => (
              <View key={addOn.addOnId} style={styles.addOnRow}>
                <Text style={[styles.addOnName, { color: colors.textSecondary }]}>
                  {addOn.name} x{addOn.quantity}
                </Text>
                <Text style={[styles.addOnPrice, { color: colors.textSecondary }]}>
                  {formatCurrency(addOn.price * addOn.quantity)}
                </Text>
              </View>
            ))}
            {selectedAddress && (
              <View style={styles.addressRow}>
                <MaterialCommunityIcons name="map-marker-outline" size={16} color={colors.textTertiary} />
                <Text style={[styles.addressText, { color: colors.textSecondary }]} numberOfLines={2}>
                  {selectedAddress.addressLine1}, {selectedAddress.city}
                </Text>
              </View>
            )}
          </View>

          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Coupon</Text>
            <View style={styles.couponRow}>
              <TextInput
                mode="outlined"
                value={couponCode}
                onChangeText={setCouponCode}
                placeholder="Enter coupon code"
                placeholderTextColor={colors.textTertiary}
                style={styles.couponInput}
                outlineStyle={[styles.couponOutline, { borderColor: colors.border }]}
                theme={{ roundness: radius.md }}
                disabled={appliedCoupon}
              />
              {appliedCoupon ? (
                <Button
                  mode="text"
                  onPress={handleRemoveCoupon}
                  textColor={colors.error}
                  labelStyle={{ fontFamily: 'Inter-SemiBold' }}
                >
                  Remove
                </Button>
              ) : (
                <Button
                  mode="contained"
                  onPress={handleApplyCoupon}
                  disabled={!couponCode.trim()}
                  contentStyle={styles.applyBtnContent}
                  style={[styles.applyBtn, { backgroundColor: colors.primary }]}
                  labelStyle={[styles.applyBtnLabel, { color: colors.white }]}
                >
                  Apply
                </Button>
              )}
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Price Breakdown</Text>
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Base Price</Text>
              <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
                {formatCurrency(getSubtotal())}
              </Text>
            </View>
            {getAddOnsTotal() > 0 && (
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Add-Ons</Text>
                <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
                  {formatCurrency(getAddOnsTotal())}
                </Text>
              </View>
            )}
            {getCouponDiscount() > 0 && (
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: colors.error }]}>Coupon Discount</Text>
                <Text style={[styles.priceValue, { color: colors.error }]}>
                  -{formatCurrency(getCouponDiscount())}
                </Text>
              </View>
            )}
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: colors.textSecondary }]}>Tax (18%)</Text>
              <Text style={[styles.priceValue, { color: colors.textPrimary }]}>
                {formatCurrency(getTaxAmount())}
              </Text>
            </View>
            <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabel, { color: colors.textPrimary }]}>Total</Text>
              <Text style={[styles.totalValue, { color: colors.textPrimary }]}>
                {formatCurrency(getTotal())}
              </Text>
            </View>
          </View>

          <View style={[styles.section, { backgroundColor: colors.card }]}>
            <PaymentMethodSelector
              selected={paymentMethod}
              onSelect={setPaymentMethod}
            />
          </View>

          <View style={styles.notesSection}>
            <TextInput
              label="Add Notes (optional)"
              mode="outlined"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              style={styles.notesInput}
              outlineStyle={[styles.notesOutline, { borderColor: colors.border }]}
              theme={{ roundness: radius.md }}
            />
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <View style={styles.bottomPrice}>
          <Text style={[styles.bottomPriceLabel, { color: colors.textTertiary }]}>Total</Text>
          <Text style={[styles.bottomPriceValue, { color: colors.textPrimary }]}>
            {formatCurrency(getTotal())}
          </Text>
        </View>
        <Button
          mode="contained"
          onPress={handlePay}
          loading={processing}
          disabled={processing || !paymentMethod}
          contentStyle={styles.payBtnContent}
          style={[styles.payBtn, { backgroundColor: colors.primary }]}
          labelStyle={[styles.payBtnLabel, { color: colors.white }]}
        >
          Pay Now
        </Button>
      </View>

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
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  section: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  serviceIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceInfo: {
    flex: 1,
    gap: 2,
  },
  serviceName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  serviceMeta: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  servicePrice: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  addOnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 60,
  },
  addOnName: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  addOnPrice: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingLeft: 60,
  },
  addressText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    flex: 1,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  couponInput: {
    flex: 1,
    backgroundColor: 'transparent',
    fontSize: fontSize.body,
  },
  couponOutline: {
    borderRadius: radius.md,
  },
  applyBtnContent: {
    minHeight: 48,
  },
  applyBtn: {
    borderRadius: radius.md,
  },
  applyBtnLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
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
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  totalValue: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  notesSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  notesInput: {
    backgroundColor: 'transparent',
  },
  notesOutline: {
    borderRadius: radius.md,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    gap: spacing.md,
  },
  bottomPrice: {
    flex: 1,
  },
  bottomPriceLabel: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  bottomPriceValue: {
    fontSize: fontSize.h3,
    fontFamily: 'Inter-Bold',
  },
  payBtn: {
    borderRadius: radius.md,
    flex: 1,
  },
  payBtnContent: {
    minHeight: 48,
  },
  payBtnLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
});
