import express from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiryStats,
  updateEnquiryStatus,
  deleteEnquiry
} from '../controllers/enquiryController.js';

const router = express.Router();

// POST /api/enquiries - Create new enquiry
router.post('/', createEnquiry);

// GET /api/enquiries - Get all enquiries
router.get('/', getEnquiries);

// GET /api/enquiries/stats/overview - Get statistics
router.get('/stats/overview', getEnquiryStats);

// PATCH /api/enquiries/:id/status - Update enquiry status
router.patch('/:id/status', updateEnquiryStatus);

// DELETE /api/enquiries/:id - Delete enquiry
router.delete('/:id', deleteEnquiry);

export default router;