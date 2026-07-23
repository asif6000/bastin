import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { calculatePagination } from '../utils/helpers';
import { logger } from '../utils/logger';
import { sendPushNotification } from '../services/push.service';
import { sendEmail } from '../services/email.service';

export const sendNotification = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, title, body, type, channel, data } = req.body;

    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) { sendError(res, 'User not found', 404); return; }

    const notification = await prisma.notification.create({
      data: {
        userId,
        title,
        body,
        type: type || 'system',
        channel: channel || 'in_app',
        data: data || {},
      },
    });

    if (channel === 'push' || channel === 'in_app') {
      await sendPushNotification(user.fcmToken, title, body, data);
      await prisma.notification.update({
        where: { id: notification.id },
        data: { isSent: true },
      });
    }

    if (channel === 'email') {
      await sendEmail(user.email, title, body);
      await prisma.notification.update({
        where: { id: notification.id },
        data: { isSent: true },
      });
    }

    sendSuccess(res, notification, 'Notification sent', 201);
  } catch (error: any) { logger.error(`Send notification error: ${error.message}`); sendError(res, error.message); }
};

export const sendBulkNotification = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userIds, title, body, type, channel, data } = req.body;

    const notifications = [];
    for (const userId of userIds) {
      notifications.push({
        userId,
        title,
        body,
        type: type || 'system',
        channel: channel || 'in_app',
        data: data || {},
      });
    }

    const created = await prisma.notification.createMany({ data: notifications });

    if (channel === 'push') {
      const users = await prisma.user.findMany({
        where: { id: { in: userIds }, fcmToken: { not: '' } },
        select: { fcmToken: true },
      });
      const tokens = users.map((u) => u.fcmToken);
      if (tokens.length > 0) {
        try { await sendPushNotification(tokens, title, body, data); } catch {}
      }
    }

    sendSuccess(res, created, 'Bulk notifications sent', 201);
  } catch (error: any) { logger.error(`Bulk notification error: ${error.message}`); sendError(res, error.message); }
};

export const getNotifications = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    const where: any = { userId: req.user!.id };
    if (req.query.isRead !== undefined) where.isRead = req.query.isRead === 'true';

    const total = await prisma.notification.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const notifications = await prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: pagination.skip,
      take: pagination.limit,
    });

    const unreadCount = await prisma.notification.count({
      where: { userId: req.user!.id, isRead: false },
    });

    sendSuccess(res, { notifications, unreadCount }, 'Notifications fetched', 200, pagination);
  } catch (error: any) { logger.error(`Get notifications error: ${error.message}`); sendError(res, error.message); }
};

export const markAsRead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.notification.updateMany({
      where: { userId: req.user!.id, isRead: false },
      data: { isRead: true },
    });
    sendSuccess(res, null, 'All notifications marked as read');
  } catch (error: any) { logger.error(`Mark as read error: ${error.message}`); sendError(res, error.message); }
};

export const markOneAsRead = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const notification = await prisma.notification.findFirst({
      where: { id: req.params.id, userId: req.user!.id },
    });
    if (!notification) { sendError(res, 'Notification not found', 404); return; }

    const updated = await prisma.notification.update({
      where: { id: req.params.id },
      data: { isRead: true },
    });
    sendSuccess(res, updated, 'Notification marked as read');
  } catch (error: any) { logger.error(`Mark one as read error: ${error.message}`); sendError(res, error.message); }
};

export const deleteNotification = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.notification.deleteMany({
      where: { id: req.params.id, userId: req.user!.id },
    });
    sendSuccess(res, null, 'Notification deleted');
  } catch (error: any) { logger.error(`Delete notification error: ${error.message}`); sendError(res, error.message); }
};

export const getUnreadCount = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const count = await prisma.notification.count({
      where: { userId: req.user!.id, isRead: false },
    });
    sendSuccess(res, { count }, 'Unread count fetched');
  } catch (error: any) { logger.error(`Unread count error: ${error.message}`); sendError(res, error.message); }
};