import { Express } from 'express';
import authRoutes from './auth.routes';
import serviceRoutes from './service.routes';
import bookingRoutes from './booking.routes';
import paymentRoutes from './payment.routes';
import adminRoutes from './admin.routes';
import employeeRoutes from './employee.routes';
import couponRoutes from './coupon.routes';
import offerRoutes from './offer.routes';
import walletRoutes from './wallet.routes';
import invoiceRoutes from './invoice.routes';
import reviewRoutes from './review.routes';
import notificationRoutes from './notification.routes';
import cmsRoutes from './cms.routes';
import areaRoutes from './area.routes';
import settingRoutes from './setting.routes';
import reportRoutes from './report.routes';
import subscriptionRoutes from './subscription.routes';
import wishlistRoutes from './wishlist.routes';
import chatRoutes from './chat.routes';
import uploadRoutes from './upload.routes';

const API_PREFIX = process.env.API_PREFIX || '/api/v1';

const mountRoutes = (app: Express): void => {
  app.use(`${API_PREFIX}/auth`, authRoutes);
  app.use(`${API_PREFIX}/services`, serviceRoutes);
  app.use(`${API_PREFIX}/bookings`, bookingRoutes);
  app.use(`${API_PREFIX}/payments`, paymentRoutes);
  app.use(`${API_PREFIX}/admin`, adminRoutes);
  app.use(`${API_PREFIX}/employees`, employeeRoutes);
  app.use(`${API_PREFIX}/coupons`, couponRoutes);
  app.use(`${API_PREFIX}/offers`, offerRoutes);
  app.use(`${API_PREFIX}/wallet`, walletRoutes);
  app.use(`${API_PREFIX}/invoices`, invoiceRoutes);
  app.use(`${API_PREFIX}/reviews`, reviewRoutes);
  app.use(`${API_PREFIX}/notifications`, notificationRoutes);
  app.use(`${API_PREFIX}/cms`, cmsRoutes);
  app.use(`${API_PREFIX}/upload`, uploadRoutes);
  app.use(`${API_PREFIX}/areas`, areaRoutes);
  app.use(`${API_PREFIX}/settings`, settingRoutes);
  app.use(`${API_PREFIX}/reports`, reportRoutes);
  app.use(`${API_PREFIX}/subscriptions`, subscriptionRoutes);
  app.use(`${API_PREFIX}/wishlist`, wishlistRoutes);
  app.use(`${API_PREFIX}/chat`, chatRoutes);
};

export default mountRoutes;
