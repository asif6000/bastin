import { cn } from '@/lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Switch({ checked, onChange, disabled, label, size = 'md', className }: SwitchProps) {
  const sizes = {
    sm: { track: 'h-5 w-9', thumb: 'h-3.5 w-3.5', translate: 'translate-x-4' },
    md: { track: 'h-6 w-11', thumb: 'h-4 w-4', translate: 'translate-x-5' },
    lg: { track: 'h-7 w-12', thumb: 'h-5 w-5', translate: 'translate-x-5' },
  };

  const s = sizes[size];

  return (
    <label className={cn('flex items-center gap-3 cursor-pointer', disabled && 'opacity-50 cursor-not-allowed', className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex shrink-0 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2',
          s.track,
          checked ? 'bg-primary-500' : 'bg-secondary-200 dark:bg-secondary-700'
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 rounded-full bg-white shadow transition-transform duration-200',
            s.thumb,
            checked && s.translate
          )}
        />
      </button>
      {label && (
        <span className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
          {label}
        </span>
      )}
    </label>
  );
}