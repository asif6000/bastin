import { cn } from '@/lib/utils';
import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface TabsProps {
  tabs: { value: string; label: string; icon?: ReactNode; count?: number; disabled?: boolean }[];
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
  variant?: 'pills' | 'underline' | 'segment';
}

export function Tabs({ tabs, value, onChange, children, className, variant = 'pills' }: TabsProps) {
  const variantStyles = {
    pills: 'bg-secondary-100 dark:bg-secondary-800 p-1 rounded-2xl',
    underline: 'border-b border-secondary-200 dark:border-dark-border gap-0',
    segment: 'bg-white dark:bg-dark-card border border-secondary-200 dark:border-dark-border rounded-2xl p-1',
  };

  const tabStyles = {
    pills: (active: boolean) =>
      cn(
        'relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200',
        active ? 'bg-white dark:bg-secondary-700 text-secondary-900 dark:text-white shadow-soft' : 'text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300'
      ),
    underline: (active: boolean) =>
      cn(
        'relative px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px',
        active ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300'
      ),
    segment: (active: boolean) =>
      cn(
        'relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200',
        active ? 'bg-primary-500 text-white shadow-soft' : 'text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300'
      ),
  };

  return (
    <div className={className}>
      <div className={cn('flex', variant === 'underline' ? '' : 'gap-2', variantStyles[variant])}>
        {tabs.map((tab) => (
          <button
            key={tab.value}
            disabled={tab.disabled}
            onClick={() => !tab.disabled && onChange(tab.value)}
            className={tabStyles[variant](value === tab.value)}
          >
            <span className="flex items-center gap-2">
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    'text-xs px-1.5 py-0.5 rounded-full',
                    value === tab.value
                      ? 'bg-white/20 text-white'
                      : 'bg-secondary-200 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}