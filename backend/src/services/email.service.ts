import { getTransporter } from '../config/nodemailer';
import { logger } from '../utils/logger';

export const sendEmail = async (
  to: string | string[],
  subject: string,
  html: string,
  attachments?: { filename: string; content: Buffer | string }[]
): Promise<boolean> => {
  try {
    const transporter = getTransporter();
    const from = process.env.SMTP_FROM || 'noreply@homeservices.com';

    const recipients = Array.isArray(to) ? to.join(', ') : to;

    await transporter.sendMail({
      from: `"${process.env.APP_NAME || 'HomeServices'}" <${from}>`,
      to: recipients,
      subject,
      html,
      attachments,
    });

    logger.info(`Email sent to ${recipients}: ${subject}`);
    return true;
  } catch (error: any) {
    logger.error(`Email sending failed: ${error.message}`);
    return false;
  }
};

export const sendWelcomeEmail = async (email: string, name: string): Promise<boolean> => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to ${process.env.APP_NAME || 'HomeServices'}!</h2>
      <p>Hi ${name},</p>
      <p>Thank you for joining us. We're excited to have you on board!</p>
      <p>You can now book home services at your convenience.</p>
      <br/>
      <p>Best regards,<br/>The ${process.env.APP_NAME || 'HomeServices'} Team</p>
    </div>
  `;
  return sendEmail(email, 'Welcome to HomeServices!', html);
};

export const sendPasswordResetEmail = async (email: string, otp: string): Promise<boolean> => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Password Reset</h2>
      <p>You requested a password reset. Use the following OTP:</p>
      <div style="text-align: center; padding: 20px; font-size: 32px; letter-spacing: 5px; font-weight: bold; background: #f5f5f5; border-radius: 8px;">
        ${otp}
      </div>
      <p>This OTP will expire in ${process.env.OTP_EXPIRY_MINUTES || 5} minutes.</p>
      <p>If you didn't request this, please ignore this email.</p>
    </div>
  `;
  return sendEmail(email, 'Password Reset - HomeServices', html);
};

export const sendBookingConfirmationEmail = async (
  email: string,
  name: string,
  bookingNumber: string,
  date: string,
  serviceName: string
): Promise<boolean> => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Booking Confirmed!</h2>
      <p>Hi ${name},</p>
      <p>Your booking has been confirmed.</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">
        <p><strong>Booking Number:</strong> ${bookingNumber}</p>
        <p><strong>Service:</strong> ${serviceName}</p>
        <p><strong>Scheduled Date:</strong> ${date}</p>
      </div>
      <br/>
      <p>Best regards,<br/>The ${process.env.APP_NAME || 'HomeServices'} Team</p>
    </div>
  `;
  return sendEmail(email, `Booking Confirmed - ${bookingNumber}`, html);
};

export const sendInvoiceEmail = async (
  email: string,
  invoiceNumber: string,
  pdfBuffer: Buffer
): Promise<boolean> => {
  return sendEmail(
    email,
    `Invoice ${invoiceNumber} - HomeServices`,
    `<p>Please find your invoice attached.</p>`,
    [{ filename: `invoice-${invoiceNumber}.pdf`, content: pdfBuffer }]
  );
};
