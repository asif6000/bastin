import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validate } from '../middleware/validate';
import {
  createBookingSchema,
  assignBookingSchema,
  rescheduleBookingSchema,
  rateBookingSchema,
} from '../validators/booking.validator';
import {
  createBooking,
  getBookings,
  getBookingById,
  assignStaff,
  updateBookingStatus,
  rescheduleBooking,
  rateBooking,
} from '../controllers/booking.controller';

const router = Router();

router.post('/', authenticate, authorize('customer'), validate(createBookingSchema), createBooking);
router.get('/', authenticate, getBookings);
router.get('/:id', authenticate, getBookingById);
router.put('/:id/cancel', authenticate, authorize('customer'), updateBookingStatus);
router.put('/:id/assign', authenticate, authorize('super_admin', 'admin'), validate(assignBookingSchema), assignStaff);
router.put('/:id/reschedule', authenticate, validate(rescheduleBookingSchema), rescheduleBooking);
router.put('/:id/complete', authenticate, authorize('seller'), updateBookingStatus);
router.post('/:id/rate', authenticate, authorize('customer'), validate(rateBookingSchema), rateBooking);

export default router;
