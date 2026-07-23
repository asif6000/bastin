import { cn } from '@/lib/utils';
import { CheckCircle2, Circle, Clock, AlertCircle, XCircle, Truck, Play, ArrowRight } from 'lucide-react';

interface TimelineStep {
  id: string;
  title: string;
  description?: string;
  timestamp?: string | Date;
  status: 'completed' | 'current' | 'pending' | 'cancelled';
  icon?: React.ReactNode;
}

interface TimelineProps {
  steps: TimelineStep[];
  className?: string;
}

const statusIcons = {
  completed: CheckCircle2,
  current: Clock,
  pending: Circle,
  cancelled: XCircle,
};

const statusColors = {
  completed: 'text-accent bg-accent-50 dark:bg-accent-500/10 border-accent',
  current: 'text-primary bg-primary-50 dark:bg-primary-500/10 border-primary',
  pending: 'text-secondary-300 bg-secondary-50 dark:bg-secondary-800 border-secondary-300',
  cancelled: 'text-danger bg-danger-light/10 dark:bg-danger-500/10 border-danger',
};

export function Timeline({ steps, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {steps.map((step, index) => {
        const Icon = statusIcons[step.status];
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white dark:bg-dark-card',
                  statusColors[step.status]
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              {!isLast && (
                <div
                  className={cn(
                    'w-0.5 h-full min-h-[2rem] -mt-1 -mb-1',
                    step.status === 'completed' ? 'bg-accent' : 'bg-secondary-200 dark:bg-secondary-700'
                  )}
                />
              )}
            </div>
            <div className={cn('pb-8', isLast && 'pb-0')}>
              <p
                className={cn(
                  'text-sm font-semibold',
                  step.status === 'current' ? 'text-primary dark:text-primary-400' : 'text-secondary-700 dark:text-secondary-300',
                  step.status === 'cancelled' && 'text-danger'
                )}
              >
                {step.title}
              </p>
              {step.description && (
                <p className="mt-0.5 text-xs text-secondary-500 dark:text-secondary-400">
                  {step.description}
                </p>
              )}
              {step.timestamp && (
                <p className="mt-1 text-[11px] text-secondary-400">
                  {typeof step.timestamp === 'string'
                    ? step.timestamp
                    : step.timestamp.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}