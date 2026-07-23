import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDateTime } from '../utils/helpers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { WalletTransaction } from '../types';

interface Props {
  transaction: WalletTransaction;
  style?: ViewStyle;
}

export const WalletTransactionItem: React.FC<Props> = ({ transaction, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const isCredit = transaction.type === 'credit';

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: isCredit ? colors.successSurface : colors.errorSurface,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={isCredit ? 'arrow-down' : 'arrow-up'}
          size={20}
          color={isCredit ? colors.success : colors.error}
        />
      </View>
      <View style={styles.content}>
        <Text style={[styles.description, { color: colors.textPrimary }]} numberOfLines={1}>
          {transaction.description}
        </Text>
        <View style={styles.metaRow}>
          <Text style={[styles.date, { color: colors.textTertiary }]}>
            {formatDateTime(transaction.createdAt)}
          </Text>
          {transaction.status === 'failed' && (
            <View style={[styles.failedChip, { backgroundColor: colors.errorSurface }]}>
              <Text style={[styles.failedText, { color: colors.error }]}>Failed</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.amountCol}>
        <Text
          style={[
            styles.amount,
            { color: isCredit ? colors.success : colors.textPrimary },
          ]}
        >
          {isCredit ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </Text>
        <Text style={[styles.balance, { color: colors.textTertiary }]}>
          Bal: {formatCurrency(transaction.balanceAfter)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    gap: 2,
  },
  description: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  date: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
  failedChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
    borderRadius: radius.xs,
  },
  failedText: {
    fontSize: 10,
    fontFamily: 'Inter-Bold',
  },
  amountCol: {
    alignItems: 'flex-end',
    gap: 2,
  },
  amount: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  balance: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
});