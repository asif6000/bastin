import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { SearchBar } from '../src/components/SearchBar';
import { ServiceCard } from '../src/components/SearchBar';
import { EmptyState } from '../src/components/EmptyState';
import { useDebounce } from '../src/hooks/useDebounce';
import { services } from '../src/utils/dummyData';
import type { Service } from '../src/types';

const recentSearches = ['AC Repair', 'Plumber', 'Home Cleaning', 'Electrician'];

export default function SearchScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);

  const results = debouncedQuery
    ? services.filter(
        (s) =>
          s.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          s.category.name.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    : [];

  const renderServiceItem = ({ item }: { item: Service }) => (
    <TouchableOpacity
      style={[styles.resultItem, { borderBottomColor: colors.borderLight }]}
      onPress={() => router.push(`/service/${item.id}`)}
    >
      <MaterialCommunityIcons name="toolbox-outline" size={20} color={colors.textTertiary} />
      <View style={styles.resultInfo}>
        <Text style={[styles.resultName, { color: colors.textPrimary }]}>{item.name}</Text>
        <Text style={[styles.resultCategory, { color: colors.textTertiary }]}>
          {item.category.name}
        </Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textTertiary} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search services..."
          autoFocus
        />
      </View>

      {debouncedQuery ? (
        results.length > 0 ? (
          <FlatList
            data={results}
            renderItem={renderServiceItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <EmptyState
            icon="magnify-close"
            title="No results found"
            message={`No services matching "${debouncedQuery}"`}
          />
        )
      ) : (
        <View style={styles.recentSection}>
          <Text style={[styles.recentTitle, { color: colors.textPrimary }]}>
            Recent Searches
          </Text>
          {recentSearches.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.recentItem}
              onPress={() => setQuery(item)}
            >
              <MaterialCommunityIcons name="clock-outline" size={18} color={colors.textTertiary} />
              <Text style={[styles.recentText, { color: colors.textSecondary }]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  recentSection: {
    padding: spacing.xl,
  },
  recentTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.lg,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: 44,
  },
  recentText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
    borderBottomWidth: 1,
    minHeight: 64,
  },
  resultInfo: {
    flex: 1,
    gap: 2,
  },
  resultName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
  },
  resultCategory: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
});
