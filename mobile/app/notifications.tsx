import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../src/utils/theme';
import { spacing } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { NotificationItem } from '../src/components/NotificationItem';
import { EmptyState } from '../src/components/EmptyState';
import { sampleNotifications } from '../src/utils/dummyData';
import type { NotificationItem as NotifItem } from '../src/types';

export default function NotificationsScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [notifications, setNotifications] = useState(sampleNotifications);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handlePress = (item: NotifItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );
    if (item.data?.bookingId) {
      router.push(`/booking/${item.data.bookingId}`);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const renderItem = ({ item }: { item: NotifItem }) => (
    <NotificationItem item={item} onPress={() => handlePress(item)} />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        showBack
        title="Notifications"
        rightAction={
          unreadCount > 0
            ? { icon: 'check-all', onPress: markAllRead }
            : undefined
        }
      />
      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
        ListEmptyComponent={
          <EmptyState
            icon="bell-off-outline"
            title="No notifications"
            message="You're all caught up!"
          />
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
});
