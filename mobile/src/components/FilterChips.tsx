import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';

interface Chip {
  id: string;
  label: string;
}

interface Props {
  chips: Chip[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  style?: ViewStyle;
}

export const FilterChips: React.FC<Props> = ({
  chips,
  selectedId,
  onSelect,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.container, style]}
    >
      {chips.map((chip) => {
        const isSelected = selectedId === chip.id;
        return (
          <TouchableOpacity
            key={chip.id}
            onPress={() => onSelect(isSelected ? null : chip.id)}
            activeOpacity={0.7}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected
                  ? colors.primary
                  : colors.surfaceVariant,
                borderColor: isSelected ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                {
                  color: isSelected ? colors.white : colors.textSecondary,
                },
              ]}
            >
              {chip.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    minHeight: 38,
    justifyContent: 'center',
  },
  label: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
});