import { getFirebaseApp, admin } from '../config/firebase';
import { logger } from '../utils/logger';

export const sendPushNotification = async (
  token: string | string[],
  title: string,
  body: string,
  data?: Record<string, string>
): Promise<boolean> => {
  try {
    const firebaseApp = getFirebaseApp();
    if (!firebaseApp) {
      logger.warn('Firebase not initialized. Push notification skipped.');
      return false;
    }

    const tokens = Array.isArray(token) ? token : [token];
    const validTokens = tokens.filter((t) => t && t.length > 0);

    if (validTokens.length === 0) {
      logger.warn('No valid FCM tokens provided');
      return false;
    }

    const message: admin.messaging.MulticastMessage = {
      tokens: validTokens,
      notification: {
        title,
        body,
      },
      data: data || {},
    };

    const response = await admin.messaging().sendEachForMulticast(message);

    logger.info(`Push notification sent: ${response.successCount} succeeded, ${response.failureCount} failed`);

    if (response.failureCount > 0) {
      response.responses.forEach((resp, idx) => {
        if (!resp.success) {
          logger.warn(`FCM send failed for token ${idx}: ${resp.error?.message}`);
        }
      });
    }

    return response.successCount > 0;
  } catch (error: any) {
    logger.error(`Push notification failed: ${error.message}`);
    return false;
  }
};

export const sendBookingNotification = async (
  token: string,
  bookingNumber: string,
  status: string
): Promise<boolean> => {
  const statusMessages: Record<string, string> = {
    pending: 'Your booking is pending confirmation.',
    assigned: 'A technician has been assigned to your booking.',
    in_progress: 'Work on your booking has started.',
    completed: 'Your booking has been completed. Please rate your experience.',
    cancelled: 'Your booking has been cancelled.',
    rescheduled: 'Your booking has been rescheduled.',
  };

  return sendPushNotification(
    token,
    `Booking ${status.charAt(0).toUpperCase() + status.slice(1)}`,
    statusMessages[status] || `Booking ${bookingNumber} status updated to ${status}`,
    { bookingNumber, status, type: 'booking' }
  );
};
