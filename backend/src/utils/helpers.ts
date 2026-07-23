import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateAccessToken = (payload: {
  id: string;
  role: string;
  email: string;
}): string => {
  const secret = process.env.JWT_ACCESS_SECRET || 'fallback_access_secret';
  const expiresIn = process.env.JWT_ACCESS_EXPIRY || '15m';
  return jwt.sign(payload, secret, { expiresIn, jwtid: uuidv4() } as jwt.SignOptions);
};

export const generateRefreshToken = (payload: {
  id: string;
  role: string;
  email: string;
}): string => {
  const secret = process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret';
  const expiresIn = process.env.JWT_REFRESH_EXPIRY || '7d';
  return jwt.sign(payload, secret, { expiresIn, jwtid: uuidv4() } as jwt.SignOptions);
};

export const verifyAccessToken = (token: string): any => {
  const secret = process.env.JWT_ACCESS_SECRET || 'fallback_access_secret';
  return jwt.verify(token, secret);
};

export const verifyRefreshToken = (token: string): any => {
  const secret = process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret';
  return jwt.verify(token, secret);
};

export const generateOTP = (length: number = 6): string => {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += digits[crypto.randomInt(0, digits.length)];
  }
  return otp;
};

export const generateRandomString = (length: number = 32): string => {
  return crypto.randomBytes(length).toString('hex').slice(0, length);
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const generateInvoiceNumber = (): string => {
  const date = new Date();
  const prefix = 'INV';
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const random = crypto.randomInt(100000, 999999).toString();
  return `${prefix}-${year}${month}-${random}`;
};

export const calculatePagination = (
  page: number = 1,
  limit: number = 20,
  total: number = 0
) => {
  const maxLimit = parseInt(process.env.MAX_PAGE_SIZE || '100', 10);
  const safeLimit = Math.min(limit, maxLimit);
  const safePage = Math.max(1, page);
  const skip = (safePage - 1) * safeLimit;
  const pages = Math.ceil(total / safeLimit);

  return {
    page: safePage,
    limit: safeLimit,
    skip,
    pages,
    total,
  };
};

export const parseSort = (sortBy?: string, sortOrder?: string): Record<string, 1 | -1> => {
  const defaultSort = { createdAt: -1 as const };
  if (!sortBy) return defaultSort;
  const order = sortOrder === 'asc' ? 1 : -1;
  return { [sortBy]: order };
};

export const sanitizeUser = (user: any) => {
  if (!user) return null;
  const obj = typeof user.toObject === 'function' ? user.toObject() : { ...user };
  delete obj.password;
  delete obj.refreshToken;
  delete obj.__v;
  return obj;
};

export const maskPhone = (phone: string): string => {
  if (!phone || phone.length < 6) return phone;
  return phone.slice(0, 3) + '****' + phone.slice(-3);
};

export const maskEmail = (email: string): string => {
  if (!email) return email;
  const [name, domain] = email.split('@');
  const maskedName = name.length > 2 ? name[0] + '***' + name[name.length - 1] : name;
  return `${maskedName}@${domain}`;
};