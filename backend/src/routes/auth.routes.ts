import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validate, validateBody } from '../middleware/validate';
import {
  registerSchema,
  loginSchema,
  googleLoginSchema,
  appleLoginSchema,
  otpLoginSchema,
  verifyOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  refreshTokenSchema,
  updateProfileSchema,
  fcmTokenSchema,
  changePasswordSchema,
} from '../validators/auth.validator';
import {
  register,
  login,
  googleLogin,
  appleLogin,
  otpLogin,
  verifyOtp,
  forgotPassword,
  resetPassword,
  refreshTokenHandler,
  logout,
  getProfile,
  updateProfile,
  updateFcmToken,
  changePassword,
} from '../controllers/auth.controller';
import { authLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/google', authLimiter, validate(googleLoginSchema), googleLogin);
router.post('/apple', authLimiter, validate(appleLoginSchema), appleLogin);
router.post('/otp', authLimiter, validate(otpLoginSchema), otpLogin);
router.post('/verify-otp', authLimiter, validate(verifyOtpSchema), verifyOtp);
router.post('/forgot-password', authLimiter, validate(forgotPasswordSchema), forgotPassword);
router.post('/reset-password', authLimiter, validate(resetPasswordSchema), resetPassword);
router.post('/refresh-token', authLimiter, validate(refreshTokenSchema), refreshTokenHandler);
router.post('/logout', authenticate, logout);

router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, validate(updateProfileSchema), updateProfile);
router.put('/fcm-token', authenticate, validateBody(fcmTokenSchema), updateFcmToken);
router.put('/change-password', authenticate, validateBody(changePasswordSchema), changePassword);

export default router;
