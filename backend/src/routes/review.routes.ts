import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createReview,
  getReviews,
  getServiceReviews,
  getReviewById,
  updateReview,
  deleteReview,
  approveReview,
} from '../controllers/review.controller';

const router = Router();

const createReviewSchema = z.object({
  bookingId: z.string().min(1),
  rating: z.number().min(1).max(5),
  title: z.string().max(200).optional().default(''),
  review: z.string().max(2000).optional().default(''),
});

const updateReviewSchema = z.object({
  rating: z.number().min(1).max(5).optional(),
  title: z.string().max(200).optional(),
  review: z.string().max(2000).optional(),
});

router.post('/', authenticate, authorize('customer'), validateBody(createReviewSchema), createReview);
router.get('/', getReviews);
router.get('/service/:serviceId', getServiceReviews);
router.get('/:id', getReviewById);
router.put('/:id', authenticate, authorize('customer'), validateBody(updateReviewSchema), updateReview);
router.delete('/:id', authenticate, deleteReview);
router.patch('/:id/approve', authenticate, authorize('super_admin', 'admin'), approveReview);

export default router;
