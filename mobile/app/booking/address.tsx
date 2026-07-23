import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { Header } from '../../src/components/Header';
import { AddressCard } from '../../src/components/AddressCard';
import { useCartStore } from '../../src/store/cartStore';
import { sampleAddresses } from '../../src/utils/dummyData';
import type { Address } from '../../src/types';

export default function AddressScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { selectedAddress, setAddress } = useCartStore();
  const [selectedId, setSelectedId] = useState<string | null>(
    selectedAddress?.id || null
  );

  const addresses = sampleAddresses as Address[];

  const handleSelect = (address: Address) => {
    setSelectedId(address.id);
    setAddress(address);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleNext = () => {
    if (!selectedId) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/booking/checkout');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Address" subtitle="Select delivery address" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {addresses.map((addr) => (
          <AddressCard
            key={addr.id}
            address={addr}
            selected={selectedId === addr.id}
            onPress={() => handleSelect(addr)}
            showActions
            style={styles.addressCard}
          />
        ))}

        <TouchableOpacity
          style={[styles.addBtn, { borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => {}}
        >
          <View style={[styles.addIcon, { backgroundColor: colors.primarySurface }]}>
            <MaterialCommunityIcons name="plus" size={24} color={colors.primary} />
          </View>
          <View style={styles.addInfo}>
            <Text style={[styles.addTitle, { color: colors.textPrimary }]}>Add New Address</Text>
            <Text style={[styles.addDesc, { color: colors.textSecondary }]}>
              Add a new service address
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Button
          mode="contained"
          onPress={handleNext}
          disabled={!selectedId}
          contentStyle={styles.btnContent}
          style={[styles.btn, { backgroundColor: colors.primary }]}
          labelStyle={[styles.btnLabel, { color: colors.white }]}
        >
          Next
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  addressCard: {
    marginBottom: spacing.md,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    gap: spacing.md,
  },
  addIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addInfo: {
    flex: 1,
    gap: 2,
  },
  addTitle: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  addDesc: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
  },
  bottomBar: {
    padding: spacing.lg,
    borderTopWidth: 1,
  },
  btn: {
    borderRadius: radius.md,
  },
  btnContent: {
    minHeight: 52,
  },
  btnLabel: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
});
