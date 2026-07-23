import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency } from '../../src/utils/helpers';
import { WalletTransactionItem } from '../../src/components/WalletTransactionItem';
import { EmptyState } from '../../src/components/EmptyState';
import { sampleTransactions } from '../../src/utils/dummyData';
import type { WalletTransaction } from '../../src/types';

const { width } = Dimensions.get('window');

const quickActions = [
  { id: 'add', icon: 'wallet-plus-outline', label: 'Add Money', color: '#10B981' },
  { id: 'withdraw', icon: 'bank-transfer-out', label: 'Withdraw', color: '#3B82F6' },
  { id: 'transactions', icon: 'swap-horizontal-bold', label: 'Transactions', color: '#8B5CF6' },
];

export default function WalletScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  const transactions = sampleTransactions as WalletTransaction[];
  const balance = 1079.18;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const renderTransaction = ({ item }: { item: WalletTransaction }) => (
    <WalletTransactionItem transaction={item} />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={transactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={[styles.title, { color: colors.textPrimary }]}>Wallet</Text>
            </View>

            <View style={[styles.balanceCard, { backgroundColor: colors.primary }]}>
              <View style={styles.balanceGlow}>
                <View style={styles.balanceContent}>
                  <Text style={styles.balanceLabel}>Available Balance</Text>
                  <Text style={styles.balanceAmount}>{formatCurrency(balance)}</Text>
                  <View style={styles.balanceActions}>
                    <TouchableOpacity
                      style={styles.balanceActionBtn}
                      onPress={() => {}}
                    >
                      <MaterialCommunityIcons name="wallet-plus-outline" size={18} color="#FFFFFF" />
                      <Text style={styles.balanceActionText}>Add Money</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.quickActionsRow}>
              {quickActions.map((action) => (
                <TouchableOpacity
                  key={action.id}
                  style={[styles.quickActionCard, { backgroundColor: colors.card }]}
                  onPress={() => {
                    if (action.id === 'transactions') {
                      // scroll to transactions
                    }
                  }}
                >
                  <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}15` }]}>
                    <MaterialCommunityIcons
                      name={action.icon as any}
                      size={24}
                      color={action.color}
                    />
                  </View>
                  <Text style={[styles.quickActionLabel, { color: colors.textPrimary }]}>
                    {action.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.transactionsHeader}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
                Recent Transactions
              </Text>
            </View>
          </>
        }
        ListEmptyComponent={
          <EmptyState
            icon="swap-horizontal-bold"
            title="No transactions"
            message="Your wallet transactions will appear here"
          />
        }
        contentContainerStyle={styles.listContent}
      />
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
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  balanceCard: {
    marginHorizontal: spacing.lg,
    borderRadius: radius.xl,
    overflow: 'hidden',
    minHeight: 180,
  },
  balanceGlow: {
    padding: spacing.xxl,
  },
  balanceContent: {
    gap: spacing.sm,
  },
  balanceLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    color: 'rgba(255,255,255,0.8)',
  },
  balanceAmount: {
    fontSize: fontSize.hero,
    fontFamily: 'Inter-Bold',
    color: '#FFFFFF',
  },
  balanceActions: {
    flexDirection: 'row',
    marginTop: spacing.md,
  },
  balanceActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    gap: spacing.sm,
  },
  balanceActionText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
  quickActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  quickActionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionLabel: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
  transactionsHeader: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
});
