import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { uploadSingleImage } from '../middleware/upload';
import { uploadToCloudinary } from '../services/upload.service';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

const router = Router();

router.post('/', authenticate, authorize('super_admin', 'admin'), uploadSingleImage, async (req: any, res: any) => {
  try {
    if (!req.file) {
      sendError(res, 'No file provided', 400);
      return;
    }
    const result = await uploadToCloudinary(req.file, 'hero-slides');
    sendSuccess(res, { url: result.url, publicId: result.publicId }, 'File uploaded');
  } catch (error: any) {
    logger.error(`Upload error: ${error.message}`);
    sendError(res, error.message);
  }
});

export default router;
