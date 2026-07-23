import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import { addToWishlist, removeFromWishlist, getWishlist, checkWishlist } from '../controllers/wishlist.controller';

const router = Router();

router.post('/add', authenticate, validateBody(z.object({ serviceId: z.string().min(1) })), addToWishlist);
router.delete('/remove/:serviceId', authenticate, removeFromWishlist);
router.get('/', authenticate, getWishlist);
router.get('/check/:serviceId', authenticate, checkWishlist);

export default router;
