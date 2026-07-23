import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import { getChats, getChatById, markChatRead, deleteChat, getConversations } from '../controllers/chat.controller';

const router = Router();

router.get('/conversations', authenticate, getConversations);
router.get('/messages/:bookingId', authenticate, getChats);
router.get('/:id', authenticate, getChatById);
router.put('/read', authenticate, markChatRead);
router.delete('/:id', authenticate, deleteChat);

export default router;
