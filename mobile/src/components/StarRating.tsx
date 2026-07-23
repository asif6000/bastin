import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing } from '../theme/spacing';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
  rating: number;
  size?: number;
  showValue?: boolean;
  style?: ViewStyle;
}

export const StarRating: React.FC<Props> = ({
  rating,
  size = 16,
  showValue = false,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <View style={[styles.container, style]}>
      {Array.from({ length: full }).map((_, i) => (
        <MaterialCommunityIcons
          key={`full-${i}`}
          name="star"
          size={size}
          color={colors.accent}
        />
      ))}
      {half && (
        <MaterialCommunityIcons
          name="star-half-full"
          size={size}
          color={colors.accent}
        />
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <MaterialCommunityIcons
          key={`empty-${i}`}
          name="star-outline"
          size={size}
          color={colors.textDisabled}
        />
      ))}
      {showValue && (
        <View style={styles.ratingText} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
  },
});