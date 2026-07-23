import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ServiceCard } from '@/components/shared/ServiceCard';
import { PageTransition } from '@/components/shared/PageTransition';
import { Pagination } from '@/components/shared/Pagination';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Search, SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { servicesApi } from '@/api/services.api';
import type { Service, Category } from '@/types';

const ITEMS_PER_PAGE = 8;

const sortMap: Record<string, { sortBy: string; sortOrder: string }> = {
  popular: { sortBy: 'bookingCount', sortOrder: 'desc' },
  price_asc: { sortBy: 'price', sortOrder: 'asc' },
  price_desc: { sortBy: 'price', sortOrder: 'desc' },
  rating: { sortBy: 'rating', sortOrder: 'desc' },
  duration: { sortBy: 'duration', sortOrder: 'asc' },
};

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  const sort = sortMap[sortBy] || sortMap.popular;

  const queryParams: Record<string, string> = {
    limit: String(ITEMS_PER_PAGE),
    page: String(page),
    sortBy: sort.sortBy,
    sortOrder: sort.sortOrder,
  };
  if (activeCategory !== 'all') queryParams.category = activeCategory;
  if (search.trim()) queryParams.search = search.trim();

  const { data: servicesData, isLoading } = useQuery({
    queryKey: ['services', queryParams],
    queryFn: () => servicesApi.getServices(queryParams),
    staleTime: 60 * 1000,
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => servicesApi.getCategories({ limit: '20' }),
    staleTime: 5 * 60 * 1000,
  });

  const services: Service[] = servicesData?.data || [];
  const totalPages = servicesData?.total_pages || 1;
  const categories: Category[] = categoriesData?.data || [];

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setPage(1);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const handleSearch = (val: string) => {
    setSearch(val);
    setPage(1);
    if (val) {
      searchParams.set('search', val);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Our Services</h1>
            <p className="text-sm text-secondary-400">
              {servicesData?.total || 0} service{(servicesData?.total || 0) !== 1 && 's'} available
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search services..."
                className="w-56 rounded-xl border border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card py-2 pl-9 pr-8 text-sm text-secondary-900 dark:text-white placeholder:text-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 transition-all"
              />
              {search && (
                <button onClick={() => handleSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 hover:text-secondary-600">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex rounded-xl border border-secondary-200 dark:border-dark-border overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 transition-colors ${viewMode === 'grid' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600' : 'text-secondary-400 hover:text-secondary-600'}`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 transition-colors ${viewMode === 'list' ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600' : 'text-secondary-400 hover:text-secondary-600'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none rounded-xl border border-secondary-200 dark:border-dark-border bg-white dark:bg-dark-card py-2 pl-3 pr-8 text-sm text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 cursor-pointer"
              >
                <option value="popular">Most Popular</option>
                <option value="price_asc">Lowest Price</option>
                <option value="price_desc">Highest Price</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Shortest Duration</option>
              </select>
              <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-200 dark:hover:bg-secondary-700'
            }`}
          >
            All Services
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-200 dark:hover:bg-secondary-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {services.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={viewMode + activeCategory + page + sortBy}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-4'
                }
              >
                {services.map((service, i) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.3 }}
                  >
                    <ServiceCard service={service} index={i} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <EmptyState
            icon={<Search className="h-8 w-8" />}
            title="No services found"
            description={
              search
                ? `No services match "${search}". Try a different search term.`
                : 'No services available in this category.'
            }
            action={
              (search || activeCategory !== 'all') ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => { handleSearch(''); setActiveCategory('all'); setPage(1); }}
                >
                  Clear all filters
                </Button>
              ) : undefined
            }
          />
        )}
      </div>
    </PageTransition>
  );
}
