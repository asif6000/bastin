import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { validate } from '../middleware/validate';
import { uploadSingleImage } from '../middleware/upload';
import {
  createServiceSchema,
  updateServiceSchema,
  createCategorySchema,
  updateCategorySchema,
} from '../validators/service.validator';
import {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  addSubCategory,
} from '../controllers/service.controller';

const router = Router();

router.post('/categories', authenticate, authorize('super_admin', 'admin'), validate(createCategorySchema), createCategory);
router.get('/categories', getCategories);
router.get('/categories/:id', getCategoryById);
router.put('/categories/:id', authenticate, authorize('super_admin', 'admin'), validate(updateCategorySchema), updateCategory);
router.delete('/categories/:id', authenticate, authorize('super_admin', 'admin'), deleteCategory);
router.post('/categories/:id/subcategories', authenticate, authorize('super_admin', 'admin'), addSubCategory);

router.post('/', authenticate, authorize('super_admin', 'admin'), uploadSingleImage, validate(createServiceSchema), createService);
router.get('/', getServices);
router.get('/:id', getServiceById);
router.put('/:id', authenticate, authorize('super_admin', 'admin'), uploadSingleImage, validate(updateServiceSchema), updateService);
router.delete('/:id', authenticate, authorize('super_admin', 'admin'), deleteService);

export default router;
