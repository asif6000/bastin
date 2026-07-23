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
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { BookingCard } from '../../src/components/BookingCard';
import { EmptyState } from '../../src/components/EmptyState';
import { sampleBookings } from '../../src/utils/dummyData';
import type { Booking, BookingStatus } from '../../src/types';

const tabs = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past' },
  { id: 'cancelled', label: 'Cancelled' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const filterByTab = (bookings: Booking[], tab: TabId): Booking[] => {
  switch (tab) {
    case 'upcoming':
      return bookings.filter((b) => b.status !== 'completed' && b.status !== 'cancelled');
    case 'past':
      return bookings.filter((b) => b.status === 'completed');
    case 'cancelled':
      return bookings.filter((b) => b.status === 'cancelled');
    default:
      return bookings;
  }
};

export default function BookingsScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>('upcoming');
  const [refreshing, setRefreshing] = useState(false);

  const bookings = sampleBookings as Booking[];
  const filteredBookings = filterByTab(bookings, activeTab);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const renderItem = ({ item }: { item: Booking }) => (
    <BookingCard
      booking={item}
      onPress={() => router.push(`/booking/${item.id}`)}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>My Bookings</Text>

      <View style={styles.tabRow}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActiveTab(tab.id)}
            style={[
              styles.tab,
              {
                backgroundColor:
                  activeTab === tab.id ? colors.primary : 'transparent',
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: activeTab === tab.id ? colors.white : colors.textSecondary,
                },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredBookings.length === 0 ? (
        <EmptyState
          icon="calendar-blank-outline"
          title="No bookings yet"
          message={activeTab === 'upcoming' ? 'Your upcoming bookings will appear here' : `No ${activeTab} bookings`}
          actionLabel={activeTab === 'upcoming' ? 'Book a Service' : undefined}
          onAction={activeTab === 'upcoming' ? () => router.push('/(tabs)/services') : undefined}
        />
      ) : (
        <FlatList
          data={filteredBookings}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  tabRow: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: 'transparent',
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    alignItems: 'center',
    minHeight: 40,
    justifyContent: 'center',
  },
  tabText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxxl,
  },
});
