import { Server as SocketIOServer, Socket } from 'socket.io';
import { logger } from '../utils/logger';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userRole?: string;
}

export const registerBookingHandlers = (io: SocketIOServer, socket: AuthenticatedSocket): void => {
  socket.on('booking:new', (data: { bookingId: string; bookingNumber: string; customerId: string }) => {
    logger.info(`New booking created: ${data.bookingNumber}`);
    io.to('staff').emit('booking:new-notification', {
      bookingId: data.bookingId,
      bookingNumber: data.bookingNumber,
      message: 'New booking request received',
    });
  });

  socket.on('booking:status-change', (data: { bookingId: string; status: string; updatedBy?: string }) => {
    logger.info(`Booking ${data.bookingId} status changed to ${data.status}`);
    io.to(`booking:${data.bookingId}`).emit('booking:status-updated', {
      bookingId: data.bookingId,
      status: data.status,
      updatedAt: new Date().toISOString(),
    });
  });

  socket.on('booking:assign-staff', (data: { bookingId: string; staffId: string; staffName: string }) => {
    logger.info(`Staff ${data.staffName} assigned to booking ${data.bookingId}`);
    io.to(`booking:${data.bookingId}`).emit('booking:staff-assigned', {
      bookingId: data.bookingId,
      staffId: data.staffId,
      staffName: data.staffName,
    });
    io.to(`user:${data.staffId}`).emit('booking:new-assignment', {
      bookingId: data.bookingId,
      message: 'You have been assigned to a booking',
    });
  });

  socket.on('booking:track', (data: { bookingId: string; lat: number; lng: number }) => {
    io.to(`booking:${data.bookingId}`).emit('booking:location-update', {
      bookingId: data.bookingId,
      lat: data.lat,
      lng: data.lng,
      timestamp: new Date().toISOString(),
    });
  });

  socket.on('booking:complete', (data: { bookingId: string; staffId: string }) => {
    logger.info(`Booking ${data.bookingId} completed by ${data.staffId}`);
    io.to(`booking:${data.bookingId}`).emit('booking:completed', {
      bookingId: data.bookingId,
      completedAt: new Date().toISOString(),
    });
  });

  socket.on('booking:reschedule', (data: { bookingId: string; newDate: string; newTimeSlot: any }) => {
    logger.info(`Booking ${data.bookingId} rescheduled`);
    io.to(`booking:${data.bookingId}`).emit('booking:rescheduled', {
      bookingId: data.bookingId,
      newDate: data.newDate,
      newTimeSlot: data.newTimeSlot,
    });
  });

  socket.on('booking:cancel', (data: { bookingId: string; reason: string; cancelledBy: string }) => {
    logger.info(`Booking ${data.bookingId} cancelled by ${data.cancelledBy}`);
    io.to(`booking:${data.bookingId}`).emit('booking:cancelled', {
      bookingId: data.bookingId,
      reason: data.reason,
      cancelledBy: data.cancelledBy,
    });
  });
};
