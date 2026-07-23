import Redis from 'ioredis';
import { logger } from '../utils/logger';

let redis: Redis | null = null;

export const getRedisClient = (): Redis => {
  if (!redis) {
    throw new Error('Redis client not initialized. Call connectRedis() first.');
  }
  return redis;
};

export const connectRedis = async (): Promise<void> => {
  try {
    const uri = process.env.REDIS_URI || 'redis://localhost:6379';
    const password = process.env.REDIS_PASSWORD || undefined;

    redis = new Redis(uri, {
      password: password || undefined,
      maxRetriesPerRequest: 3,
      retryStrategy: (times) => {
        if (times > 10) {
          logger.error('Redis max retry limit reached');
          return null;
        }
        const delay = Math.min(times * 200, 3000);
        return delay;
      },
      reconnectOnError: (err) => {
        const targetErrors = ['READONLY', 'ETIMEDOUT'];
        if (targetErrors.some((e) => err.message.includes(e))) {
          return true;
        }
        return false;
      },
    });

    redis.on('connect', () => {
      logger.info('Redis connected');
    });

    redis.on('error', (err) => {
      logger.error(`Redis error: ${err.message}`);
    });

    redis.on('close', () => {
      logger.warn('Redis connection closed');
    });

    await redis.ping();
    logger.info('Redis ping successful');
  } catch (error: any) {
    logger.error(`Redis connection failed: ${error.message}`);
    logger.warn('Continuing without Redis - some features may be limited');
  }
};

export const closeRedis = async (): Promise<void> => {
  if (redis) {
    await redis.quit();
    logger.info('Redis connection closed');
  }
};