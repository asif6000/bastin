import React from 'react';
import { View, StyleSheet, ViewStyle, Dimensions } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Props {
  variant?: 'text' | 'card' | 'circle' | 'banner' | 'list';
  width?: number | string;
  height?: number;
  style?: ViewStyle;
}

const SkeletonBlock: React.FC<{
  width: number | string;
  height: number;
  borderRadius: number;
  color: string;
  style?: ViewStyle;
}> = ({ width, height, borderRadius, color, style }) => (
  <View
    style={[
      {
        width: width as any,
        height,
        borderRadius,
        backgroundColor: color,
      },
      style,
    ]}
  />
);

export const LoadingSkeleton: React.FC<Props> = ({
  variant = 'text',
  width,
  height = 16,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const skeletonColor = theme.colors.skeleton;

  switch (variant) {
    case 'text':
      return (
        <View style={[styles.textContainer, style]}>
          <SkeletonBlock
            width={width || '80%'}
            height={14}
            borderRadius={radius.sm}
            color={skeletonColor}
          />
          <SkeletonBlock
            width={width || '60%'}
            height={14}
            borderRadius={radius.sm}
            color={skeletonColor}
          />
          <SkeletonBlock
            width={width || '90%'}
            height={14}
            borderRadius={radius.sm}
            color={skeletonColor}
          />
        </View>
      );

    case 'card':
      return (
        <View style={[styles.card, { backgroundColor: theme.colors.card }, style]}>
          <SkeletonBlock
            width="100%"
            height={160}
            borderRadius={radius.md}
            color={skeletonColor}
          />
          <View style={styles.cardContent}>
            <SkeletonBlock
              width="70%"
              height={18}
              borderRadius={radius.sm}
              color={skeletonColor}
            />
            <SkeletonBlock
              width="40%"
              height={14}
              borderRadius={radius.sm}
              color={skeletonColor}
            />
          </View>
        </View>
      );

    case 'circle':
      return (
        <SkeletonBlock
          width={width || 64}
          height={width || 64}
          borderRadius={radius.full}
          color={skeletonColor}
          style={style}
        />
      );

    case 'banner':
      return (
        <SkeletonBlock
          width={width || SCREEN_WIDTH - spacing.lg * 2}
          height={height || 180}
          borderRadius={radius.lg}
          color={skeletonColor}
          style={[{ alignSelf: 'stretch', marginHorizontal: spacing.lg }, style]}
        />
      );

    case 'list':
      return (
        <View style={[styles.listItem, style]}>
          <SkeletonBlock
            width={52}
            height={52}
            borderRadius={radius.md}
            color={skeletonColor}
          />
          <View style={styles.listContent}>
            <SkeletonBlock
              width="70%"
              height={16}
              borderRadius={radius.sm}
              color={skeletonColor}
            />
            <SkeletonBlock
              width="50%"
              height={13}
              borderRadius={radius.sm}
              color={skeletonColor}
            />
          </View>
          <SkeletonBlock
            width={60}
            height={26}
            borderRadius={radius.sm}
            color={skeletonColor}
          />
        </View>
      );

    default:
      return (
        <SkeletonBlock
          width={width || 100}
          height={height}
          borderRadius={radius.sm}
          color={skeletonColor}
          style={style}
        />
      );
  }
};

const styles = StyleSheet.create({
  textContainer: {
    gap: spacing.sm,
    padding: spacing.lg,
  },
  card: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  cardContent: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  listContent: {
    flex: 1,
    gap: spacing.xs,
  },
});