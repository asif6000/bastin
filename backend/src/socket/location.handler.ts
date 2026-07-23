import { Server as SocketIOServer, Socket } from 'socket.io';
import prisma from '../config/prisma';
import { logger } from '../utils/logger';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export const registerLocationHandlers = (io: SocketIOServer, socket: AuthenticatedSocket): void => {
  socket.on('location:update', async (data: { lat: number; lng: number; bookingId?: string }) => {
    try {
      if (!socket.userId || socket.userId === 'anonymous') return;

      const employee = await prisma.employee.findFirst({ where: { userId: socket.userId } });
      if (employee) {
        await prisma.employee.update({
          where: { id: employee.id },
          data: {
            locLat: data.lat,
            locLng: data.lng,
            locUpdatedAt: new Date(),
          },
        });

        const locationData = {
          employeeId: employee.id,
          userId: socket.userId,
          lat: data.lat,
          lng: data.lng,
          timestamp: new Date().toISOString(),
        };

        if (data.bookingId) {
          io.to(`booking:${data.bookingId}`).emit('location:staff-update', locationData);
        }

        io.to('staff').emit('location:updated', locationData);
      }
    } catch (error: any) {
      logger.error(`Location update error: ${error.message}`);
    }
  });

  socket.on('location:get', async (data: { employeeId?: string; userId?: string }) => {
    try {
      let employee;

      if (data.employeeId) {
        employee = await prisma.employee.findUnique({ where: { id: data.employeeId } });
      } else if (data.userId) {
        employee = await prisma.employee.findFirst({ where: { userId: data.userId } });
      }

      if (employee) {
        socket.emit('location:current', {
          employeeId: employee.id,
          userId: employee.userId,
          lat: employee.locLat,
          lng: employee.locLng,
          updatedAt: employee.locUpdatedAt,
        });
      } else {
        socket.emit('location:current', null);
      }
    } catch (error: any) {
      logger.error(`Location get error: ${error.message}`);
      socket.emit('error', { message: 'Failed to get location' });
    }
  });

  socket.on('location:start-tracking', (data: { bookingId: string }) => {
    socket.join(`tracking:${data.bookingId}`);
    logger.info(`Socket ${socket.id} started tracking booking:${data.bookingId}`);
  });

  socket.on('location:stop-tracking', (data: { bookingId: string }) => {
    socket.leave(`tracking:${data.bookingId}`);
    logger.info(`Socket ${socket.id} stopped tracking booking:${data.bookingId}`);
  });
};
