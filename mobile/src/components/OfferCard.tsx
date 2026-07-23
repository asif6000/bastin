import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Offer } from '../types';

interface Props {
  offer: Offer;
  onPress?: () => void;
  variant?: 'banner' | 'card';
  style?: ViewStyle;
}

export const OfferCard: React.FC<Props> = ({ offer, onPress, variant = 'card', style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  if (variant === 'banner') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        style={[styles.banner, style]}
      >
        <Image source={{ uri: offer.bannerImage }} style={styles.bannerImage} resizeMode="cover" />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerTitle}>{offer.title}</Text>
          <Text style={styles.bannerDesc}>{offer.description}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.card }, style]}
    >
      <View style={styles.cardRow}>
        <View style={[styles.iconCircle, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons name="tag" size={24} color={colors.primary} />
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]} numberOfLines={1}>
            {offer.title}
          </Text>
          <Text style={[styles.cardDesc, { color: colors.textSecondary }]} numberOfLines={2}>
            {offer.description}
          </Text>
          <View style={styles.codeRow}>
            <Text style={[styles.code, { color: colors.primary }]}>{offer.code}</Text>
            <View style={[styles.discountChip, { backgroundColor: colors.successSurface }]}>
              <Text style={[styles.discountText, { color: colors.success }]}>
                {offer.discountType === 'percentage' ? `${offer.discountValue}% OFF` : `₹${offer.discountValue} OFF`}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  banner: {
    height: 180,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginHorizontal: spacing.lg,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: fontSize.h3,
    fontFamily: 'Inter-Bold',
  },
  bannerDesc: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginTop: 4,
  },
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  cardRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  cardDesc: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  code: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Bold',
  },
  discountChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  discountText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
});