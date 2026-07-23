import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { formatRelativeTime } from '../utils/helpers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NotificationItem as NotifItem, NotificationType } from '../types';

interface Props {
  item: NotifItem;
  onPress?: () => void;
  style?: ViewStyle;
}

const notifConfig: Record<NotificationType, { icon: string; color: string }> = {
  booking_confirmed: { icon: 'check-circle', color: '#10B981' },
  booking_reminder: { icon: 'clock-outline', color: '#F59E0B' },
  technician_assigned: { icon: 'account-check', color: '#3B82F6' },
  technician_on_the_way: { icon: 'truck-fast', color: '#0EA5E9' },
  service_completed: { icon: 'star', color: '#8B5CF6' },
  payment_received: { icon: 'cash-check', color: '#10B981' },
  promo_offer: { icon: 'tag', color: '#F59E0B' },
  system: { icon: 'information', color: '#64748B' },
  review_request: { icon: 'star-outline', color: '#F59E0B' },
};

export const NotificationItem: React.FC<Props> = ({ item, onPress, style }) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const config = notifConfig[item.type] || notifConfig.system;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        {
          backgroundColor: item.isRead ? colors.background : `${colors.primary}08`,
        },
        style,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: `${config.color}15` }]}>
        <MaterialCommunityIcons name={config.icon as any} size={22} color={config.color} />
      </View>
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
            {item.title}
          </Text>
          {!item.isRead && (
            <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
          )}
        </View>
        <Text style={[styles.body, { color: colors.textSecondary }]} numberOfLines={2}>
          {item.body}
        </Text>
        <Text style={[styles.time, { color: colors.textTertiary }]}>
          {formatRelativeTime(item.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: spacing.lg,
    gap: spacing.md,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  body: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    lineHeight: 20,
  },
  time: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Regular',
    marginTop: spacing.xs,
  },
});