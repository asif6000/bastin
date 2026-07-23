import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';
import { useState } from 'react';

interface RatingProps {
  value: number;
  onChange?: (value: number) => void;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
  showValue?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
};

export function Rating({
  value = 0,
  onChange,
  max = 5,
  size = 'md',
  readOnly = false,
  showValue = false,
  className,
}: RatingProps) {
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: max }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= (hoverValue || value);
        const halfFilled = !filled && starValue - 0.5 <= value;

        return (
          <button
            key={i}
            type="button"
            disabled={readOnly}
            onClick={() => onChange?.(starValue)}
            onMouseEnter={() => !readOnly && setHoverValue(starValue)}
            onMouseLeave={() => !readOnly && setHoverValue(0)}
            className={cn(
              'transition-all duration-150',
              !readOnly && 'cursor-pointer hover:scale-110'
            )}
          >
            <Star
              className={cn(
                sizeClasses[size],
                'transition-colors',
                filled
                  ? 'fill-warning text-warning'
                  : halfFilled
                  ? 'fill-warning/50 text-warning'
                  : 'fill-transparent text-secondary-300 dark:text-secondary-600'
              )}
            />
          </button>
        );
      })}
      {showValue && (
        <span className="ml-2 text-sm font-semibold text-secondary-700 dark:text-secondary-300">
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}