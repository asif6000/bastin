import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createStripePayment,
  stripeWebhook,
  createSslCommerzPayment,
  createBkashPayment,
  createNagadPayment,
  createWalletPayment,
  confirmPayment,
  getPaymentHistory,
} from '../controllers/payment.controller';

const router = Router();

const paymentIntentSchema = z.object({
  bookingId: z.string().min(1, 'Booking ID is required'),
});

router.post('/create-payment-intent', authenticate, validateBody(paymentIntentSchema), createStripePayment);
router.post('/stripe-webhook', stripeWebhook);
router.post('/sslcommerz', authenticate, validateBody(paymentIntentSchema), createSslCommerzPayment);
router.post('/bkash', authenticate, validateBody(paymentIntentSchema), createBkashPayment);
router.post('/nagad', authenticate, validateBody(paymentIntentSchema), createNagadPayment);
router.post('/cod-confirm', authenticate, confirmPayment);
router.post('/wallet', authenticate, validateBody(paymentIntentSchema), createWalletPayment);
router.get('/methods', (req, res) => {
  res.json({
    success: true,
    data: ['stripe', 'sslcommerz', 'bkash', 'nagad', 'wallet', 'cod'],
  });
});
router.get('/history', authenticate, getPaymentHistory);

export default router;
