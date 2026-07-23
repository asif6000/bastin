import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createOffer,
  getOffers,
  getActiveOffers,
  getOfferById,
  updateOffer,
  deleteOffer,
} from '../controllers/offer.controller';

const offerSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(2000).optional().default(''),
  type: z.enum(['discount', 'bundle', 'seasonal', 'flash']),
  image: z.string().optional().default(''),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.number().min(0),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  services: z.array(z.string()).optional().default([]),
  categories: z.array(z.string()).optional().default([]),
  termsAndConditions: z.string().max(2000).optional().default(''),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().optional().default(0),
});

const router = Router();

router.post('/', authenticate, authorize('super_admin', 'admin'), validateBody(offerSchema), createOffer);
router.get('/', getOffers);
router.get('/active', getActiveOffers);
router.get('/:id', getOfferById);
router.put('/:id', authenticate, authorize('super_admin', 'admin'), validateBody(offerSchema.partial()), updateOffer);
router.delete('/:id', authenticate, authorize('super_admin', 'admin'), deleteOffer);

export default router;
