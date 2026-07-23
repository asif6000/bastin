import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  TextInput as RNTextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, TextInput, Button, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../src/utils/theme';
import { spacing, radius } from '../src/theme/spacing';
import { fontSize } from '../src/theme/typography';
import { Header } from '../src/components/Header';
import { SUPPORT_PHONE, SUPPORT_EMAIL } from '../src/utils/constants';

const faqs = [
  { q: 'How do I cancel a booking?', a: 'You can cancel a booking from the booking details page. Cancellations made 24 hours before the scheduled time are free.' },
  { q: 'What is the refund policy?', a: 'Full refund for cancellations made 24+ hours before service. 50% refund for cancellations made 12-24 hours before.' },
  { q: 'How do I reschedule?', a: 'Go to your booking, tap "Reschedule" and choose a new date/time slot.' },
  { q: 'Are there any hidden charges?', a: 'No, all prices are shown upfront. You will only pay the amount confirmed at booking.' },
  { q: 'How do I contact the technician?', a: 'Once a technician is assigned, you can call them from the booking tracking screen.' },
];

export default function SupportScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [snackbar, setSnackbar] = useState<string | null>(null);

  const handleCall = () => {
    Linking.openURL(`tel:${SUPPORT_PHONE}`);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleWhatsApp = () => {
    Linking.openURL(`https://wa.me/${SUPPORT_PHONE.replace(/[^0-9]/g, '')}`);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) {
      setSnackbar('Please fill in all fields');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSent(true);
    setSnackbar('Message sent! We will get back to you soon.');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Support" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.contactRow}>
            <TouchableOpacity
              style={[styles.contactBtn, { backgroundColor: colors.successSurface }]}
              onPress={handleWhatsApp}
            >
              <MaterialCommunityIcons name="whatsapp" size={24} color={colors.success} />
              <Text style={[styles.contactBtnLabel, { color: colors.success }]}>WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.contactBtn, { backgroundColor: colors.primarySurface }]}
              onPress={handleCall}
            >
              <MaterialCommunityIcons name="phone" size={24} color={colors.primary} />
              <Text style={[styles.contactBtnLabel, { color: colors.primary }]}>Call</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>FAQ</Text>
            {faqs.map((faq, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.faqItem, { borderBottomColor: colors.borderLight }]}
                onPress={() => setExpandedFaq(expandedFaq === i ? null : i)}
              >
                <View style={styles.faqQuestion}>
                  <Text style={[styles.faqQ, { color: colors.textPrimary }]}>{faq.q}</Text>
                  <MaterialCommunityIcons
                    name={expandedFaq === i ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={colors.textSecondary}
                  />
                </View>
                {expandedFaq === i && (
                  <Text style={[styles.faqA, { color: colors.textSecondary }]}>{faq.a}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Contact Us</Text>
            {sent ? (
              <View style={styles.sentContainer}>
                <MaterialCommunityIcons name="check-circle" size={48} color={colors.success} />
                <Text style={[styles.sentText, { color: colors.textPrimary }]}>Message Sent!</Text>
              </View>
            ) : (
              <View style={styles.form}>
                <TextInput
                  label="Subject"
                  mode="outlined"
                  value={subject}
                  onChangeText={setSubject}
                  style={styles.input}
                  outlineStyle={[styles.inputOutline, { borderColor: colors.border }]}
                  theme={{ roundness: radius.md }}
                />
                <TextInput
                  label="Message"
                  mode="outlined"
                  value={message}
                  onChangeText={setMessage}
                  multiline
                  numberOfLines={4}
                  style={styles.textArea}
                  outlineStyle={[styles.inputOutline, { borderColor: colors.border }]}
                  theme={{ roundness: radius.md }}
                />
                <Button
                  mode="contained"
                  onPress={handleSubmit}
                  style={[styles.submitBtn, { backgroundColor: colors.primary }]}
                  contentStyle={styles.submitContent}
                  labelStyle={{ color: colors.white, fontFamily: 'Inter-SemiBold' }}
                >
                  Send Message
                </Button>
              </View>
            )}
          </View>

          <View style={{ height: spacing.xxxl }} />
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar
        visible={!!snackbar}
        onDismiss={() => setSnackbar(null)}
        duration={3000}
      >
        {snackbar}
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  contactRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  contactBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  contactBtnLabel: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.md,
  },
  faqItem: {
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQ: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Medium',
    flex: 1,
  },
  faqA: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Regular',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  form: {
    gap: spacing.md,
  },
  input: {
    backgroundColor: 'transparent',
  },
  textArea: {
    backgroundColor: 'transparent',
    minHeight: 100,
  },
  inputOutline: {
    borderRadius: radius.md,
  },
  submitBtn: {
    borderRadius: radius.md,
    marginTop: spacing.sm,
  },
  submitContent: {
    minHeight: 48,
  },
  sentContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    gap: spacing.md,
  },
  sentText: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
});
