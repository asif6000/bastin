import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Avatar } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'relative p-6 rounded-3xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-lg transition-all duration-300',
        className
      )}
    >
      <div className="absolute -top-3 -right-3 text-primary-100 dark:text-primary-500/10">
        <Quote className="h-12 w-12" />
      </div>

      <div className="flex items-start gap-4 mb-4">
        <div className="relative">
          <Avatar name={review.customer?.name} size="md" />
          <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-accent-500 flex items-center justify-center">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-semibold text-sm text-secondary-900 dark:text-white truncate">
              {review.customer?.name || 'Anonymous'}
            </h4>
            <span className="text-xs text-secondary-400 shrink-0">
              {new Date(review.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'h-3.5 w-3.5 transition-all duration-200',
                  star <= review.rating
                    ? 'text-warning fill-warning drop-shadow-sm'
                    : 'text-secondary-200 dark:text-secondary-700'
                )}
              />
            ))}
            <span className="text-xs text-secondary-400 ml-1 font-medium">{review.rating}.0</span>
          </div>
        </div>
      </div>

      {review.comment && (
        <p className="text-sm text-secondary-600 dark:text-secondary-400 leading-relaxed italic">
          &ldquo;{review.comment}&rdquo;
        </p>
      )}

      <div className="mt-4 pt-3 border-t border-secondary-100 dark:border-dark-border">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
          <span className="text-[10px] text-secondary-400 uppercase tracking-wider font-medium">Verified Review</span>
        </div>
      </div>
    </motion.div>
  );
}
