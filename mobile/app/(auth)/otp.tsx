import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, useTheme, Snackbar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { useAuth } from '../../src/hooks/useAuth';
import { OTP_LENGTH, OTP_RESEND_TIMEOUT } from '../../src/utils/constants';

export default function OTPScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const params = useLocalSearchParams<{ phone?: string; email?: string }>();
  const { verifyOTP, sendOTP, isLoading } = useAuth();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [timer, setTimer] = useState(OTP_RESEND_TIMEOUT);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<TextInput[]>([]);

  const contact = params.phone || params.email || '';

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!canResend && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, canResend]);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== OTP_LENGTH) {
      setError('Please enter the complete OTP');
      return;
    }
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setError(null);
      await verifyOTP({ phone: params.phone, email: params.email, otp: otpString });
      router.replace('/(tabs)/home');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid OTP. Please try again.');
    }
  };

  const handleResend = async () => {
    try {
      setCanResend(false);
      setTimer(OTP_RESEND_TIMEOUT);
      setOtp(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
      await sendOTP({ phone: params.phone, email: params.email });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to resend OTP');
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.primarySurface }]}>
              <MaterialCommunityIcons name="cellphone-text" size={40} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Verify OTP</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Enter the verification code sent to{'\n'}
              <Text style={[styles.contact, { color: colors.textPrimary }]}>{contact}</Text>
            </Text>
          </View>

          <View style={styles.otpRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref!)}
                value={digit}
                onChangeText={(text) => handleOtpChange(text, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                style={[
                  styles.otpBox,
                  {
                    backgroundColor: colors.surfaceVariant,
                    borderColor: digit ? colors.primary : colors.border,
                    color: colors.textPrimary,
                  },
                ]}
                selectTextOnFocus
              />
            ))}
          </View>

          <Button
            mode="contained"
            onPress={handleVerify}
            loading={isLoading}
            disabled={isLoading || otp.join('').length !== OTP_LENGTH}
            contentStyle={styles.buttonContent}
            style={[styles.button, { backgroundColor: colors.primary }]}
            labelStyle={[styles.buttonLabel, { color: colors.white }]}
          >
            Verify
          </Button>

          <View style={styles.resendRow}>
            {canResend ? (
              <TouchableOpacity onPress={handleResend} style={styles.resendBtn}>
                <Text style={[styles.resendText, { color: colors.primary }]}>Resend OTP</Text>
              </TouchableOpacity>
            ) : (
              <Text style={[styles.timerText, { color: colors.textTertiary }]}>
                Resend in 0:{timer.toString().padStart(2, '0')}
              </Text>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar
        visible={!!error}
        onDismiss={() => setError(null)}
        duration={3000}
        style={{ backgroundColor: colors.error }}
      >
        {error}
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
    flexGrow: 1,
    paddingHorizontal: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  backBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  header: {
    alignItems: 'center',
    paddingTop: spacing.xxxxl,
    paddingBottom: spacing.xxxl,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.h1,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    lineHeight: 22,
  },
  contact: {
    fontFamily: 'Inter-Bold',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  otpBox: {
    width: 48,
    height: 56,
    borderRadius: radius.md,
    borderWidth: 1.5,
    textAlign: 'center',
    fontSize: fontSize.h2,
    fontFamily: 'Inter-Bold',
  },
  button: {
    borderRadius: radius.md,
    minHeight: 52,
  },
  buttonContent: {
    minHeight: 52,
  },
  buttonLabel: {
    fontSize: fontSize.bodyLarge,
    fontFamily: 'Inter-SemiBold',
  },
  resendRow: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  resendBtn: {
    minHeight: 44,
    justifyContent: 'center',
  },
  resendText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-SemiBold',
  },
  timerText: {
    fontSize: fontSize.body,
    fontFamily: 'Inter-Regular',
  },
});
