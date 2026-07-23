import http from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';
import { registerChatHandlers } from './chat.handler';
import { registerBookingHandlers } from './booking.handler';
import { registerLocationHandlers } from './location.handler';

let io: SocketIOServer | null = null;

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export const initializeSocket = (server: http.Server): SocketIOServer => {
  io = new SocketIOServer(server, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    pingInterval: 25000,
    pingTimeout: 20000,
    transports: ['websocket', 'polling'],
  });

  io.use((socket: AuthenticatedSocket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.query?.token as string;

      if (!token) {
        socket.userId = socket.handshake.query?.userId as string || 'anonymous';
        socket.userRole = 'customer';
        return next();
      }

      const secret = process.env.JWT_ACCESS_SECRET || 'fallback_access_secret';
      const decoded = jwt.verify(token, secret) as any;

      socket.userId = decoded.id;
      socket.userRole = decoded.role;
      next();
    } catch (error) {
      socket.userId = socket.handshake.query?.userId as string || 'anonymous';
      socket.userRole = 'customer';
      next();
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    logger.info(`Socket connected: ${socket.userId} (${socket.id})`);

    const userId = socket.userId;
    if (userId && userId !== 'anonymous') {
      socket.join(`user:${userId}`);

      if (socket.userRole === 'seller' || socket.userRole === 'admin' || socket.userRole === 'super_admin') {
        socket.join('staff');
      }
    }

    socket.on('join-booking', (bookingId: string) => {
      socket.join(`booking:${bookingId}`);
      logger.info(`Socket ${socket.id} joined booking:${bookingId}`);
    });

    socket.on('leave-booking', (bookingId: string) => {
      socket.leave(`booking:${bookingId}`);
    });

    registerChatHandlers(io!, socket);
    registerBookingHandlers(io!, socket);
    registerLocationHandlers(io!, socket);

    socket.on('disconnect', (reason) => {
      logger.info(`Socket disconnected: ${socket.userId} (${socket.id}) - ${reason}`);
    });
  });

  logger.info('Socket.io initialized');
  return io;
};

export const getIO = (): SocketIOServer => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
};

export const emitToUser = (userId: string, event: string, data: any): void => {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
};

export const emitToStaff = (event: string, data: any): void => {
  if (io) {
    io.to('staff').emit(event, data);
  }
};

export const emitToBooking = (bookingId: string, event: string, data: any): void => {
  if (io) {
    io.to(`booking:${bookingId}`).emit(event, data);
  }
};
