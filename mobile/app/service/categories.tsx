import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { Header } from '../../src/components/Header';
import { CategoryCard } from '../../src/components/CategoryCard';
import { categories } from '../../src/utils/dummyData';
import type { Category } from '../../src/types';

export default function CategoriesScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();

  const renderItem = ({ item }: { item: Category }) => (
    <TouchableOpacity
      onPress={() => router.push({ pathname: '/(tabs)/services', params: { categoryId: item.id } })}
      style={styles.cardWrapper}
    >
      <CategoryCard category={item} size="large" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="All Categories" />
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  columnWrapper: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  cardWrapper: {
    width: '48%',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
});
