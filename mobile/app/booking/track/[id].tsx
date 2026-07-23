import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../../../src/utils/theme';
import { spacing, radius } from '../../../src/theme/spacing';
import { fontSize } from '../../../src/theme/typography';
import { formatETA } from '../../../src/utils/helpers';
import { Header } from '../../../src/components/Header';
import { BookingTimeline } from '../../../src/components/BookingTimeline';
import type { TrackingStatus } from '../../../src/types';

const { width, height } = Dimensions.get('window');

export default function TrackingScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const trackingStatus: TrackingStatus = 'on_the_way';
  const eta = 15;
  const technician = {
    name: 'Ramesh Kumar',
    phone: '+91 98765 43210',
    rating: 4.8,
  };

  const handleCall = () => {
    Linking.openURL(`tel:${technician.phone}`);
  };

  const handleChat = () => {
    router.push(`/chat/${id}`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Live Tracking" />

      <View style={styles.mapPlaceholder}>
        <View style={[styles.mapContent, { backgroundColor: colors.surfaceVariant }]}>
          <MaterialCommunityIcons name="map-marker-radius" size={64} color={colors.primary} />
          <Text style={[styles.mapText, { color: colors.textSecondary }]}>
            Live Map View
          </Text>
          <Text style={[styles.mapSubtext, { color: colors.textTertiary }]}>
            Google Maps will render here
          </Text>
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
        <View style={styles.etaRow}>
          <View style={[styles.etaIcon, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="clock-outline" size={28} color={colors.primary} />
          </View>
          <View style={styles.etaInfo}>
            <Text style={[styles.etaLabel, { color: colors.textSecondary }]}>
              Estimated Arrival
            </Text>
            <Text style={[styles.etaValue, { color: colors.textPrimary }]}>
              {formatETA(eta)}
            </Text>
          </View>
        </View>

        <View style={styles.timelineWrapper}>
          <BookingTimeline
            currentStatus="in_progress"
            trackingStatus={trackingStatus}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: colors.borderLight }]} />

        <View style={styles.techRow}>
          <View style={[styles.techAvatar, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="account" size={32} color={colors.primary} />
          </View>
          <View style={styles.techInfo}>
            <Text style={[styles.techName, { color: colors.textPrimary }]}>
              {technician.name}
            </Text>
            <View style={styles.techRatingRow}>
              <MaterialCommunityIcons name="star" size={14} color={colors.accent} />
              <Text style={[styles.techRating, { color: colors.accent }]}>
                {technician.rating}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.callBtn, { backgroundColor: colors.successSurface }]}
            onPress={handleCall}
          >
            <MaterialCommunityIcons name="phone" size={24} color={colors.success} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.chatBtn, { backgroundColor: colors.primarySurface }]}
          onPress={handleChat}
        >
          <MaterialCommunityIcons name="chat-outline" size={20} color={colors.primary} />
          <Text style={[styles.chatBtnText, { color: colors.primary }]}>
            Chat with Technician
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapPlaceholder: {
    height: height * 0.35,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  mapContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  mapText: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  mapSubtext: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  infoCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
  },
  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  etaIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  etaInfo: {
    flex: 1,
    gap: 2,
  },
  etaLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  etaValue: {
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  timelineWrapper: {
    marginTop: spacing.sm,
  },
  divider: {
    height: 1,
  },
  techRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  techAvatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  techInfo: {
    flex: 1,
    gap: 4,
  },
  techName: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  techRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  techRating: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
  },
  callBtn: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  chatBtnText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
});
