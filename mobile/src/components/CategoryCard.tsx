import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius, iconSize } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Category } from '../types';

interface Props {
  category: Category;
  onPress?: () => void;
  size?: 'normal' | 'large';
  style?: ViewStyle;
}

export const CategoryCard: React.FC<Props> = ({
  category,
  onPress,
  size = 'normal',
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const isLarge = size === 'large';
  const containerSize = isLarge ? 96 : 76;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.container, style]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            width: containerSize,
            height: containerSize,
            backgroundColor: colors.primarySurface,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={category.icon as any}
          size={isLarge ? iconSize.lg : iconSize.md}
          color={colors.primary}
        />
      </View>
      <Text
        style={[styles.name, { color: colors.textPrimary }]}
        numberOfLines={2}
      >
        {category.name}
      </Text>
      {isLarge && (
        <Text style={[styles.count, { color: colors.textTertiary }]}>
          {category.serviceCount} services
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 80,
  },
  iconContainer: {
    borderRadius: radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: fontSize.small,
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    lineHeight: 16,
  },
  count: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
});