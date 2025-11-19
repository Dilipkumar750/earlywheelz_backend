import express from 'express';
import {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob
} from '../controllers/jobController.js';

const router = express.Router();

// GET /api/jobs - Get all jobs
router.get('/', getJobs);

// GET /api/jobs/:id - Get single job
router.get('/:id', getJob);

// POST /api/jobs - Create new job
router.post('/', createJob);

// PUT /api/jobs/:id - Update job
router.put('/:id', updateJob);

// DELETE /api/jobs/:id - Delete job
router.delete('/:id', deleteJob);

export default router;