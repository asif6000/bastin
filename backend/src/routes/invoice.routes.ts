import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roleCheck';
import { generateInvoice, getInvoices, getInvoiceById, downloadInvoicePDF } from '../controllers/invoice.controller';

const router = Router();

router.post('/generate', authenticate, authorize('super_admin', 'admin'), generateInvoice);
router.get('/', authenticate, getInvoices);
router.get('/:id', authenticate, getInvoiceById);
router.get('/:id/pdf', authenticate, downloadInvoicePDF);

export default router;
