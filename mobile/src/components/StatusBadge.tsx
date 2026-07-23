import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { BOOKING_STATUS_CONFIG } from '../utils/constants';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { BookingStatus as BS } from '../types';

interface Props {
  status: BS | string;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
}

export const StatusBadge: React.FC<Props> = ({
  status,
  size = 'medium',
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const config = BOOKING_STATUS_CONFIG[status as BS] || {
    label: status,
    color: 'info',
    icon: 'information-outline',
  };

  const sizeStyles = {
    small: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs, iconSize: 12, textSize: fontSize.caption },
    medium: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, iconSize: 14, textSize: fontSize.small },
    large: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, iconSize: 16, textSize: fontSize.bodySmall },
  };

  const s = sizeStyles[size];
  const statusColor = colors[config.color as keyof typeof colors] || colors.info;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${statusColor}15`,
          paddingHorizontal: s.paddingHorizontal,
          paddingVertical: s.paddingVertical,
        },
        style,
      ]}
    >
      <MaterialCommunityIcons
        name={config.icon as any}
        size={s.iconSize}
        color={statusColor}
      />
      <Text
        style={[
          styles.label,
          { color: statusColor, fontSize: s.textSize },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.full,
    gap: 4,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: 'Inter-SemiBold',
  },
});