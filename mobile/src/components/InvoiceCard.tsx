import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDate } from '../utils/helpers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Invoice } from '../types';

interface Props {
  invoice: Invoice;
  onPress?: () => void;
  style?: ViewStyle;
}

export const InvoiceCard: React.FC<Props> = ({ invoice, onPress, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const statusConfig = {
    paid: { color: colors.success, icon: 'check-circle', label: 'Paid' },
    unpaid: { color: colors.warning, icon: 'alert-circle', label: 'Unpaid' },
    partial: { color: colors.info, icon: 'alert-circle-outline', label: 'Partial' },
    refunded: { color: colors.error, icon: 'undo', label: 'Refunded' },
  };

  const config = statusConfig[invoice.status] || statusConfig.unpaid;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, { backgroundColor: colors.card }, style]}
    >
      <View style={styles.header}>
        <View style={styles.left}>
          <View style={[styles.iconCircle, { backgroundColor: `${config.color}15` }]}>
            <MaterialCommunityIcons name="file-document-outline" size={20} color={config.color} />
          </View>
          <View>
            <Text style={[styles.invoiceNumber, { color: colors.textPrimary }]}>
              {invoice.invoiceNumber}
            </Text>
            <Text style={[styles.serviceName, { color: colors.textSecondary }]} numberOfLines={1}>
              {invoice.serviceName}
            </Text>
          </View>
        </View>
        <View style={[styles.statusChip, { backgroundColor: `${config.color}15` }]}>
          <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
        </View>
      </View>
      <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
      <View style={styles.footer}>
        <Text style={[styles.date, { color: colors.textTertiary }]}>
          {formatDate(invoice.createdAt)}
        </Text>
        <Text style={[styles.amount, { color: colors.textPrimary }]}>
          {formatCurrency(invoice.total)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  invoiceNumber: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  serviceName: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  statusChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  statusText: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-SemiBold',
  },
  divider: {
    height: 1,
    marginVertical: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  amount: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
});