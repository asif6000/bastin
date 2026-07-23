import { Server as SocketIOServer, Socket } from 'socket.io';
import prisma from '../config/prisma';
import { logger } from '../utils/logger';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export const registerChatHandlers = (io: SocketIOServer, socket: AuthenticatedSocket): void => {
  socket.on('chat:send-message', async (data: {
    bookingId?: string;
    receiverId: string;
    receiverModel: 'User' | 'Employee';
    message: string;
    messageType?: 'text' | 'image' | 'file' | 'location';
    attachment?: string;
  }) => {
    try {
      if (!socket.userId || socket.userId === 'anonymous') {
        socket.emit('error', { message: 'Authentication required' });
        return;
      }

      const chat = await prisma.chat.create({
        data: {
          bookingId: data.bookingId || null,
          senderId: socket.userId,
          senderModel: 'User',
          receiverId: data.receiverId,
          receiverModel: data.receiverModel,
          message: data.message,
          messageType: data.messageType || 'text',
          attachment: data.attachment || '',
          isRead: false,
        },
      });

      const populated = await prisma.chat.findUnique({
        where: { id: chat.id },
        include: {
          sender: { select: { name: true, avatar: true } },
          receiver: { select: { name: true, avatar: true } },
        },
      });

      io.to(`user:${data.receiverId}`).emit('chat:new-message', populated);
      if (data.bookingId) {
        io.to(`booking:${data.bookingId}`).emit('chat:new-message', populated);
      }
      socket.emit('chat:sent', populated);
    } catch (error: any) {
      logger.error(`Chat send error: ${error.message}`);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('chat:mark-read', async (data: { bookingId?: string; senderId: string }) => {
    try {
      if (!socket.userId) return;

      await prisma.chat.updateMany({
        where: {
          senderId: data.senderId,
          receiverId: socket.userId,
          receiverModel: 'User',
          isRead: false,
          ...(data.bookingId ? { bookingId: data.bookingId } : {}),
        },
        data: { isRead: true },
      });

      io.to(`user:${data.senderId}`).emit('chat:read', {
        readBy: socket.userId,
        bookingId: data.bookingId,
      });
    } catch (error: any) {
      logger.error(`Chat mark read error: ${error.message}`);
    }
  });

  socket.on('chat:typing', (data: { receiverId: string; bookingId?: string; isTyping: boolean }) => {
    io.to(`user:${data.receiverId}`).emit('chat:typing', {
      userId: socket.userId,
      isTyping: data.isTyping,
      bookingId: data.bookingId,
    });
  });
};
