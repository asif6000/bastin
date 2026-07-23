import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Sun, Cloud, Moon } from 'lucide-react';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  value: string;
  onChange: (time: string) => void;
  className?: string;
}

const generateTimeSlots = (): { label: string; icon: React.ElementType; slots: TimeSlot[] }[] => {
  const morning: TimeSlot[] = [];
  const afternoon: TimeSlot[] = [];
  const evening: TimeSlot[] = [];

  for (let h = 8; h < 20; h++) {
    for (let m = 0; m < 60; m += 30) {
      const time = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
      const slot = { time, available: Math.random() > 0.2 };
      if (h < 12) morning.push(slot);
      else if (h < 17) afternoon.push(slot);
      else evening.push(slot);
    }
  }

  return [
    { label: 'Morning', icon: Sun, slots: morning },
    { label: 'Afternoon', icon: Cloud, slots: afternoon },
    { label: 'Evening', icon: Moon, slots: evening },
  ];
};

export function TimeSlotPicker({ slots: externalSlots, value, onChange, className }: TimeSlotPickerProps) {
  const sections = externalSlots?.length
    ? [
        { label: 'Morning', icon: Sun, slots: externalSlots.filter((s) => parseInt(s.time) < 12) },
        { label: 'Afternoon', icon: Cloud, slots: externalSlots.filter((s) => parseInt(s.time) >= 12 && parseInt(s.time) < 17) },
        { label: 'Evening', icon: Moon, slots: externalSlots.filter((s) => parseInt(s.time) >= 17) },
      ]
    : generateTimeSlots();

  return (
    <div className={cn('space-y-6', className)}>
      {sections.map((section, sectionIndex) => {
        const Icon = section.icon;
        if (section.slots.length === 0) return null;

        return (
          <div key={section.label}>
            <div className="flex items-center gap-2 mb-3">
              <Icon className="h-4 w-4 text-secondary-400" />
              <h4 className="text-sm font-semibold text-secondary-700 dark:text-secondary-300">
                {section.label}
              </h4>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {section.slots.map((slot, index) => (
                <motion.button
                  key={slot.time}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (sectionIndex * section.slots.length + index) * 0.01 }}
                  disabled={!slot.available}
                  onClick={() => slot.available && onChange(slot.time)}
                  className={cn(
                    'py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200',
                    value === slot.time
                      ? 'bg-primary-500 text-white shadow-soft'
                      : slot.available
                        ? 'bg-white dark:bg-dark-card border border-secondary-200 dark:border-dark-border text-secondary-700 dark:text-secondary-300 hover:border-primary-300 hover:shadow-soft'
                        : 'bg-secondary-50 dark:bg-secondary-800/50 text-secondary-300 dark:text-secondary-600 cursor-not-allowed line-through border border-secondary-100 dark:border-dark-border'
                  )}
                >
                  {slot.time}
                </motion.button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
