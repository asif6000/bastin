import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface AccordionItem {
  value: string;
  title: string;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

interface AccordionProps {
  items: AccordionItem[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  variant?: 'default' | 'separated';
}

export function Accordion({ items, value, onChange, className, variant = 'default' }: AccordionProps) {
  const [activeValue, setActiveValue] = useState<string>(value || '');

  const handleToggle = (itemValue: string) => {
    const next = activeValue === itemValue ? '' : itemValue;
    setActiveValue(next);
    onChange?.(next);
  };

  return (
    <div className={cn(
      variant === 'default' && 'divide-y divide-secondary-100 dark:divide-dark-border',
      variant === 'separated' && 'space-y-3',
      className
    )}>
      {items.map((item) => {
        const isActive = activeValue === item.value;
        return (
          <div
            key={item.value}
            className={cn(
              variant === 'separated' && 'rounded-2xl border border-secondary-200 dark:border-dark-border overflow-hidden',
              !isActive && variant === 'separated' && 'bg-white dark:bg-dark-card'
            )}
          >
            <button
              type="button"
              disabled={item.disabled}
              onClick={() => !item.disabled && handleToggle(item.value)}
              className={cn(
                'flex w-full items-center justify-between px-4 py-4 text-left transition-colors',
                !item.disabled && 'hover:bg-secondary-50 dark:hover:bg-secondary-800/50',
                isActive && 'font-semibold text-primary-600 dark:text-primary-400',
                item.disabled && 'opacity-50 cursor-not-allowed',
                variant === 'separated' && 'rounded-2xl'
              )}
            >
              <span className="flex items-center gap-3 text-sm">
                {item.icon}
                {item.title}
              </span>
              <motion.span
                animate={{ rotate: isActive ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-secondary-400"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 text-sm text-secondary-600 dark:text-secondary-400">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}