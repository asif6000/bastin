import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: number;
  trendLabel?: string;
  subtitle?: string;
  className?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

const variantStyles = {
  default: '',
  primary: 'border-l-4 border-l-primary-500',
  success: 'border-l-4 border-l-success',
  warning: 'border-l-4 border-l-warning',
  danger: 'border-l-4 border-l-danger',
  info: 'border-l-4 border-l-info',
};

const iconBgColors = {
  default: 'bg-secondary-100 dark:bg-secondary-800',
  primary: 'bg-primary-50 dark:bg-primary-500/10',
  success: 'bg-success-light/20',
  warning: 'bg-warning-light/20',
  danger: 'bg-danger-light/20',
  info: 'bg-info-light/20',
};

const iconTextColors = {
  default: 'text-secondary-600',
  primary: 'text-primary-600',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
};

export function StatsCard({
  title,
  value,
  icon,
  trend,
  trendLabel,
  subtitle,
  className,
  variant = 'default',
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'rounded-3xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border p-6 shadow-soft hover:shadow-soft-lg transition-shadow',
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-secondary-500 dark:text-secondary-400">
            {title}
          </p>
          <p className="text-3xl font-bold text-secondary-900 dark:text-white tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-secondary-400">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl', iconBgColors[variant], iconTextColors[variant])}>
            {icon}
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className="mt-4 flex items-center gap-1.5">
          {trend >= 0 ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-danger" />
          )}
          <span
            className={cn(
              'text-sm font-semibold',
              trend >= 0 ? 'text-success' : 'text-danger'
            )}
          >
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
          {trendLabel && (
            <span className="text-xs text-secondary-400 ml-1">{trendLabel}</span>
          )}
        </div>
      )}
    </motion.div>
  );
}