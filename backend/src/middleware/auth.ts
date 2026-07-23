import { Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/helpers';
import { AuthRequest } from '../types';
import prisma from '../config/prisma';
import { sendError } from '../utils/response';

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendError(res, 'Access denied. No token provided.', 401);
      return;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      sendError(res, 'Access denied. Invalid token format.', 401);
      return;
    }

    const decoded = verifyAccessToken(token);

    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) {
      sendError(res, 'User not found or token is invalid.', 401);
      return;
    }

    if (!user.isActive) {
      sendError(res, 'Your account has been deactivated. Please contact support.', 403);
      return;
    }

    req.user = {
      id: user.id,
      role: user.role,
      email: user.email,
    };

    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      sendError(res, 'Token has expired. Please refresh your token.', 401);
      return;
    }
    if (error.name === 'JsonWebTokenError') {
      sendError(res, 'Invalid token.', 401);
      return;
    }
    sendError(res, 'Authentication failed.', 401);
  }
};

export const optionalAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return next();
    }

    const decoded = verifyAccessToken(token);
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });

    if (user && user.isActive) {
      req.user = {
        id: user.id,
        role: user.role,
        email: user.email,
      };
    }

    next();
  } catch {
    next();
  }
};