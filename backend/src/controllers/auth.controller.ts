import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  generateOTP,
  verifyRefreshToken,
  verifyAccessToken,
  sanitizeUser,
} from '../utils/helpers';
import { sendSuccess, sendError } from '../utils/response';
import { getRedisClient } from '../config/redis';
import { logger } from '../utils/logger';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, phone, password, role } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { phone }],
      },
    });
    if (existingUser) {
      sendError(res, 'User with this email or phone already exists', 409);
      return;
    }

    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        role: role || 'customer',
      },
    });

    const payload = { id: user.id, role: user.role, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    sendSuccess(res, { user: sanitizeUser(user), accessToken, refreshToken }, 'Registration successful', 201);
  } catch (error: any) {
    logger.error(`Register error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findFirst({
      where: { email },
    });
    if (!user) {
      sendError(res, 'Invalid email or password', 401);
      return;
    }

    if (!user.isActive) {
      sendError(res, 'Your account has been deactivated', 403);
      return;
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      sendError(res, 'Invalid email or password', 401);
      return;
    }

    const payload = { id: user.id, role: user.role, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    sendSuccess(res, { user: sanitizeUser(user), accessToken, refreshToken }, 'Login successful');
  } catch (error: any) {
    logger.error(`Login error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const googleLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { idToken } = req.body;

    sendError(res, 'Google login not yet integrated. Use email login.', 501);
  } catch (error: any) {
    logger.error(`Google login error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const appleLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identityToken, fullName } = req.body;

    sendError(res, 'Apple login not yet integrated. Use email login.', 501);
  } catch (error: any) {
    logger.error(`Apple login error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const otpLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { phone } = req.body;

    const otp = generateOTP(6);
    const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES || '5', 10);
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    const existingOtp = await prisma.otp.findFirst({
      where: { phone, purpose: 'login', isUsed: false },
    });

    if (existingOtp) {
      await prisma.otp.update({
        where: { id: existingOtp.id },
        data: { otp, expiresAt, attempts: 0 },
      });
    } else {
      await prisma.otp.create({
        data: { phone, purpose: 'login', otp, expiresAt },
      });
    }

    try {
      const redis = getRedisClient();
      await redis.setex(`otp:${phone}:login`, expiryMinutes * 60, otp);
    } catch {
      // Redis not available, continue
    }

    logger.info(`OTP for ${phone}: ${otp}`);

    sendSuccess(res, { phone, otp, expiresAt }, 'OTP sent successfully');
  } catch (error: any) {
    logger.error(`OTP login error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { phone, otp } = req.body;

    let storedOtp = '';

    try {
      const redis = getRedisClient();
      storedOtp = (await redis.get(`otp:${phone}:login`)) || '';
    } catch {
      // Fallback to DB
      const otpRecord = await prisma.otp.findFirst({
        where: {
          phone,
          purpose: 'login',
          isUsed: false,
          expiresAt: { gt: new Date() },
        },
        orderBy: { createdAt: 'desc' },
      });

      if (!otpRecord) {
        sendError(res, 'OTP expired or not found', 400);
        return;
      }

      if (otpRecord.attempts >= 5) {
        sendError(res, 'Too many attempts. Request a new OTP.', 429);
        return;
      }

      if (otpRecord.otp !== otp) {
        await prisma.otp.update({
          where: { id: otpRecord.id },
          data: { attempts: otpRecord.attempts + 1 },
        });
        sendError(res, 'Invalid OTP', 400);
        return;
      }

      await prisma.otp.update({
        where: { id: otpRecord.id },
        data: { isUsed: true },
      });
      storedOtp = otp;
    }

    if (storedOtp && storedOtp !== otp) {
      sendError(res, 'Invalid OTP', 400);
      return;
    }

    let user = await prisma.user.findFirst({
      where: { phone },
    });
    const isNewUser = !user;

    if (!user) {
      const hashedPassword = await hashPassword(generateOTP(12));

      user = await prisma.user.create({
        data: {
          name: `User_${phone.slice(-4)}`,
          email: `${phone}@temp.com`,
          phone,
          password: hashedPassword,
          role: 'customer',
        },
      });
    }

    const payload = { id: user.id, role: user.role, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken },
    });

    sendSuccess(
      res,
      { user: sanitizeUser(user), accessToken, refreshToken, isNewUser },
      'OTP verified successfully'
    );
  } catch (error: any) {
    logger.error(`Verify OTP error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findFirst({
      where: { email },
    });
    if (!user) {
      sendSuccess(res, null, 'If the email exists, a reset link has been sent');
      return;
    }

    const otp = generateOTP(6);
    const expiryMinutes = parseInt(process.env.OTP_EXPIRY_MINUTES || '5', 10);
    const expiresAt = new Date(Date.now() + expiryMinutes * 60 * 1000);

    const existingOtp = await prisma.otp.findFirst({
      where: { email, purpose: 'password_reset', isUsed: false },
    });

    if (existingOtp) {
      await prisma.otp.update({
        where: { id: existingOtp.id },
        data: { otp, expiresAt, attempts: 0 },
      });
    } else {
      await prisma.otp.create({
        data: { email, purpose: 'password_reset', otp, expiresAt },
      });
    }

    logger.info(`Password reset OTP for ${email}: ${otp}`);

    sendSuccess(res, { email, otp, expiresAt }, 'Password reset OTP sent');
  } catch (error: any) {
    logger.error(`Forgot password error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token, newPassword } = req.body;

    const otpRecord = await prisma.otp.findFirst({
      where: {
        otp: token,
        purpose: 'password_reset',
        isUsed: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otpRecord) {
      sendError(res, 'Invalid or expired reset token', 400);
      return;
    }

    const user = await prisma.user.findFirst({
      where: { email: otpRecord.email },
    });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    const hashedPassword = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        refreshToken: '',
      },
    });

    await prisma.otp.update({
      where: { id: otpRecord.id },
      data: { isUsed: true },
    });

    sendSuccess(res, null, 'Password reset successfully');
  } catch (error: any) {
    logger.error(`Reset password error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const refreshTokenHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    const decoded = verifyRefreshToken(refreshToken);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });
    if (!user || user.refreshToken !== refreshToken) {
      sendError(res, 'Invalid refresh token', 401);
      return;
    }

    const payload = { id: user.id, role: user.role, email: user.email };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken },
    });

    sendSuccess(res, { accessToken: newAccessToken, refreshToken: newRefreshToken }, 'Token refreshed');
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      sendError(res, 'Refresh token expired. Please login again.', 401);
      return;
    }
    sendError(res, 'Invalid refresh token', 401);
  }
};

