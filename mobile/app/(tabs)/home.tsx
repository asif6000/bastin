import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Dimensions,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { SearchBar } from '../../src/components/SearchBar';
import { CategoryCard } from '../../src/components/CategoryCard';
import { ServiceCard } from '../../src/components/ServiceCard';
import { SectionHeader } from '../../src/components/SectionHeader';
import { OfferCard } from '../../src/components/OfferCard';
import { categories, services, offers, sampleReviews } from '../../src/utils/dummyData';
import { useAuthStore } from '../../src/store/authStore';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [refreshing, setRefreshing] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / (width - spacing.lg * 2));
    setBannerIndex(index);
  };

  const popularServices = services.filter((s) => s.isPopular);
  const activeOffers = offers.filter((o) => o.isActive);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              Hello{user ? ', ' + user.firstName : ''} 👋
            </Text>
            <Text style={[styles.headline, { color: colors.textPrimary }]}>
              What service do you need?
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/notifications')}
            style={[styles.notifBtn, { backgroundColor: colors.surfaceVariant }]}
          >
            <MaterialCommunityIcons name="bell-outline" size={22} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <SearchBar
          value=""
          onChangeText={() => {}}
          placeholder="Search services..."
          onPress={() => router.push('/search')}
          style={styles.searchBar}
        />

        <SectionHeader title="Categories" onSeeAll={() => router.push('/service/categories')} />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              onPress={() => router.push({ pathname: '/service/categories', params: { categoryId: cat.id, name: cat.name } })}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Popular Services" subtitle="Most booked by customers" />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.servicesRow}
        >
          {popularServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              variant="horizontal"
              onPress={() => router.push(`/service/${service.id}`)}
            />
          ))}
        </ScrollView>

        <SectionHeader title="Special Offers" />

        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          contentContainerStyle={styles.offersRow}
        >
          {activeOffers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              variant="banner"
              style={{ width: width - spacing.lg * 2 }}
              onPress={() => router.push('/offers')}
            />
          ))}
        </ScrollView>

        {activeOffers.length > 1 && (
          <View style={styles.bannerDots}>
            {activeOffers.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.bannerDot,
                  {
                    backgroundColor: i === bannerIndex ? colors.primary : colors.border,
                    width: i === bannerIndex ? 20 : 8,
                  },
                ]}
              />
            ))}
          </View>
        )}

        <SectionHeader title="Why Choose Us" />
        <View style={styles.featuresGrid}>
          {[
            { icon: 'shield-check', title: 'Verified Pros', desc: 'All background-checked' },
            { icon: 'currency-inr', title: 'Fair Pricing', desc: 'No hidden charges' },
            { icon: 'clock-outline', title: 'On Time', desc: 'Punctual service' },
            { icon: 'headset', title: '24/7 Support', desc: 'We\'re here to help' },
          ].map((f, i) => (
            <View key={i} style={[styles.featureCard, { backgroundColor: colors.card }]}>
              <View style={[styles.featureIcon, { backgroundColor: colors.primarySurface }]}>
                <MaterialCommunityIcons name={f.icon as any} size={24} color={colors.primary} />
              </View>
              <Text style={[styles.featureTitle, { color: colors.textPrimary }]}>{f.title}</Text>
              <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>{f.desc}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="What Our Customers Say" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.reviewsRow}
        >
          {sampleReviews.map((review) => (
            <View key={review.id} style={[styles.reviewCard, { backgroundColor: colors.card }]}>
              <View style={styles.reviewHeader}>
                <View style={[styles.reviewAvatar, { backgroundColor: colors.primarySurface }]}>
                  <Text style={[styles.reviewAvatarText, { color: colors.primary }]}>
                    {review.rating}
                  </Text>
                </View>
                <View style={styles.reviewInfo}>
                  <Text style={[styles.reviewName, { color: colors.textPrimary }]}>
                    Happy Customer
                  </Text>
                  <View style={styles.reviewStars}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <MaterialCommunityIcons key={i} name="star" size={12} color={colors.accent} />
                    ))}
                  </View>
                </View>
              </View>
              <Text style={[styles.reviewText, { color: colors.textSecondary }]} numberOfLines={3}>
                "{review.comment}"
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  greeting: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
  headline: {
    fontSize: fontSize.h3,
    fontFamily: 'Inter-Bold',
    marginTop: 2,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
  categoriesRow: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  servicesRow: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  offersRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  bannerDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  bannerDot: {
    height: 8,
    borderRadius: 4,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  featureCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  featureDesc: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  reviewsRow: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  reviewCard: {
    width: width * 0.75,
    padding: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reviewAvatarText: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  reviewInfo: {
    gap: 2,
  },
  reviewName: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  bottomSpacer: {
    height: spacing.xxxl,
  },
});
