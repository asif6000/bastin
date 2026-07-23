import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
  title: string;
  subtitle?: string;
  onSeeAll?: () => void;
  style?: ViewStyle;
}

export const SectionHeader: React.FC<Props> = ({
  title,
  subtitle,
  onSeeAll,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        )}
      </View>
      {onSeeAll && (
        <TouchableOpacity
          onPress={onSeeAll}
          style={styles.seeAllButton}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color={colors.primary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  subtitle: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
  },
  seeAllText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
});