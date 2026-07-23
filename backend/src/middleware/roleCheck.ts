import { Response, NextFunction } from 'express';
import { AuthRequest, UserRole } from '../types';
import { sendError } from '../utils/response';

export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, 'Access denied. Authentication required.', 401);
      return;
    }

    if (!allowedRoles.includes(req.user.role as UserRole)) {
      sendError(
        res,
        'Access denied. You do not have permission to perform this action.',
        403
      );
      return;
    }

    next();
  };
};

export const authorizeSelfOrAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    sendError(res, 'Access denied. Authentication required.', 401);
    return;
  }

  const adminRoles: UserRole[] = ['super_admin', 'admin'];
  const targetUserId = req.params.userId || req.params.id || req.body.userId;

  if (
    adminRoles.includes(req.user.role as UserRole) ||
    req.user.id === targetUserId
  ) {
    return next();
  }

  sendError(res, 'Access denied. You can only access your own data.', 403);
};