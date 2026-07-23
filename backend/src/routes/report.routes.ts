import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import {
  revenueReport,
  bookingReport,
  customerReport,
  employeeReport,
} from '../controllers/report.controller';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin'));

router.get('/revenue', revenueReport);
router.get('/bookings', bookingReport);
router.get('/customers', customerReport);
router.get('/employees', employeeReport);

export default router;
