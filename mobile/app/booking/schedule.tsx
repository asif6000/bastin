import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, Button } from 'react-native-paper';
import { format } from 'date-fns';
import * as Haptics from 'expo-haptics';
import { AppTheme } from '../../src/utils/theme';
import { spacing, radius } from '../../src/theme/spacing';
import { fontSize } from '../../src/theme/typography';
import { Header } from '../../src/components/Header';
import { DateTimePicker } from '../../src/components/DateTimePicker';
import { useCartStore } from '../../src/store/cartStore';

export default function ScheduleScreen() {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const router = useRouter();
  const { scheduledDate, scheduledTime, setSchedule } = useCartStore();
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    scheduledDate ? new Date(scheduledDate) : null
  );
  const [selectedTime, setSelectedTime] = useState<string | null>(scheduledTime);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleNext = () => {
    if (!selectedDate || !selectedTime) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSchedule(format(selectedDate, 'yyyy-MM-dd'), selectedTime);
    router.push('/booking/address');
  };

  const isValid = selectedDate && selectedTime;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header showBack title="Schedule" subtitle="Choose date & time" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <DateTimePicker
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          onDateSelect={handleDateSelect}
          onTimeSelect={handleTimeSelect}
          style={styles.picker}
        />
      </ScrollView>
      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <Button
          mode="contained"
          onPress={handleNext}
          disabled={!isValid}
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
  picker: {},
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
