import multer from 'multer';
import path from 'path';
import { Request } from 'express';
import { sendError } from '../utils/response';

const MAX_FILE_SIZE = parseInt(process.env.UPLOAD_MAX_FILE_SIZE || '5242880', 10);
const MAX_FILES = parseInt(process.env.UPLOAD_MAX_FILES || '5', 10);

const ALLOWED_IMAGES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_DOCS = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const ALLOWED_FILES = [...ALLOWED_IMAGES, ...ALLOWED_DOCS];

const storage = multer.memoryStorage();

const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (ALLOWED_FILES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${file.mimetype} is not allowed`));
  }
};

export const uploadSingle = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE },
}).single('file');

export const uploadMultiple = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
}).array('files', MAX_FILES);

export const uploadSingleImage = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: MAX_FILE_SIZE },
}).single('image');

export const uploadMultipleImages = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: MAX_FILE_SIZE, files: MAX_FILES },
}).array('images', MAX_FILES);

export const uploadAvatar = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
  limits: { fileSize: 2 * 1024 * 1024 },
}).single('avatar');