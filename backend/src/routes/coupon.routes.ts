import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validate } from '../middleware/validate';
import { createCouponSchema, updateCouponSchema, validateCouponSchema } from '../validators/coupon.validator';
import {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  validateCoupon,
} from '../controllers/coupon.controller';

const router = Router();

router.post('/', authenticate, authorize('super_admin', 'admin'), validate(createCouponSchema), createCoupon);
router.get('/', authenticate, authorize('super_admin', 'admin'), getCoupons);
router.get('/:id', authenticate, authorize('super_admin', 'admin'), getCouponById);
router.put('/:id', authenticate, authorize('super_admin', 'admin'), validate(updateCouponSchema), updateCoupon);
router.delete('/:id', authenticate, authorize('super_admin', 'admin'), deleteCoupon);

router.post('/validate', authenticate, validate(validateCouponSchema), validateCoupon);

export default router;
