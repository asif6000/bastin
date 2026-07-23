import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { PageTransition } from '@/components/shared/PageTransition';
import { CategoryCard } from '@/components/shared/CategoryCard';
import { Grid3X3, Sparkles } from 'lucide-react';
import { servicesApi } from '@/api/services.api';
import type { Category } from '@/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

export default function CategoriesPage() {
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => servicesApi.getCategories({ limit: '20' }),
    staleTime: 5 * 60 * 1000,
  });

  const categories: Category[] = categoriesData?.data || [];

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-medium mb-3"
          >
            <Grid3X3 className="h-4 w-4" />
            <span>Categories</span>
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary-900 dark:text-white">Browse Categories</h1>
          <p className="text-sm text-secondary-400 mt-1">Explore our wide range of professional services</p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4"
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.id} variants={itemVariants}>
              <CategoryCard category={cat} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageTransition>
  );
}
