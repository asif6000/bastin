import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatRelativeTime, getInitials } from '../utils/helpers';
import { StarRating } from './StarRating';
import type { Review } from '../types';

interface Props {
  review: Review;
  style?: ViewStyle;
}

export const ReviewCard: React.FC<Props> = ({ review, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <View style={[styles.card, { backgroundColor: colors.surfaceVariant }, style]}>
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: colors.primarySurface }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>
            {getInitials('User')}
          </Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: colors.textPrimary }]}>User</Text>
          <Text style={[styles.date, { color: colors.textTertiary }]}>
            {formatRelativeTime(review.createdAt)}
          </Text>
        </View>
        <StarRating rating={review.rating} size={14} />
      </View>
      {review.title && (
        <Text style={[styles.title, { color: colors.textPrimary }]}>{review.title}</Text>
      )}
      <Text style={[styles.comment, { color: colors.textSecondary }]} numberOfLines={4}>
        {review.comment}
      </Text>
      {review.images.length > 0 && (
        <View style={styles.imageRow}>
          {review.images.map((img, idx) => (
            <Image
              key={idx}
              source={{ uri: img }}
              style={[styles.reviewImage, { borderRadius: radius.sm }]}
              resizeMode="cover"
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  date: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
  },
  title: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
    marginTop: spacing.md,
  },
  comment: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  imageRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  reviewImage: {
    width: 80,
    height: 80,
  },
});