export const logout = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
    });
    if (user) {
      await prisma.user.update({
        where: { id: req.user!.id },
        data: {
          refreshToken: '',
          fcmToken: '',
        },
      });
    }

    sendSuccess(res, null, 'Logged out successfully');
  } catch (error: any) {
    logger.error(`Logout error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
    });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    sendSuccess(res, sanitizeUser(user), 'Profile fetched');
  } catch (error: any) {
    logger.error(`Get profile error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, phone, address, city, zone } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (city) updateData.city = city;
    if (zone) updateData.zone = zone;

    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: updateData,
    });

    sendSuccess(res, sanitizeUser(user), 'Profile updated');
  } catch (error: any) {
    logger.error(`Update profile error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateFcmToken = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { fcmToken } = req.body;

    await prisma.user.update({
      where: { id: req.user!.id },
      data: { fcmToken },
    });

    sendSuccess(res, null, 'FCM token updated');
  } catch (error: any) {
    logger.error(`Update FCM token error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const changePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
    });
    if (!user) {
      sendError(res, 'User not found', 404);
      return;
    }

    const isMatch = await comparePassword(currentPassword, user.password);
    if (!isMatch) {
      sendError(res, 'Current password is incorrect', 400);
      return;
    }

    const hashedNewPassword = await hashPassword(newPassword);

    const payload = { id: user.id, role: user.role, email: user.email };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    await prisma.user.update({
      where: { id: req.user!.id },
      data: {
        password: hashedNewPassword,
        refreshToken,
      },
    });

    sendSuccess(res, { accessToken, refreshToken }, 'Password changed successfully');
  } catch (error: any) {
    logger.error(`Change password error: ${error.message}`);
    sendError(res, error.message);
  }
};