import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Clock, CheckCircle2, UserCheck, Wrench, CheckCheck } from 'lucide-react';
import type { BookingStatus } from '@/types';

interface TimelineStep {
  status: BookingStatus | 'accepted' | 'on_the_way' | 'arrived';
  label: string;
  date?: string;
  icon: React.ElementType;
}

const defaultSteps: TimelineStep[] = [
  { status: 'pending', label: 'Booking Placed', icon: Clock },
  { status: 'assigned', label: 'Staff Assigned', icon: UserCheck },
  { status: 'in_progress', label: 'Service Started', icon: Wrench },
  { status: 'completed', label: 'Completed', icon: CheckCheck },
];

interface BookingTimelineProps {
  currentStatus: BookingStatus;
  steps?: TimelineStep[];
  className?: string;
}

export function BookingTimeline({ currentStatus, steps = defaultSteps, className }: BookingTimelineProps) {
  const currentIndex = steps.findIndex((s) => s.status === currentStatus);

  return (
    <div className={cn('space-y-0', className)}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;
        const isLast = index === steps.length - 1;

        return (
          <div key={step.status} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                className={cn(
                  'absolute left-[17px] top-10 w-0.5',
                  isCompleted ? 'bg-primary-500' : 'bg-secondary-200 dark:bg-secondary-700'
                )}
              />
            )}
            <div className="relative shrink-0">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-2xl border-2 transition-all duration-300',
                  isCompleted
                    ? 'bg-primary-500 border-primary-500 text-white shadow-glow'
                    : 'bg-white dark:bg-dark-card border-secondary-300 dark:border-secondary-600 text-secondary-400'
                )}
              >
                {isCompleted && !isCurrent ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </motion.div>
              {isCurrent && (
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -inset-1 rounded-2xl border-2 border-primary-500/30"
                />
              )}
            </div>
            <div className="flex-1 pt-1.5">
              <p className={cn(
                'text-sm font-semibold',
                isCompleted ? 'text-secondary-900 dark:text-white' : 'text-secondary-400'
              )}>
                {step.label}
              </p>
              {step.date && (
                <p className="text-xs text-secondary-400 mt-0.5">{step.date}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
