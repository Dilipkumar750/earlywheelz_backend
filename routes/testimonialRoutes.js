import express from "express";
import {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getTestimonialsStats
} from "../controllers/testimonialController.js";

const router = express.Router();

// Public routes
router.get("/", getTestimonials);
router.get("/stats/summary", getTestimonialsStats);
router.get("/:id", getTestimonial);

// Admin routes
router.post("/", createTestimonial);
router.put("/:id", updateTestimonial);
router.delete("/:id", deleteTestimonial);

export default router;