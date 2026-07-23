import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { formatCurrency, formatDate } from '../../src/utils/helpers';
import { Header } from '../../src/components/Header';
import { sampleInvoices } from '../../src/utils/dummyData';
import type { Invoice } from '../../src/types';

export default function InvoiceDetailScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const invoice = sampleInvoices.find((inv) => inv.id === id) as Invoice | undefined;

  if (!invoice) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Header showBack title="Invoice" />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textSecondary }]}>Invoice not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const statusConfig = {
    paid: { color: colors.success, icon: 'check-circle', label: 'Paid' },
    unpaid: { color: colors.warning, icon: 'alert-circle', label: 'Unpaid' },
    partial: { color: colors.info, icon: 'alert-circle-outline', label: 'Partial' },
    refunded: { color: colors.error, icon: 'undo', label: 'Refunded' },
  };
  const config = statusConfig[invoice.status] || statusConfig.unpaid;

  const handleDownload = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePrint = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Invoice" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={[styles.invoiceCard, { backgroundColor: colors.card }]}>
          <View style={styles.invoiceHeader}>
            <View style={[styles.iconCircle, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="file-document-outline" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.invoiceNumber, { color: colors.textPrimary }]}>
              {invoice.invoiceNumber}
            </Text>
            <View style={[styles.statusBadge, { backgroundColor: `${config.color}15` }]}>
              <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Invoice Details</Text>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Date</Text>
              <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                {formatDate(invoice.createdAt, 'dd MMM yyyy')}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Due Date</Text>
              <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                {formatDate(invoice.dueDate, 'dd MMM yyyy')}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Service</Text>
              <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                {invoice.serviceName}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Line Items</Text>
            {invoice.items.map((item, i) => (
              <View key={i} style={styles.lineItem}>
                <View style={styles.lineItemLeft}>
                  <Text style={[styles.lineItemDesc, { color: colors.textPrimary }]}>
                    {item.description}
                  </Text>
                  <Text style={[styles.lineItemQty, { color: colors.textTertiary }]}>
                    x{item.quantity}
                  </Text>
                </View>
                <Text style={[styles.lineItemTotal, { color: colors.textPrimary }]}>
                  {formatCurrency(item.total)}
                </Text>
              </View>
            ))}
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.section}>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Subtotal</Text>
              <Text style={[styles.totalValue, { color: colors.textPrimary }]}>
                {formatCurrency(invoice.subtotal)}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Discount</Text>
              <Text style={[styles.totalValue, { color: colors.error }]}>
                -{formatCurrency(invoice.discount)}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Tax</Text>
              <Text style={[styles.totalValue, { color: colors.textPrimary }]}>
                {formatCurrency(invoice.tax)}
              </Text>
            </View>
            <View style={[styles.totalRowBig, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabelBig, { color: colors.textPrimary }]}>Total</Text>
              <Text style={[styles.totalValueBig, { color: colors.textPrimary }]}>
                {formatCurrency(invoice.total)}
              </Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Paid</Text>
              <Text style={[styles.totalValue, { color: colors.success }]}>
                {formatCurrency(invoice.paidAmount)}
              </Text>
            </View>
            {invoice.balance > 0 && (
              <View style={styles.totalRow}>
                <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Balance</Text>
                <Text style={[styles.totalValue, { color: colors.warning }]}>
                  {formatCurrency(invoice.balance)}
                </Text>
              </View>
            )}
          </View>

          {invoice.paymentMethod && (
            <>
              <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Payment</Text>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Method</Text>
                  <Text style={[styles.detailValue, { color: colors.textPrimary }]}>
                    {invoice.paymentMethod}
                  </Text>
                </View>
              </View>
            </>
          )}

          <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

          <View style={styles.qrSection}>
            <View style={[styles.qrPlaceholder, { backgroundColor: colors.surfaceVariant }]}>
              <MaterialCommunityIcons name="qrcode" size={80} color={colors.textTertiary} />
            </View>
            <Text style={[styles.qrLabel, { color: colors.textTertiary }]}>
              Scan to pay
            </Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <Button
            mode="outlined"
            onPress={handleDownload}
            icon="download"
            contentStyle={styles.actionContent}
            style={[styles.actionBtn, { borderColor: colors.border }]}
            textColor={colors.textPrimary}
          >
            Download
          </Button>
          <Button
            mode="outlined"
            onPress={handlePrint}
            icon="printer"
            contentStyle={styles.actionContent}
            style={[styles.actionBtn, { borderColor: colors.border }]}
            textColor={colors.textPrimary}
          >
            Print
          </Button>
        </View>

        <View style={{ height: spacing.xxxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  invoiceCard: {
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  invoiceHeader: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  invoiceNumber: {
    fontSize: fontSize.h3,
    fontFamily: 'Inter-Bold',
  },
  statusBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  statusText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  divider: {
    height: 1,
  },
  section: {
    padding: spacing.xl,
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  detailLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  detailValue: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  lineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  lineItemLeft: {
    flex: 1,
    gap: 2,
  },
  lineItemDesc: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  lineItemQty: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
  lineItemTotal: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  totalLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  totalValue: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  totalRowBig: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    marginTop: spacing.xs,
  },
  totalLabelBig: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  totalValueBig: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  qrSection: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  qrPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrLabel: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  actionBtn: {
    flex: 1,
    borderRadius: radius.md,
  },
  actionContent: {
    minHeight: 48,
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
