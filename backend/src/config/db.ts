import prisma from './prisma';
import { logger } from '../utils/logger';

export const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info('PostgreSQL connected via Prisma');
  } catch (error: any) {
    logger.error(`Prisma connection failed: ${error.message}`);
    process.exit(1);
  }
};

export const disconnectDB = async (): Promise<void> => {
  await prisma.$disconnect();
  logger.info('Prisma disconnected');
};