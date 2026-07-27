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

export default function PrivacyScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Privacy Policy" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <MaterialCommunityIcons name="shield-check-outline" size={40} color={colors.primary} />
          <Text style={[styles.title, { color: colors.textPrimary }]}>Privacy Policy</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Last updated: January 2025</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Section title="1. Information We Collect" colors={colors}>
            We collect information you provide directly, including your name, email, phone number, and billing address. We also automatically collect IP address, browser type, and usage data.
          </Section>
          <Section title="2. How We Use Your Information" colors={colors}>
            We use your data to process bookings, communicate with you, improve our services, send promotional offers (with consent), and comply with legal obligations.
          </Section>
          <Section title="3. Information Sharing" colors={colors}>
            We do not sell your personal information. We share data with service providers to fulfill bookings, payment processors, and law enforcement when required by law.
          </Section>
          <Section title="4. Data Security" colors={colors}>
            We implement SSL encryption, secure storage, and regular security audits. However, no internet transmission is 100% secure.
          </Section>
          <Section title="5. Your Rights" colors={colors}>
            You may access, correct, or delete your data at any time. Opt out of marketing communications by contacting privacy@homehero.com.
          </Section>
          <Section title="6. Cookies" colors={colors}>
            We use cookies to enhance your experience and analyze usage. You can control cookie preferences through your browser settings.
          </Section>
          <Section title="7. Third-Party Services" colors={colors}>
            Our platform may contain links to third-party websites. We are not responsible for their privacy practices.
          </Section>
          <Section title="8. Changes to This Policy" colors={colors}>
            We may update this policy and will notify you of material changes by posting the updated version here.
          </Section>
          <Section title="9. Contact Us" colors={colors}>
            For questions about this policy, contact us at privacy@homehero.com.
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
