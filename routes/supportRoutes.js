import express from 'express';
import {
  createSupportRequest,
  getSupportRequests,
  getSupportRequestById,
  updateSupportRequest,
  deleteSupportRequest,
  getSupportStats
} from '../controllers/supportController.js';

const router = express.Router();

// Support request routes
router.post('/', createSupportRequest);
router.get('/', getSupportRequests);
router.get('/stats', getSupportStats);
router.get('/:id', getSupportRequestById);
router.put('/:id', updateSupportRequest);
router.delete('/:id', deleteSupportRequest);

export default router;