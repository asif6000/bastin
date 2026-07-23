import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDate } from '../utils/helpers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Coupon } from '../types';

interface Props {
  coupon: Coupon;
  onApply?: () => void;
  applied?: boolean;
  style?: ViewStyle;
}

export const CouponCard: React.FC<Props> = ({ coupon, onApply, applied = false, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, style]}>
      <View style={styles.leftStrip}>
        <View style={[styles.discountCircle, { backgroundColor: applied ? colors.success : colors.primary }]}>
          <Text style={styles.discountValue}>
            {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
          </Text>
          <Text style={styles.discountLabel}>OFF</Text>
        </View>
      </View>
      <View style={styles.dashedDivider}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View key={i} style={[styles.dashDot, { backgroundColor: colors.border }]} />
        ))}
      </View>
      <View style={styles.content}>
        <Text style={[styles.code, { color: applied ? colors.success : colors.primary }]}>
          {coupon.code}
        </Text>
        <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
          {coupon.title}
        </Text>
        <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={1}>
          {coupon.description}
        </Text>
        <Text style={[styles.validity, { color: colors.textTertiary }]}>
          Min order: {formatCurrency(coupon.minOrderAmount)} | Expires: {formatDate(coupon.validUntil)}
        </Text>
        {onApply && (
          <TouchableOpacity
            onPress={onApply}
            activeOpacity={0.7}
            style={[
              styles.applyBtn,
              {
                backgroundColor: applied ? colors.successSurface : colors.primary,
                borderColor: applied ? colors.success : colors.primary,
              },
            ]}
          >
            <Text style={[styles.applyText, { color: applied ? colors.success : colors.white }]}>
              {applied ? 'Applied' : 'Apply'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  leftStrip: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  discountCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  discountValue: {
    color: '#FFFFFF',
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  discountLabel: {
    color: '#FFFFFF',
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
  dashedDivider: {
    width: 1,
    justifyContent: 'space-around',
  },
  dashDot: {
    width: 1,
    height: 2,
  },
  content: {
    flex: 1,
    padding: spacing.md,
    gap: 2,
  },
  code: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Bold',
  },
  title: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  desc: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  validity: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  applyBtn: {
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignSelf: 'flex-start',
    borderWidth: 1,
    minHeight: 36,
    justifyContent: 'center',
  },
  applyText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
});