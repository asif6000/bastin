import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import app from './app';
import { connectDB, disconnectDB } from './config/db';
import { connectRedis, closeRedis } from './config/redis';
import { initializeSocket } from './socket';
import { logger } from './utils/logger';

const PORT = parseInt(process.env.PORT || '5000', 10);

const server = http.createServer(app);

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    await connectRedis();

    initializeSocket(server);

    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
      logger.info(`API available at http://localhost:${PORT}${process.env.API_PREFIX || '/api/v1'}`);
    });
  } catch (error: any) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

const gracefulShutdown = async (signal: string): Promise<void> => {
  logger.info(`${signal} received. Starting graceful shutdown...`);
  server.close(async () => {
    logger.info('HTTP server closed');
    await closeRedis();
    await disconnectDB();
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('unhandledRejection', (reason: any) => {
  logger.error(`Unhandled Rejection: ${reason.message || reason}`);
});
process.on('uncaughtException', (error: Error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

startServer();