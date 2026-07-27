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

export default function TermsScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Terms & Conditions" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <MaterialCommunityIcons name="file-document-outline" size={40} color={colors.primary} />
          <Text style={[styles.title, { color: colors.textPrimary }]}>Terms & Conditions</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Last updated: January 2025</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Section title="1. Acceptance of Terms" colors={colors}>
            By accessing or using HomeHero&apos;s platform, you agree to be bound by these Terms & Conditions. If you do not agree with any part, you must not use our services.
          </Section>
          <Section title="2. Services Description" colors={colors}>
            HomeHero connects customers with verified service professionals for home services including but not limited to AC repair, plumbing, electrical work, cleaning, and painting.
          </Section>
          <Section title="3. User Responsibilities" colors={colors}>
            Provide accurate information, maintain account confidentiality, use the platform in compliance with applicable laws, and communicate respectfully with service professionals.
          </Section>
          <Section title="4. Booking & Cancellation" colors={colors}>
            Bookings are confirmed upon payment. Cancellations made 24+ hours before service qualify for a full refund. Cancellations after 24 hours may incur a fee.
          </Section>
          <Section title="5. Payments & Pricing" colors={colors}>
            All prices include applicable taxes unless stated otherwise. Payment methods include card, UPI, net banking, wallet, and cash on delivery.
          </Section>
          <Section title="6. Limitation of Liability" colors={colors}>
            HomeHero acts as an intermediary platform. We are not liable for damages arising from services provided by third-party professionals.
          </Section>
          <Section title="7. Intellectual Property" colors={colors}>
            All content and trademarks on this platform are the property of HomeHero and are protected by intellectual property laws.
          </Section>
          <Section title="8. Modifications" colors={colors}>
            We reserve the right to modify these terms at any time. Continued use after changes constitutes acceptance of the new terms.
          </Section>
          <Section title="9. Contact" colors={colors}>
            For questions about these terms, please contact us at legal@homehero.com.
          </Section>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children, colors }: { title: string; children: React.ReactNode; colors: any }) {
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>{title}</Text>
      <Text style={[styles.sectionText, { color: colors.textSecondary }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xxxl },
  header: { alignItems: 'center', paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  title: { fontSize: fontSize.h2, fontFamily: 'Inter-Bold', marginTop: spacing.md },
  subtitle: { fontSize: fontSize.bodySmall, fontFamily: 'Inter-Regular', marginTop: spacing.xs },
  card: { marginHorizontal: spacing.lg, borderRadius: radius.xl, borderWidth: 1, padding: spacing.lg },
  section: { marginBottom: spacing.xl },
  sectionTitle: { fontSize: fontSize.h4, fontFamily: 'Inter-SemiBold', marginBottom: spacing.sm },
  sectionText: { fontSize: fontSize.body, fontFamily: 'Inter-Regular', lineHeight: 22 },
});
