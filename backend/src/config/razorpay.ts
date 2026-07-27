import Razorpay from 'razorpay';
import { logger } from '../utils/logger';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
});

logger.info('Razorpay configured');

export default razorpay;
