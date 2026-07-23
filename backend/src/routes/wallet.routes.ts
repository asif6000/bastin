import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import { getBalance, addMoney, withdrawMoney, getTransactions, getAllTransactions } from '../controllers/wallet.controller';

const router = Router();

const addMoneySchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  method: z.string().optional().default('manual'),
});

const withdrawSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  method: z.string().optional().default('manual'),
  accountDetails: z.any().optional(),
});

router.get('/balance', authenticate, getBalance);
router.post('/add', authenticate, validateBody(addMoneySchema), addMoney);
router.post('/withdraw', authenticate, authorize('seller', 'super_admin', 'admin'), validateBody(withdrawSchema), withdrawMoney);
router.get('/transactions', authenticate, getTransactions);
router.get('/all-transactions', authenticate, authorize('super_admin', 'admin'), getAllTransactions);

export default router;
