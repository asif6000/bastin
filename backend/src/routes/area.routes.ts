import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validateBody } from '../middleware/validate';
import { z } from 'zod';
import {
  createArea,
  getAreas,
  getAreaById,
  updateArea,
  deleteArea,
} from '../controllers/area.controller';

const router = Router();

const zoneSchema = z.object({
  name: z.string().min(1),
  isActive: z.boolean().optional().default(true),
  coordinates: z.object({
    lat: z.number().optional().default(0),
    lng: z.number().optional().default(0),
  }).optional(),
  deliveryCharge: z.number().min(0).optional().default(0),
  minOrderAmount: z.number().min(0).optional().default(0),
  estimatedTime: z.number().min(0).optional().default(60),
});

const areaSchema = z.object({
  city: z.string().min(1),
  zones: z.array(zoneSchema).optional().default([]),
  isActive: z.boolean().optional().default(true),
});

router.post('/', authenticate, authorize('super_admin', 'admin'), validateBody(areaSchema), createArea);
router.get('/', getAreas);
router.get('/:id', getAreaById);
router.put('/:id', authenticate, authorize('super_admin', 'admin'), validateBody(areaSchema.partial()), updateArea);
router.delete('/:id', authenticate, authorize('super_admin', 'admin'), deleteArea);

export default router;
