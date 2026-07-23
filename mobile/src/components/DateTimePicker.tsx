import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ViewStyle,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import { fontSize } from '../theme/typography';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  format,
  addDays,
  startOfWeek,
  isSameDay,
  isBefore,
  startOfToday,
} from 'date-fns';

interface TimeSlot {
  id: string;
  label: string;
  time: string;
  available: boolean;
}

interface Props {
  selectedDate: Date | null;
  selectedTime: string | null;
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
  timeSlots?: TimeSlot[];
  style?: ViewStyle;
}

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const periods = [
    { label: 'Morning', start: 8, end: 12, prefix: 'AM' },
    { label: 'Afternoon', start: 12, end: 17, prefix: 'PM' },
    { label: 'Evening', start: 17, end: 21, prefix: 'PM' },
  ];

  periods.forEach((period) => {
    for (let h = period.start; h < period.end; h++) {
      const display = h > 12 ? h - 12 : h;
      const time = `${h.toString().padStart(2, '0')}:00`;
      slots.push({
        id: time,
        label: `${display}:00 ${period.prefix}`,
        time,
        available: Math.random() > 0.2,
      });
      if (h < period.end - 1) {
        const timeHalf = `${h.toString().padStart(2, '0')}:30`;
        slots.push({
          id: timeHalf,
          label: `${display}:30 ${period.prefix}`,
          time: timeHalf,
          available: Math.random() > 0.2,
        });
      }
    }
  });
  return slots;
};

export const DateTimePicker: React.FC<Props> = ({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
  timeSlots,
  style,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;
  const today = startOfToday();
  const [weekStart, setWeekStart] = useState(startOfWeek(today, { weekStartsOn: 1 }));
  const slots = timeSlots || generateTimeSlots();

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const goBack = () => setWeekStart((prev) => addDays(prev, -7));
  const goForward = () => setWeekStart((prev) => addDays(prev, 7));

  const groupedSlots = (() => {
    const groups: { label: string; slots: TimeSlot[] }[] = [];
    const morning = slots.filter((s) => {
      const h = parseInt(s.time.split(':')[0], 10);
      return h >= 6 && h < 12;
    });
    const afternoon = slots.filter((s) => {
      const h = parseInt(s.time.split(':')[0], 10);
      return h >= 12 && h < 17;
    });
    const evening = slots.filter((s) => {
      const h = parseInt(s.time.split(':')[0], 10);
      return h >= 17 && h < 23;
    });
    if (morning.length) groups.push({ label: 'Morning', slots: morning });
    if (afternoon.length) groups.push({ label: 'Afternoon', slots: afternoon });
    if (evening.length) groups.push({ label: 'Evening', slots: evening });
    return groups;
  })();

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        Select Date
      </Text>
      <View style={styles.weekNavigator}>
        <TouchableOpacity onPress={goBack} style={styles.navBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <MaterialCommunityIcons name="chevron-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.weekLabel, { color: colors.textSecondary }]}>
          {format(weekStart, 'MMM d')} - {format(addDays(weekStart, 6), 'MMM d, yyyy')}
        </Text>
        <TouchableOpacity onPress={goForward} style={styles.navBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesRow}>
        {weekDays.map((date) => {
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const isPast = isBefore(date, today);
          const dayName = format(date, 'EEE');
          const dayNum = format(date, 'd');
          return (
            <TouchableOpacity
              key={date.toISOString()}
              onPress={() => !isPast && onDateSelect(date)}
              disabled={isPast}
              style={[
                styles.dateItem,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                  opacity: isPast ? 0.4 : 1,
                },
              ]}
            >
              <Text style={[styles.dayName, { color: isSelected ? colors.white : colors.textTertiary }]}>
                {dayName}
              </Text>
              <Text style={[styles.dayNum, { color: isSelected ? colors.white : colors.textPrimary }]}>
                {dayNum}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {selectedDate && (
        <>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginTop: spacing.xl }]}>
            Select Time
          </Text>
          {groupedSlots.map((group) => (
            <View key={group.label} style={styles.timeGroup}>
              <Text style={[styles.timeGroupLabel, { color: colors.textSecondary }]}>
                {group.label}
              </Text>
              <View style={styles.timeGrid}>
                {group.slots.map((slot) => {
                  const isSelected = selectedTime === slot.time;
                  return (
                    <TouchableOpacity
                      key={slot.id}
                      onPress={() => slot.available && onTimeSelect(slot.time)}
                      disabled={!slot.available}
                      style={[
                        styles.timeSlot,
                        {
                          backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                          borderColor: isSelected ? colors.primary : colors.border,
                          opacity: slot.available ? 1 : 0.4,
                        },
                      ]}
                    >
                      <Text style={[styles.timeSlotText, { color: isSelected ? colors.white : colors.textPrimary }]}>
                        {slot.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  sectionTitle: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
    marginBottom: spacing.md,
  },
  weekNavigator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  navBtn: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  weekLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
  datesRow: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  dateItem: {
    width: 52,
    height: 72,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    gap: 4,
  },
  dayName: {
    fontSize: fontSize.caption,
    fontFamily: 'Inter-Medium',
  },
  dayNum: {
    fontSize: fontSize.h4,
    fontFamily: 'Inter-Bold',
  },
  timeGroup: {
    marginBottom: spacing.md,
  },
  timeGroupLabel: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeSlot: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    minHeight: 44,
    justifyContent: 'center',
  },
  timeSlotText: {
    fontSize: fontSize.bodySmall,
    fontFamily: 'Inter-Medium',
  },
});
