import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

let transporter: nodemailer.Transporter | null = null;

export const createTransporter = (): nodemailer.Transporter => {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  transporter.verify((error) => {
    if (error) {
      logger.warn(`Mail transporter verification failed: ${error.message}`);
    } else {
      logger.info('Mail transporter ready');
    }
  });

  return transporter;
};

export const getTransporter = (): nodemailer.Transporter => {
  if (!transporter) {
    return createTransporter();
  }
  return transporter;
};