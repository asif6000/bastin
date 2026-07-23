import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
  title: string;
  value: string | number;
  icon: string;
  iconColor?: string;
  trend?: { value: string; positive: boolean };
  style?: ViewStyle;
}

export const StatsCard: React.FC<Props> = ({
  title,
  value,
  icon,
  iconColor,
  trend,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const iconCol = iconColor || colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.card }, style]}>
      <View style={[styles.iconContainer, { backgroundColor: `${iconCol}15` }]}>
        <MaterialCommunityIcons name={icon as any} size={22} color={iconCol} />
      </View>
      <Text style={[styles.value, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.title, { color: colors.textSecondary }]}>{title}</Text>
      {trend && (
        <View style={styles.trendRow}>
          <MaterialCommunityIcons
            name={trend.positive ? 'arrow-up' : 'arrow-down'}
            size={12}
            color={trend.positive ? colors.success : colors.error}
          />
          <Text
            style={[
              styles.trendText,
              { color: trend.positive ? colors.success : colors.error },
            ]}
          >
            {trend.value}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    alignItems: 'center',
    minWidth: 100,
    flex: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  value: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: 2,
  },
  title: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: spacing.xs,
  },
  trendText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-SemiBold',
  },
});