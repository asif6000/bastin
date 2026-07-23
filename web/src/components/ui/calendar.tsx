import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday } from 'date-fns';

interface CalendarProps {
  value?: Date;
  onChange?: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  className?: string;
}

export function Calendar({ value, onChange, minDate, maxDate, disabledDates = [], className }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(value ? startOfMonth(value) : startOfMonth(new Date()));

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 0 }),
    end: endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 0 }),
  });

  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const isDisabled = (day: Date) => {
    if (minDate && day < minDate) return true;
    if (maxDate && day > maxDate) return true;
    if (disabledDates.some((d) => isSameDay(d, day))) return true;
    return false;
  };

  return (
    <div className={cn('w-full max-w-xs mx-auto', className)}>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <h3 className="text-sm font-semibold text-secondary-800 dark:text-secondary-200">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          className="p-2 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-800 transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((d) => (
          <div key={d} className="text-center text-xs font-medium text-secondary-400 py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const selected = value && isSameDay(day, value);
          const today = isToday(day);
          const disabled = isDisabled(day);
          const outsideMonth = !isSameMonth(day, currentMonth);

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onChange?.(day)}
              className={cn(
                'h-10 w-full rounded-xl text-sm font-medium transition-all duration-200',
                'hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10',
                selected && 'bg-primary-500 text-white hover:bg-primary-600 hover:text-white',
                today && !selected && 'border-2 border-primary-500 text-primary-600 dark:text-primary-400',
                disabled && 'opacity-30 cursor-not-allowed',
                outsideMonth && 'text-secondary-300 dark:text-secondary-600',
                !outsideMonth && !selected && 'text-secondary-700 dark:text-secondary-300'
              )}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
}