import { Response, Request } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';

export const getChats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const bookingId = req.params.bookingId as string;

    const filter: any = {
      OR: [
        { senderId: req.user!.id, senderModel: 'User' },
        { receiverId: req.user!.id, receiverModel: 'User' },
      ],
    };
    if (bookingId) filter.bookingId = bookingId;

    const total = await prisma.chat.count({ where: filter });
    const pagination = calculatePagination(page, limit, total);

    const chats = await prisma.chat.findMany({
      where: filter,
      include: {
        sender: { select: { name: true, avatar: true } },
        receiver: { select: { name: true, avatar: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, chats, 'Chats fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get chats error: ${error.message}`); sendError(res, error.message); }
};

export const getChatById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const chat = await prisma.chat.findUnique({ where: { id: req.params.id } });
    if (!chat) { sendError(res, 'Chat not found', 404); return; }
    sendSuccess(res, chat, 'Chat fetched');
  } catch (error: any) { logger.error(`Get chat error: ${error.message}`); sendError(res, error.message); }
};

export const markChatRead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.chat.updateMany({
      where: { receiverId: req.user!.id, receiverModel: 'User', isRead: false },
      data: { isRead: true },
    });
    sendSuccess(res, null, 'Chats marked as read');
  } catch (error: any) { logger.error(`Mark chat read error: ${error.message}`); sendError(res, error.message); }
};

export const deleteChat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const chat = await prisma.chat.findFirst({
      where: {
        id: req.params.id,
        senderId: req.user!.id,
        senderModel: 'User',
      },
    });
    if (!chat) { sendError(res, 'Chat not found or access denied', 404); return; }
    await prisma.chat.delete({ where: { id: chat.id } });
    sendSuccess(res, null, 'Chat deleted');
  } catch (error: any) { logger.error(`Delete chat error: ${error.message}`); sendError(res, error.message); }
};

export const getConversations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const chats = await prisma.chat.findMany({
      where: {
        OR: [
          { senderId: req.user!.id, senderModel: 'User' },
          { receiverId: req.user!.id, receiverModel: 'User' },
        ],
      },
      orderBy: { createdAt: 'desc' },
      include: {
        sender: { select: { name: true, avatar: true } },
        receiver: { select: { name: true, avatar: true } },
      },
    });

    const grouped = new Map<string, any>();
    for (const chat of chats) {
      const key = chat.bookingId || '__no_booking__';
      if (!grouped.has(key)) {
        grouped.set(key, { ...chat, unreadCount: 0 });
      }
      const entry = grouped.get(key);
      if (chat.receiverId === req.user!.id && chat.receiverModel === 'User' && !chat.isRead) {
        entry.unreadCount++;
      }
    }

    const conversations = Array.from(grouped.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    sendSuccess(res, conversations, 'Conversations fetched');
  } catch (error: any) { logger.error(`Get conversations error: ${error.message}`); sendError(res, error.message); }
};