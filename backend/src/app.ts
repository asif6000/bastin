import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'path';
import { generalLimiter } from './middleware/rateLimiter';
import { errorHandler, notFound } from './middleware/errorHandler';
import { configureCloudinary } from './config/cloudinary';
import { initializeFirebase } from './config/firebase';
import mountRoutes from './routes';

const app = express();

configureCloudinary();
initializeFirebase();

if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(morgan('dev'));

const API_PREFIX = process.env.API_PREFIX || '/api/v1';
app.use((req, res, next) => {
  if (req.path === `${API_PREFIX}/payments/stripe-webhook`) {
    express.raw({ type: 'application/json' })(req, res, next);
  } else {
    express.json({ limit: '10mb' })(req, res, next);
  }
});

app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use(generalLimiter);

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

mountRoutes(app);

app.use(notFound);
app.use(errorHandler);

export default app;
