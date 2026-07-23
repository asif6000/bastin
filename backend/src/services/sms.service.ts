import { logger } from '../utils/logger';

interface SmsOptions {
  to: string;
  message: string;
}

export const sendSms = async (options: SmsOptions | SmsOptions[]): Promise<boolean> => {
  try {
    const messages = Array.isArray(options) ? options : [options];

    for (const msg of messages) {
      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const fromNumber = process.env.TWILIO_PHONE_NUMBER;

      if (accountSid && authToken && fromNumber) {
        try {
          const twilio = require('twilio')(accountSid, authToken);
          await twilio.messages.create({
            body: msg.message,
            from: fromNumber,
            to: msg.to,
          });
          logger.info(`SMS sent to ${msg.to}`);
        } catch (twilioError: any) {
          logger.warn(`Twilio SMS failed: ${twilioError.message}. Falling back to mock.`);
          logger.info(`Mock SMS to ${msg.to}: ${msg.message}`);
        }
      } else {
        logger.info(`Mock SMS to ${msg.to}: ${msg.message}`);
      }
    }

    return true;
  } catch (error: any) {
    logger.error(`SMS sending failed: ${error.message}`);
    return false;
  }
};

export const sendOtpSms = async (phone: string, otp: string): Promise<boolean> => {
  return sendSms({
    to: phone,
    message: `Your ${process.env.APP_NAME || 'HomeServices'} OTP is: ${otp}. Valid for ${process.env.OTP_EXPIRY_MINUTES || 5} minutes.`,
  });
};

export const sendBookingConfirmationSms = async (
  phone: string,
  bookingNumber: string,
  date: string
): Promise<boolean> => {
  return sendSms({
    to: phone,
    message: `Booking ${bookingNumber} confirmed for ${date}. Thank you for choosing ${process.env.APP_NAME || 'HomeServices'}!`,
  });
};
