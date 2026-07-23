import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  sendNotification,
  sendBulkNotification,
  getNotifications,
  markAsRead,
  markOneAsRead,
  deleteNotification,
  getUnreadCount,
} from '../controllers/notification.controller';

const router = Router();

const sendSchema = z.object({
  userId: z.string().min(1),
  title: z.string().min(1).max(200),
  body: z.string().min(1).max(1000),
  type: z.enum(['booking', 'payment', 'promotion', 'system', 'chat']).optional().default('system'),
  channel: z.enum(['push', 'email', 'sms', 'in_app']).optional().default('in_app'),
  data: z.record(z.any()).optional().default({}),
});

const bulkSchema = z.object({
  userIds: z.array(z.string()).min(1),
  title: z.string().min(1).max(200),
  body: z.string().min(1).max(1000),
  type: z.enum(['booking', 'payment', 'promotion', 'system', 'chat']).optional().default('system'),
  channel: z.enum(['push', 'email', 'sms', 'in_app']).optional().default('in_app'),
  data: z.record(z.any()).optional().default({}),
});

router.post('/send-push', authenticate, authorize('super_admin', 'admin'), validateBody(sendSchema), sendNotification);
router.post('/send-email', authenticate, authorize('super_admin', 'admin'), validateBody(sendSchema), sendNotification);
router.post('/send-sms', authenticate, authorize('super_admin', 'admin'), validateBody(sendSchema), sendNotification);
router.post('/send-bulk', authenticate, authorize('super_admin', 'admin'), validateBody(bulkSchema), sendBulkNotification);

router.get('/history', authenticate, getNotifications);
router.put('/mark-all-read', authenticate, markAsRead);
router.put('/:id/read', authenticate, markOneAsRead);
router.delete('/:id', authenticate, deleteNotification);
router.get('/unread-count', authenticate, getUnreadCount);

export default router;
