import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Clipboard,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { CouponCard } from '../src/components/CouponCard';
import { EmptyState } from '../src/components/EmptyState';
import { coupons } from '../src/utils/dummyData';
import type { Coupon } from '../src/types';

export default function CouponsScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [snackbarMsg, setSnackbarMsg] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    Clipboard.setString(code);
    setCopied(code);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSnackbarMsg(`Code ${code} copied!`);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleApply = (code: string) => {
    setAppliedCode(code === appliedCode ? null : code);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSnackbarMsg(code === appliedCode ? 'Coupon removed' : `Coupon ${code} applied!`);
  };

  const renderItem = ({ item }: { item: Coupon }) => (
    <View style={styles.cardWrapper}>
      <CouponCard
        coupon={item}
        applied={appliedCode === item.code}
        onApply={() => handleApply(item.code)}
      />
      <TouchableOpacity
        style={[styles.copyBtn, { borderColor: colors.border }]}
        onPress={() => handleCopyCode(item.code)}
      >
        <MaterialCommunityIcons
          name={copied === item.code ? 'check' : 'content-copy'}
          size={18}
          color={copied === item.code ? colors.success : colors.textSecondary}
        />
        <Text
          style={[
            styles.copyText,
            { color: copied === item.code ? colors.success : colors.textSecondary },
          ]}
        >
          {copied === item.code ? 'Copied' : 'Copy'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Coupons" />
      <FlatList
        data={coupons}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="ticket-outline"
            title="No coupons"
            message="You don't have any coupons yet"
          />
        }
      />
      <Snackbar
        visible={!!snackbarMsg}
        onDismiss={() => setSnackbarMsg(null)}
        duration={2000}
      >
        {snackbarMsg}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardWrapper: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  copyBtn: {
    width: 60,
    height: 60,
    borderRadius: radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },
  copyText: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Medium',
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
});
