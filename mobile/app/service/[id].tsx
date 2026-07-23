import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency, formatDuration } from '../../src/utils/helpers';
import { Header } from '../../src/components/Header';
import { StarRating } from '../../src/components/StarRating';
import { PriceDisplay } from '../../src/components/PriceDisplay';
import { ReviewCard } from '../../src/components/ReviewCard';
import { AddOnSelector } from '../../src/components/AddOnSelector';
import { services, sampleReviews } from '../../src/utils/dummyData';
import { useCartStore } from '../../src/store/cartStore';
import type { Service, AddOn } from '../../src/types';

const { width } = Dimensions.get('window');

export default function ServiceDetailScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addItem, addAddOn, removeAddOn, updateAddOnQuantity } = useCartStore();

  const service = services.find((s) => s.id === id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<{ addOnId: string; quantity: number }[]>([]);

  if (!service) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header showBack title="Service" />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>Service not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const reviews = sampleReviews.slice(0, 3);

  const handleAddOnToggle = (addOn: AddOn) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const exists = selectedAddOns.find((a) => a.addOnId === addOn.id);
    if (exists) {
      setSelectedAddOns((prev) => prev.filter((a) => a.addOnId !== addOn.id));
      removeAddOn(addOn.id);
    } else {
      setSelectedAddOns((prev) => [...prev, { addOnId: addOn.id, quantity: 1 }]);
      addAddOn(addOn);
    }
  };

  const handleAddOnQtyChange = (addOnId: string, quantity: number) => {
    setSelectedAddOns((prev) =>
      quantity <= 0
        ? prev.filter((a) => a.addOnId !== addOnId)
        : prev.map((a) => (a.addOnId === addOnId ? { ...a, quantity } : a))
    );
    updateAddOnQuantity(addOnId, quantity);
  };

  const handleBookNow = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addItem(service);
    router.push('/booking/schedule');
  };

  const images = service.images.length > 0 ? service.images : [service.thumbnail];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack transparent style={styles.headerOverlay} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.imageGallery}>
          <Image
            source={{ uri: images[selectedImageIndex] }}
            style={styles.mainImage}
            resizeMode="cover"
          />
          {images.length > 1 && (
            <View style={styles.imageDots}>
              {images.map((_, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setSelectedImageIndex(i)}
                  style={[
                    styles.imageDot,
                    {
                      backgroundColor: i === selectedImageIndex ? colors.primary : 'rgba(255,255,255,0.5)',
                    },
                  ]}
                />
              ))}
            </View>
          )}
          {service.isOnOffer && service.discountPercentage && (
            <View style={[styles.discountBadge, { backgroundColor: colors.error }]}>
              <Text style={styles.discountBadgeText}>{service.discountPercentage}% OFF</Text>
            </View>
          )}
        </View>

        <View style={styles.contentSection}>
          <Text style={[styles.category, { color: colors.primary }]}>{service.category.name}</Text>
          <Text style={[styles.serviceName, { color: colors.textPrimary }]}>{service.name}</Text>

          <View style={styles.ratingRow}>
            <StarRating rating={service.rating} size={16} />
            <Text style={[styles.ratingValue, { color: colors.textPrimary }]}>
              {service.rating}
            </Text>
            <Text style={[styles.reviewCount, { color: colors.textTertiary }]}>
              ({service.reviewCount} reviews)
            </Text>
            <Text style={[styles.duration, { color: colors.textTertiary }]}>
              {formatDuration(service.duration)}
            </Text>
          </View>

          <View style={styles.priceRow}>
            <PriceDisplay
              price={service.basePrice}
              discountedPrice={service.discountedPrice}
              discountPercentage={service.discountPercentage}
              size="large"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Description</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {service.description}
          </Text>

          {service.includes.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: spacing.xl }]}>
                What's Included
              </Text>
              {service.includes.map((item, i) => (
                <View key={i} style={styles.includedRow}>
                  <MaterialCommunityIcons name="check-circle" size={18} color={colors.success} />
                  <Text style={[styles.includedText, { color: colors.textSecondary }]}>{item}</Text>
                </View>
              ))}
            </>
          )}

          {service.excludes.length > 0 && (
            <>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: spacing.xl }]}>
                What's Excluded
              </Text>
              {service.excludes.map((item, i) => (
                <View key={i} style={styles.includedRow}>
                  <MaterialCommunityIcons name="close-circle" size={18} color={colors.error} />
                  <Text style={[styles.includedText, { color: colors.textSecondary }]}>{item}</Text>
                </View>
              ))}
            </>
          )}

          {service.warranty && (
            <View style={[styles.warrantyBox, { backgroundColor: colors.successSurface }]}>
              <MaterialCommunityIcons name="shield-check" size={20} color={colors.success} />
              <Text style={[styles.warrantyText, { color: colors.success }]}>
                {service.warranty}
              </Text>
            </View>
          )}

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <AddOnSelector
            addOns={service.addOns}
            selectedAddOns={selectedAddOns}
            onToggle={handleAddOnToggle}
            onQuantityChange={handleAddOnQtyChange}
          />

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Reviews ({sampleReviews.length})
          </Text>
          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewWrapper}>
              <ReviewCard review={review} />
            </View>
          ))}

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <View style={styles.bottomPrice}>
          <Text style={[styles.bottomPriceLabel, { color: colors.textTertiary }]}>Total</Text>
          <Text style={[styles.bottomPriceValue, { color: colors.textPrimary }]}>
            {formatCurrency(service.discountedPrice || service.basePrice)}
          </Text>
        </View>
        <Button
          mode="contained"
          onPress={handleBookNow}
          contentStyle={styles.bookBtnContent}
          style={[styles.bookBtn, { backgroundColor: colors.primary }]}
          labelStyle={[styles.bookBtnLabel, { color: colors.white }]}
        >
          Book Now
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  imageGallery: {
    position: 'relative',
  },
  mainImage: {
    width,
    height: 300,
  },
  imageDots: {
    position: 'absolute',
    bottom: spacing.lg,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: spacing.sm,
  },
  imageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  discountBadgeText: {
    color: '#FFFFFF',
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Bold',
  },
  contentSection: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  category: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  serviceName: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ratingValue: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Bold',
  },
  reviewCount: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  duration: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginLeft: 'auto',
  },
  priceRow: {
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    marginVertical: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    lineHeight: 24,
  },
  includedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  includedText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  warrantyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  warrantyText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  reviewWrapper: {
    marginBottom: spacing.md,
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
  bookBtn: {
    borderRadius: radius.md,
    flex: 1,
  },
  bookBtnContent: {
    minHeight: 48,
  },
  bookBtnLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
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
