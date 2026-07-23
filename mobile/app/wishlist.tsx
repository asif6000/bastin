import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { ServiceCard } from '../src/components/ServiceCard';
import { EmptyState } from '../src/components/EmptyState';
import { services } from '../src/utils/dummyData';
import type { Service } from '../src/types';

export default function WishlistScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [wishlist, setWishlist] = useState(services.slice(0, 4));

  const removeFromWishlist = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setWishlist((prev) => prev.filter((s) => s.id !== id));
  };

  const handleLongPress = (id: string) => {
    Alert.alert('Remove', 'Remove from wishlist?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeFromWishlist(id) },
    ]);
  };

  const renderItem = ({ item }: { item: Service }) => (
    <View style={styles.cardWrapper}>
      <ServiceCard
        service={item}
        variant="vertical"
        onPress={() => router.push(`/service/${item.id}`)}
      />
      <TouchableOpacity
        style={[styles.removeBtn, { backgroundColor: colors.errorSurface }]}
        onPress={() => handleLongPress(item.id)}
      >
        <MaterialCommunityIcons name="heart-broken" size={18} color={colors.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Wishlist" />
      <FlatList
        data={wishlist}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Wishlist is empty"
            message="Save your favorite services here"
            actionLabel="Browse Services"
            onAction={() => router.push('/(tabs)/services')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  columnWrapper: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  listContent: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  cardWrapper: {
    width: '48%',
    position: 'relative',
    marginBottom: spacing.md,
  },
  removeBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 32,
    height: 32,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
});
