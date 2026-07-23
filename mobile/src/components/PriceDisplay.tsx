import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency } from '../utils/helpers';

interface Props {
  price: number;
  originalPrice?: number;
  discountedPrice?: number;
  discountPercentage?: number;
  size?: 'small' | 'medium' | 'large';
  prefix?: string;
  suffix?: string;
  isFree?: boolean;
  style?: ViewStyle;
}

export const PriceDisplay: React.FC<Props> = ({
  price,
  originalPrice,
  discountedPrice,
  discountPercentage,
  size = 'medium',
  prefix = '',
  suffix = '',
  isFree = false,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const displayPrice = discountedPrice || price;
  const showOriginal = (originalPrice || (discountedPrice && discountedPrice < price)) && !isFree;

  const sizeStyles = {
    small: { price: fontSize.bodySmall, original: fontSize.caption },
    medium: { price: fontSize.h3, original: fontSize.bodySmall },
    large: { price: fontSize.h1, original: fontSize.subtitle },
  };

  const s = sizeStyles[size];

  if (isFree) {
    return (
      <View style={[styles.container, style]}>
        <Text style={[styles.freeText, { color: colors.success }]}>Free</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.price, { color: colors.textPrimary, fontSize: s.price }]}>
        {prefix}
        {formatCurrency(displayPrice)}
        {suffix}
      </Text>
      {showOriginal && (
        <View style={styles.originalRow}>
          <Text
            style={[
              styles.originalPrice,
              {
                color: colors.textTertiary,
                fontSize: s.original,
                textDecorationLine: 'line-through',
              },
            ]}
          >
            {formatCurrency(price)}
          </Text>
          {discountPercentage && discountPercentage > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: colors.successSurface }]}>
              <Text style={[styles.discountText, { color: colors.success }]}>
                {discountPercentage}% OFF
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  price: {
    fontFamily: 'Inter-Bold',
  },
  originalPrice: {
    fontFamily: 'Inter-Regular',
  },
  originalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
  discountBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  discountText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
  freeText: {
    fontFamily: 'Inter-Bold',
    fontSize: fontSize.h3,
  },
});