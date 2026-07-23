import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Address } from '../types';

interface Props {
  address: Address;
  selected?: boolean;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
  style?: ViewStyle;
}

const typeIcons: Record<string, string> = {
  home: 'home-variant-outline',
  work: 'briefcase-outline',
  other: 'map-marker-outline',
};

const typeLabel: Record<string, string> = {
  home: 'Home',
  work: 'Work',
  other: 'Other',
};

export const AddressCard: React.FC<Props> = ({
  address,
  selected = false,
  onPress,
  onEdit,
  onDelete,
  showActions = true,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: selected ? colors.primary : colors.border,
          borderWidth: selected ? 2 : 1,
        },
        style,
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.typeBadge, { backgroundColor: colors.primarySurface }]}>
          <MaterialCommunityIcons
            name={typeIcons[address.type] || 'map-marker-outline'}
            size={18}
            color={colors.primary}
          />
        </View>
        <View style={styles.addressInfo}>
          <View style={styles.labelRow}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>
              {address.label}
            </Text>
            <View style={[styles.typeChip, { backgroundColor: colors.surfaceVariant }]}>
              <Text style={[styles.typeText, { color: colors.textSecondary }]}>
                {typeLabel[address.type] || address.type}
              </Text>
            </View>
            {address.isDefault && (
              <View style={[styles.defaultBadge, { backgroundColor: colors.successSurface }]}>
                <Text style={[styles.defaultText, { color: colors.success }]}>Default</Text>
              </View>
            )}
          </View>
          <Text style={[styles.addressLine, { color: colors.textSecondary }]}>
            {address.addressLine1}
          </Text>
          {address.addressLine2 && (
            <Text style={[styles.addressLine, { color: colors.textSecondary }]}>
              {address.addressLine2}
            </Text>
          )}
          <Text style={[styles.cityLine, { color: colors.textTertiary }]}>
            {address.city}, {address.state} - {address.pincode}
          </Text>
        </View>
        {selected && (
          <View style={[styles.radioSelected, { backgroundColor: colors.primary }]}>
            <MaterialCommunityIcons name="check" size={14} color={colors.white} />
          </View>
        )}
      </View>
      {showActions && (
        <View style={[styles.actions, { borderTopColor: colors.borderLight }]}>
          {onEdit && (
            <TouchableOpacity onPress={onEdit} style={styles.actionBtn} activeOpacity={0.7}>
              <MaterialCommunityIcons name="pencil-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.actionText, { color: colors.textSecondary }]}>Edit</Text>
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity onPress={onDelete} style={styles.actionBtn} activeOpacity={0.7}>
              <MaterialCommunityIcons name="delete-outline" size={16} color={colors.error} />
              <Text style={[styles.actionText, { color: colors.error }]}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  typeBadge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressInfo: {
    flex: 1,
    gap: 2,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  label: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  typeChip: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  typeText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Medium',
  },
  defaultBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
  },
  defaultText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Bold',
  },
  addressLine: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  cityLine: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  radioSelected: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.xl,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 36,
  },
  actionText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
});
