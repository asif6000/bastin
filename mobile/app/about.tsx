import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';

const stats = [
  { label: 'Happy Customers', value: '10,000+', icon: 'emoticon-happy-outline' },
  { label: 'Services Done', value: '25,000+', icon: 'check-circle-outline' },
  { label: 'Professionals', value: '500+', icon: 'account-group-outline' },
  { label: 'Cities', value: '50+', icon: 'city-variant-outline' },
];

const values = [
  { icon: 'shield-check-outline', title: 'Trust & Safety', desc: 'Every professional is thoroughly verified.' },
  { icon: 'star-outline', title: 'Quality Guaranteed', desc: 'Not satisfied? We will make it right.' },
  { icon: 'heart-outline', title: 'Customer First', desc: 'Our support team is available 24/7.' },
  { icon: 'lightning-bolt-outline', title: 'Fast & Reliable', desc: 'Book in minutes, service same-day.' },
];

export default function AboutScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="About Us" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <MaterialCommunityIcons name="home-city-outline" size={40} color={colors.primary} />
          <Text style={[styles.title, { color: colors.textPrimary }]}>About HomeHero</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Your trusted platform for premium home services</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Our Story</Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            HomeHero was founded with a simple mission: to make quality home services accessible, reliable, and convenient for everyone.
            {'\n\n'}
            We have built a network of verified professionals who share our commitment to excellence. Today we offer AC repair, plumbing, electrical work, cleaning, painting, and more.
          </Text>
        </View>

        <View style={styles.statsRow}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <MaterialCommunityIcons name={stat.icon as any} size={24} color={colors.primary} />
              <Text style={[styles.statValue, { color: colors.textPrimary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Our Values</Text>
          {values.map((v, i) => (
            <View key={i} style={styles.valueRow}>
              <MaterialCommunityIcons name={v.icon as any} size={28} color={colors.primary} />
              <View style={styles.valueText}>
                <Text style={[styles.valueTitle, { color: colors.textPrimary }]}>{v.title}</Text>
                <Text style={[styles.valueDesc, { color: colors.textSecondary }]}>{v.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Our Mission</Text>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            To revolutionize home services by providing a seamless, transparent platform connecting homeowners with the best professionals.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xxxl },
  header: { alignItems: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  title: { fontSize: fontSize.h2, fontFamily: 'Inter-Bold', marginTop: spacing.md },
  subtitle: { fontSize: fontSize.bodySmall, fontFamily: 'Inter-Regular', marginTop: spacing.xs, textAlign: 'center' },
  card: { marginHorizontal: spacing.lg, borderRadius: radius.xl, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  cardTitle: { fontSize: fontSize.h4, fontFamily: 'Inter-SemiBold', marginBottom: spacing.sm },
  cardText: { fontSize: fontSize.body, fontFamily: 'Inter-Regular', lineHeight: 22 },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.lg, gap: spacing.md, marginBottom: spacing.lg },
  statCard: { width: '46%', borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, alignItems: 'center', gap: spacing.xs },
  statValue: { fontSize: fontSize.h3, fontFamily: 'Inter-Bold' },
  statLabel: { fontSize: fontSize.small, fontFamily: 'Inter-Regular', textAlign: 'center' },
  valueRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg, alignItems: 'center' },
  valueText: { flex: 1 },
  valueTitle: { fontSize: fontSize.subtitle, fontFamily: 'Inter-SemiBold' },
  valueDesc: { fontSize: fontSize.bodySmall, fontFamily: 'Inter-Regular', marginTop: 2 },
});
