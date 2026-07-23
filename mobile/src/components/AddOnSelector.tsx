import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatCurrency, formatDuration } from '../utils/helpers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { AddOn } from '../types';

interface SelectedAddOn {
  addOnId: string;
  quantity: number;
}

interface Props {
  addOns: AddOn[];
  selectedAddOns: SelectedAddOn[];
  onToggle: (addOn: AddOn) => void;
  onQuantityChange: (addOnId: string, quantity: number) => void;
  style?: ViewStyle;
}

export const AddOnSelector: React.FC<Props> = ({
  addOns,
  selectedAddOns,
  onToggle,
  onQuantityChange,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const isSelected = (addOnId: string) =>
    selectedAddOns.some((a) => a.addOnId === addOnId);

  const getQuantity = (addOnId: string) =>
    selectedAddOns.find((a) => a.addOnId === addOnId)?.quantity || 0;

  if (addOns.length === 0) return null;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        Add-Ons
      </Text>
      <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
        Enhance your service with these add-ons
      </Text>
      {addOns.map((addOn) => {
        const selected = isSelected(addOn.id);
        const qty = getQuantity(addOn.id);
        return (
          <TouchableOpacity
            key={addOn.id}
            onPress={() => onToggle(addOn)}
            activeOpacity={0.7}
            style={[
              styles.addOnItem,
              {
                backgroundColor: selected ? `${colors.primary}08` : colors.card,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
          >
            <View style={styles.addOnLeft}>
              <View style={[styles.checkbox, {
                backgroundColor: selected ? colors.primary : 'transparent',
                borderColor: selected ? colors.primary : colors.border,
              }]}>
                {selected && (
                  <MaterialCommunityIcons name="check" size={14} color={colors.white} />
                )}
              </View>
              <View style={styles.addOnInfo}>
                <Text style={[styles.addOnName, { color: colors.textPrimary }]}>
                  {addOn.name}
                </Text>
                <Text style={[styles.addOnDesc, { color: colors.textSecondary }]} numberOfLines={1}>
                  {addOn.description}
                </Text>
                <Text style={[styles.addOnDuration, { color: colors.textTertiary }]}>
                  +{formatDuration(addOn.duration)}
                </Text>
              </View>
            </View>
            <View style={styles.addOnRight}>
              <Text style={[styles.addOnPrice, { color: colors.textPrimary }]}>
                {formatCurrency(addOn.price)}
              </Text>
              {selected && (
                <View style={styles.quantityRow}>
                  <TouchableOpacity
                    onPress={() => onQuantityChange(addOn.id, Math.max(0, qty - 1))}
                    style={[styles.qtyBtn, { backgroundColor: colors.surfaceVariant }]}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <MaterialCommunityIcons name="minus" size={14} color={colors.textPrimary} />
                  </TouchableOpacity>
                  <Text style={[styles.qtyText, { color: colors.textPrimary }]}>{qty}</Text>
                  <TouchableOpacity
                    onPress={() => onQuantityChange(addOn.id, qty + 1)}
                    style={[styles.qtyBtn, { backgroundColor: colors.surfaceVariant }]}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <MaterialCommunityIcons name="plus" size={14} color={colors.textPrimary} />
                  </TouchableOpacity>
                </View>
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
  },
  sectionSubtitle: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginBottom: spacing.xs,
  },
  addOnItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: spacing.md,
  },
  addOnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radius.xs,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addOnInfo: {
    flex: 1,
    gap: 2,
  },
  addOnName: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  addOnDesc: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
  },
  addOnDuration: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
  addOnRight: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  addOnPrice: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-Bold',
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
    minWidth: 20,
    textAlign: 'center',
  },
});
