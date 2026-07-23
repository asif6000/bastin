import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { SearchBar } from '../../src/components/SearchBar';
import { FilterChips } from '../../src/components/FilterChips';
import { ServiceCard } from '../../src/components/ServiceCard';
import { LoadingSkeleton } from '../../src/components/LoadingSkeleton';
import { EmptyState } from '../../src/components/EmptyState';
import { ErrorState } from '../../src/components/ErrorState';
import { categories, services as allServices } from '../../src/utils/dummyData';
import type { Service } from '../../src/types';

const chipData = [
  { id: 'all', label: 'All' },
  ...categories.map((c) => ({ id: c.id, label: c.name })),
];

export default function ServicesScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = allServices.filter((s) => {
    const matchesCategory =
      selectedCategory === 'all' || !selectedCategory || s.categoryId === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const loadMore = () => {
    if (page * 6 < filteredServices.length) {
      setPage((p) => p + 1);
    }
  };

  const displayedServices = filteredServices.slice(0, page * 6);

  const renderItem = ({ item }: { item: Service }) => (
    <ServiceCard
      service={item}
      variant="vertical"
      onPress={() => router.push(`/service/${item.id}`)}
      style={styles.serviceCard}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Services</Text>
        <TouchableOpacity
          onPress={() => router.push('/offers')}
          style={[styles.offerBtn, { backgroundColor: colors.primarySurface }]}
        >
          <MaterialCommunityIcons name="tag-outline" size={20} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search services..."
        style={styles.searchBar}
      />

      <FilterChips
        chips={chipData}
        selectedId={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          {[1, 2, 3, 4].map((i) => (
            <LoadingSkeleton key={i} variant="card" style={{ width: '47%' }} />
          ))}
        </View>
      ) : displayedServices.length === 0 ? (
        <EmptyState
          icon="toolbox-outline"
          title="No services found"
          message="Try adjusting your search or filters"
        />
      ) : (
        <FlatList
          data={displayedServices}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            page * 6 < filteredServices.length ? (
              <View style={styles.loadingMore}>
                <Text style={[styles.loadingMoreText, { color: colors.textSecondary }]}>
                  Loading more...
                </Text>
              </View>
            ) : null
          }
        />
      )}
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
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  title: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  offerBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBar: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
  },
  loadingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.md,
  },
  columnWrapper: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
  },
  serviceCard: {
    marginBottom: spacing.md,
  },
  loadingMore: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  loadingMoreText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
});
