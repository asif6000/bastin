import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { Button } from '@/components/ui/button';
import { Pagination } from '@/components/shared/Pagination';
import { BookingCard } from '@/components/shared/BookingCard';
import { EmptyState } from '@/components/ui/empty-state';
import { CalendarDays, Search } from 'lucide-react';
import type { Booking } from '@/types';

const bookings: Booking[] = [];

const statuses = ['all', 'pending', 'confirmed', 'in_progress', 'completed', 'cancelled'] as const;
const ITEMS_PER_PAGE = 4;

export default function BookingHistoryPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<string>('all');
  const [page, setPage] = useState(1);
  const [dateRange, setDateRange] = useState<'all' | 'upcoming' | 'past' | 'this_month'>('all');

  const filtered = useMemo(() => {
    let result = [...bookings];
    if (status !== 'all') result = result.filter((b) => b.status === status);
    const now = new Date();
    if (dateRange === 'upcoming') result = result.filter((b) => new Date(b.scheduled_date) > now);
    else if (dateRange === 'past') result = result.filter((b) => new Date(b.scheduled_date) < now);
    else if (dateRange === 'this_month') {
      result = result.filter((b) => {
        const d = new Date(b.scheduled_date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
    }
    result.sort((a, b) => new Date(b.scheduled_date).getTime() - new Date(a.scheduled_date).getTime());
    return result;
  }, [status, dateRange]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const handleStatusChange = (s: string) => {
    setStatus(s);
    setPage(1);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Bookings</h1>
            <p className="text-sm text-secondary-400">{filtered.length} booking{filtered.length !== 1 && 's'}</p>
          </div>
          {/* Date Range Filter */}
          <div className="flex gap-1 rounded-xl bg-secondary-100 dark:bg-secondary-800 p-1">
            {(['all', 'upcoming', 'past', 'this_month'] as const).map((range) => (
              <button
                key={range}
                onClick={() => { setDateRange(range); setPage(1); }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  dateRange === range
                    ? 'bg-white dark:bg-dark-card text-secondary-900 dark:text-white shadow-sm'
                    : 'text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-300'
                }`}
              >
                {range === 'all' ? 'All' : range === 'this_month' ? 'This Month' : range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium capitalize transition-all ${
                status === s
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-200 dark:hover:bg-secondary-700'
              }`}
            >
              {s === 'all' ? 'All' : s.replace('_', ' ')}
              {status === s && filtered.length > 0 && (
                <span className="ml-2 text-xs bg-white/20 rounded-full px-1.5 py-0.5">{filtered.length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Booking List */}
        {paginated.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={status + dateRange + page}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {paginated.map((booking, i) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <BookingCard booking={booking} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <EmptyState
            icon={<CalendarDays className="h-8 w-8" />}
            title="No bookings found"
            description={
              status !== 'all' || dateRange !== 'all'
                ? 'No bookings match the current filters. Try adjusting your filters.'
                : 'You have not made any bookings yet. Browse our services to get started.'
            }
            action={
              <Button onClick={() => navigate('/services')} variant="primary" icon={<Search className="h-4 w-4" />}>
                Browse Services
              </Button>
            }
          />
        )}
      </div>
    </PageTransition>
  );
}
