import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../src/utils/theme';
import { spacing } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { OfferCard } from '../src/components/OfferCard';
import { EmptyState } from '../src/components/EmptyState';
import { offers } from '../src/utils/dummyData';
import type { Offer } from '../src/types';

export default function OffersScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const activeOffers = offers.filter((o) => o.isActive);

  const renderItem = ({ item }: { item: Offer }) => (
    <View style={styles.cardWrapper}>
      <OfferCard offer={item} variant="card" />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Offers" />
      <FlatList
        data={activeOffers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="tag-off-outline"
            title="No offers"
            message="Check back later for new offers"
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardWrapper: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
});
