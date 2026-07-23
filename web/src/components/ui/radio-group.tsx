import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  error?: string;
  className?: string;
  direction?: 'horizontal' | 'vertical';
}

const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ options, value, onChange, name, error, className, direction = 'vertical' }, ref) => {
    return (
      <div ref={ref} className={cn('space-y-3', direction === 'horizontal' && 'flex gap-4 space-y-0', className)}>
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-all',
              value === option.value
                ? 'border-primary-500 bg-primary-50/50 dark:border-primary-400 dark:bg-primary-500/10'
                : 'border-secondary-200 hover:border-primary-300 dark:border-secondary-700 dark:hover:border-primary-600'
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange?.(e.target.value)}
              className="mt-0.5 h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-secondary-300 bg-white transition-all checked:border-primary-500 checked:bg-primary-500 checked:shadow-[inset_0_0_0_4px_white] dark:border-secondary-600 dark:bg-dark-card dark:checked:shadow-[inset_0_0_0_4px_#0F172A]"
            />
            <div>
              <span className="text-sm font-medium text-secondary-800 dark:text-secondary-200">
                {option.label}
              </span>
              {option.description && (
                <p className="mt-0.5 text-xs text-secondary-400">{option.description}</p>
              )}
            </div>
          </label>
        ))}
        {error && <p className="text-xs text-danger">{error}</p>}
      </div>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
export { RadioGroup };
export type { RadioOption };