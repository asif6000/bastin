import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Wrench, ArrowRight, Sparkles } from 'lucide-react';
import type { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const gradients = [
  'from-primary-500 to-accent-500',
  'from-warning to-danger',
  'from-accent-500 to-primary-500',
  'from-info to-primary-500',
  'from-danger to-warning',
  'from-accent-400 to-info',
];

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const gradient = gradients[index % gradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.03 }}
    >
      <Link
        to={`/services?category=${category.id}`}
        className="group relative flex flex-col items-center gap-3 p-6 rounded-3xl bg-white dark:bg-dark-card border border-secondary-100 dark:border-dark-border shadow-soft hover:shadow-soft-xl transition-all duration-500 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-secondary-50 dark:to-secondary-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className={cn(
          'relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br transition-all duration-500 group-hover:scale-110 group-hover:shadow-xl',
          gradient,
          'shadow-lg'
        )}>
          <Wrench className="h-7 w-7 text-white" />
        </div>
        <div className="relative text-center">
          <h3 className="font-semibold text-secondary-900 dark:text-white text-sm group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
            {category.name}
          </h3>
          {category.service_count !== undefined && (
            <p className="text-xs text-secondary-400 mt-0.5 flex items-center justify-center gap-1">
              <Sparkles className="h-3 w-3" />
              {category.service_count} services
            </p>
          )}
        </div>
        <div className="relative flex items-center gap-1 text-xs font-medium text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span>Explore</span>
          <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  );
}
