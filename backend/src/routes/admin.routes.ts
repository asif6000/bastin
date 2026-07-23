import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import {
  getDashboardStats,
  getRevenueAnalytics,
  getCustomerGrowth,
  getStaffPerformance,
  getUsers,
  updateUser,
  deleteUser,
} from '../controllers/admin.controller';

const router = Router();

router.use(authenticate, authorize('super_admin', 'admin'));

router.get('/dashboard', getDashboardStats);
router.get('/revenue', getRevenueAnalytics);
router.get('/customers/growth', getCustomerGrowth);
router.get('/staff/performance', getStaffPerformance);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

export default router;
