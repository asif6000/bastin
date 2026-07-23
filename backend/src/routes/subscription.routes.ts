import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createPlan,
  getPlans,
  getPlanById,
  updatePlan,
  deletePlan,
  subscribeToPlan,
  getMySubscription,
  cancelSubscription,
} from '../controllers/subscription.controller';

const router = Router();

const planSchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(2000).optional().default(''),
  price: z.number().min(0),
  duration: z.number().min(1),
  durationUnit: z.enum(['day', 'week', 'month', 'year']).optional().default('month'),
  features: z.array(z.string()).optional().default([]),
  isActive: z.boolean().optional().default(true),
  displayOrder: z.number().optional().default(0),
});

const subscribeSchema = z.object({
  planId: z.string().min(1),
  autoRenew: z.boolean().optional().default(false),
});

router.post('/plans', authenticate, authorize('super_admin', 'admin'), validateBody(planSchema), createPlan);
router.get('/plans', getPlans);
router.get('/plans/:id', getPlanById);
router.put('/plans/:id', authenticate, authorize('super_admin', 'admin'), validateBody(planSchema.partial()), updatePlan);
router.delete('/plans/:id', authenticate, authorize('super_admin', 'admin'), deletePlan);

router.post('/subscribe', authenticate, authorize('customer'), validateBody(subscribeSchema), subscribeToPlan);
router.get('/my-subscription', authenticate, getMySubscription);
router.put('/cancel/:id', authenticate, cancelSubscription);

export default router;
