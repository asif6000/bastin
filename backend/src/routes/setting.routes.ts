import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  getSettings,
  getSettingByKey,
  updateSetting,
  createSetting,
  getPublicSettings,
} from '../controllers/setting.controller';

const router = Router();

const settingSchema = z.object({
  key: z.string().min(1),
  value: z.any(),
  group: z.string().optional().default('general'),
  description: z.string().optional().default(''),
  isPublic: z.boolean().optional().default(false),
});

router.get('/public', getPublicSettings);

router.get('/:key', getSettingByKey);

router.use(authenticate, authorize('super_admin', 'admin'));

router.get('/', getSettings);
router.put('/:key', validateBody(settingSchema), updateSetting);
router.post('/', validateBody(settingSchema), createSetting);

export default router;
