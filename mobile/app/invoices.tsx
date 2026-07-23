import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../src/utils/theme';
import { spacing } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { InvoiceCard } from '../src/components/InvoiceCard';
import { EmptyState } from '../src/components/EmptyState';
import { sampleInvoices } from '../src/utils/dummyData';
import type { Invoice } from '../src/types';

export default function InvoicesScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const invoices = sampleInvoices as Invoice[];

  const renderItem = ({ item }: { item: Invoice }) => (
    <View style={styles.cardWrapper}>
      <InvoiceCard
        invoice={item}
        onPress={() => router.push(`/invoice/${item.id}`)}
      />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Invoices" />
      <FlatList
        data={invoices}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListEmptyComponent={
          <EmptyState
            icon="file-document-outline"
            title="No invoices"
            message="Your invoices will appear here"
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
