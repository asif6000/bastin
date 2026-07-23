import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { PaymentMethod } from '../types';

interface PaymentOption {
  id: PaymentMethod;
  label: string;
  icon: string;
  description?: string;
}

interface Props {
  selected: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
  options?: PaymentOption[];
  style?: ViewStyle;
}

const defaultOptions: PaymentOption[] = [
  { id: 'wallet', label: 'Wallet', icon: 'wallet-outline', description: 'Pay using your HomeHero wallet balance' },
  { id: 'upi', label: 'UPI', icon: 'qrcode-scan', description: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', label: 'Credit / Debit Card', icon: 'credit-card-outline', description: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: 'bank-outline', description: 'All major banks' },
  { id: 'cash', label: 'Cash', icon: 'currency-inr', description: 'Pay when service is done' },
];

export const PaymentMethodSelector: React.FC<Props> = ({
  selected,
  onSelect,
  options = defaultOptions,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        Payment Method
      </Text>
      {options.map((option) => {
        const isSelected = selected === option.id;
        return (
          <TouchableOpacity
            key={option.id}
            onPress={() => onSelect(option.id)}
            activeOpacity={0.7}
            style={[
              styles.option,
              {
                backgroundColor: isSelected ? `${colors.primary}08` : colors.card,
                borderColor: isSelected ? colors.primary : colors.border,
                borderWidth: isSelected ? 2 : 1,
              },
            ]}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons
                name={option.icon as any}
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.optionInfo}>
              <Text style={[styles.optionLabel, { color: colors.textPrimary }]}>
                {option.label}
              </Text>
              {option.description && (
                <Text style={[styles.optionDesc, { color: colors.textSecondary }]}>
                  {option.description}
                </Text>
              )}
            </View>
            <View style={[styles.radio, {
              borderColor: isSelected ? colors.primary : colors.border,
              backgroundColor: isSelected ? colors.primary : 'transparent',
            }]}>
              {isSelected && (
                <MaterialCommunityIcons name="check" size={14} color={colors.white} />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.xs,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.md,
    gap: spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionInfo: {
    flex: 1,
    gap: 2,
  },
  optionLabel: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  optionDesc: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
