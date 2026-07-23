import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
  Dimensions,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDuration, calculateDiscount } from '../utils/helpers';
import { StarRating } from './StarRating';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Service } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HORIZONTAL_CARD_WIDTH = SCREEN_WIDTH * 0.7;
const VERTICAL_CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 3) / 2;

interface Props {
  service: Service;
  variant?: 'horizontal' | 'vertical';
  onPress?: () => void;
  style?: ViewStyle;
}

export const ServiceCard: React.FC<Props> = ({
  service,
  variant = 'horizontal',
  onPress,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  if (variant === 'vertical') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={[
          styles.verticalCard,
          {
            backgroundColor: colors.card,
            width: VERTICAL_CARD_WIDTH,
          },
          style,
        ]}
      >
        <View style={styles.verticalImageContainer}>
          <Image
            source={{ uri: service.thumbnail }}
            style={styles.verticalImage}
            resizeMode="cover"
          />
          {service.isOnOffer && service.discountPercentage && service.discountPercentage > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
              <Text style={styles.discountBadgeText}>
                {service.discountPercentage}% OFF
              </Text>
            </View>
          )}
          {service.isPopular && (
            <View style={[styles.popularBadge, { backgroundColor: colors.accent }]}>
              <Text style={styles.popularBadgeText}>Popular</Text>
            </View>
          )}
        </View>
        <View style={styles.verticalContent}>
          <Text style={[styles.serviceCategory, { color: colors.primary }]} numberOfLines={1}>
            {service.category.name}
          </Text>
          <Text style={[styles.serviceName, { color: colors.textPrimary }]} numberOfLines={2}>
            {service.name}
          </Text>
          <View style={styles.ratingRow}>
            <StarRating rating={service.rating} size={12} />
            <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>
              ({service.reviewCount})
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.currentPrice, { color: colors.textPrimary }]}>
              {formatCurrency(service.discountedPrice || service.basePrice)}
            </Text>
            {service.discountedPrice && service.discountedPrice < service.basePrice && (
              <Text style={[styles.originalPrice, { color: colors.textTertiary }]}>
                {formatCurrency(service.basePrice)}
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.horizontalCard,
        {
          backgroundColor: colors.card,
          width: HORIZONTAL_CARD_WIDTH,
        },
        style,
      ]}
    >
      <Image
        source={{ uri: service.thumbnail }}
        style={styles.horizontalImage}
        resizeMode="cover"
      />
      {service.isOnOffer && service.discountPercentage && service.discountPercentage > 0 && (
        <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
          <Text style={styles.discountBadgeText}>
            {service.discountPercentage}% OFF
          </Text>
        </View>
      )}
      <View style={styles.horizontalContent}>
        <Text style={[styles.serviceCategory, { color: colors.primary }]} numberOfLines={1}>
          {service.category.name}
        </Text>
        <Text style={[styles.serviceName, { color: colors.textPrimary }]} numberOfLines={2}>
          {service.name}
        </Text>
        <Text style={[styles.serviceDesc, { color: colors.textSecondary }]} numberOfLines={2}>
          {service.shortDescription}
        </Text>
        <View style={styles.horizontalMeta}>
          <View style={styles.ratingRow}>
            <StarRating rating={service.rating} size={13} />
            <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>
              {service.rating}
            </Text>
          </View>
          <View style={styles.priceDurationRow}>
            <Text style={[styles.currentPrice, { color: colors.textPrimary }]}>
              {formatCurrency(service.discountedPrice || service.basePrice)}
            </Text>
            <Text style={[styles.duration, { color: colors.textTertiary }]}>
              {formatDuration(service.duration)}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  horizontalCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  horizontalImage: {
    width: '100%',
    height: 130,
  },
  horizontalContent: {
    padding: spacing.md,
    gap: 4,
  },
  horizontalMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  verticalCard: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  verticalImageContainer: {
    position: 'relative',
  },
  verticalImage: {
    width: '100%',
    height: 120,
  },
  verticalContent: {
    padding: spacing.sm,
    gap: 2,
  },
  serviceCategory: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  serviceName: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
    lineHeight: 20,
  },
  serviceDesc: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
    lineHeight: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewCount: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
  priceDurationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  currentPrice: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  originalPrice: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
    textDecorationLine: 'line-through',
  },
  duration: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Medium',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
  popularBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  popularBadgeText: {
    color: '#FFFFFF',
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
});