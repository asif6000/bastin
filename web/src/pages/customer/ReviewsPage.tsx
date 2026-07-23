import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '@/components/shared/PageTransition';
import { Pagination } from '@/components/shared/Pagination';
import { ReviewCard } from '@/components/shared/ReviewCard';
import { StarRating } from '@/components/shared/StarRating';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Dialog } from '@/components/ui/dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Star, Plus, Star as StarIcon, Camera, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import type { Review } from '@/types';

const initialReviews: Review[] = [
  { id: 'r1', booking_id: 'b1', customer_id: 'c1', rating: 5, comment: 'Excellent service! The technician was very professional and completed the work quickly.', created_at: '2024-01-15', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' } },
  { id: 'r2', booking_id: 'b2', customer_id: 'c1', rating: 4, comment: 'Good service, arrived on time.', created_at: '2024-01-10', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' } },
  { id: 'r3', booking_id: 'b3', customer_id: 'c1', rating: 5, comment: 'Amazing quality work. The team was very thorough and left everything spotless. Will definitely book again!', created_at: '2024-02-05', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' } },
  { id: 'r4', booking_id: 'b4', customer_id: 'c1', rating: 3, comment: 'Decent service but there was a slight delay in arrival. The work itself was good.', created_at: '2024-02-20', customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' } },
];

const ITEMS_PER_PAGE = 3;

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [showWrite, setShowWrite] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest'>('newest');

  const sorted = useMemo(() => {
    const result = [...reviews];
    switch (sortBy) {
      case 'highest': result.sort((a, b) => b.rating - a.rating); break;
      case 'lowest': result.sort((a, b) => a.rating - b.rating); break;
      default: result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }
    return result;
  }, [reviews, sortBy]);

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const avgRating = useMemo(
    () => reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length,
    [reviews]
  );

  const handleSubmit = () => {
    if (!rating) { toast.error('Please select a rating'); return; }
    if (!comment.trim()) { toast.error('Please write a comment'); return; }
    const newReview: Review = {
      id: `r${Date.now()}`,
      booking_id: 'b-new',
      customer_id: 'c1',
      rating,
      comment,
      created_at: new Date().toISOString().split('T')[0],
      customer: { id: 'c1', name: 'John Doe', email: '', phone: '', role: 'customer', is_active: true, created_at: '', updated_at: '' },
    };
    setReviews((prev) => [newReview, ...prev]);
    toast.success('Review submitted! Thank you for your feedback.');
    setShowWrite(false);
    setRating(0);
    setComment('');
    setPage(1);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Reviews</h1>
            <p className="text-sm text-secondary-400">{reviews.length} review{reviews.length !== 1 && 's'}</p>
          </div>
          <Button onClick={() => { setRating(0); setComment(''); setShowWrite(true); }} icon={<Plus className="h-4 w-4" />}>
            Write Review
          </Button>
        </div>

        {/* Rating Summary */}
        {reviews.length > 0 && (
          <Card className="p-6 mb-8">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-4xl font-black text-secondary-900 dark:text-white">{avgRating.toFixed(1)}</div>
                <StarRating value={Math.round(avgRating)} size="sm" readonly />
                <p className="text-xs text-secondary-400 mt-1">Average rating</p>
              </div>
              <div className="flex-1 space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter((r) => r.rating === star).length;
                  const pct = reviews.length ? (count / reviews.length) * 100 : 0;
                  return (
                    <div key={star} className="flex items-center gap-2 text-sm">
                      <span className="w-8 text-right text-secondary-500">{star}</span>
                      <StarIcon className="h-3.5 w-3.5 text-warning" />
                      <div className="flex-1 h-2 rounded-full bg-secondary-100 dark:bg-secondary-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          className="h-full rounded-full bg-warning"
                        />
                      </div>
                      <span className="w-8 text-xs text-secondary-400">{count}</span>
                    </div>
                  );
                })}
              </div>
              <div className="hidden sm:flex flex-col items-center gap-1">
                <select
                  value={sortBy}
                  onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setPage(1); }}
                  className="text-sm border border-secondary-200 dark:border-dark-border rounded-xl px-3 py-2 bg-white dark:bg-dark-card text-secondary-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 cursor-pointer"
                >
                  <option value="newest">Newest</option>
                  <option value="highest">Highest Rated</option>
                  <option value="lowest">Lowest Rated</option>
                </select>
              </div>
            </div>
          </Card>
        )}

        {/* Review List */}
        {paginated.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={sortBy + page}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {paginated.map((review, i) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <ReviewCard review={review} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        ) : (
          <EmptyState
            icon={<MessageSquare className="h-8 w-8" />}
            title="No reviews yet"
            description="You haven't written any reviews. Book a service and share your experience!"
            action={
              <Button onClick={() => { window.location.href = '/services'; }}>
                Browse Services
              </Button>
            }
          />
        )}

        {/* Write Review Dialog */}
        <Dialog open={showWrite} onClose={() => setShowWrite(false)} title="Write a Review" size="md">
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-sm text-secondary-500 mb-3">How was your experience?</p>
              <StarRating value={rating} onChange={setRating} size="lg" />
              {rating > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mt-2"
                >
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
                </motion.p>
              )}
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                Your Review
              </label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share details about your experience..."
                rows={4}
              />
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="flex-1" icon={<Camera className="h-4 w-4" />}>
                Add Photos
              </Button>
            </div>
            <Button className="w-full" onClick={handleSubmit} disabled={!rating || !comment.trim()}>
              <Star className="h-4 w-4 mr-2" />
              Submit Review
            </Button>
          </div>
        </Dialog>
      </div>
    </PageTransition>
  );
}
