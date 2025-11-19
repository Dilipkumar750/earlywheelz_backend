import express from "express";
import {
  getGalleryItems,
  getGalleryItem,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem
} from "../controllers/galleryController.js";

const router = express.Router();

// Public routes
router.get("/", getGalleryItems);
router.get("/:id", getGalleryItem);

// Admin routes
router.post("/", createGalleryItem);
router.put("/:id", updateGalleryItem);
router.delete("/:id", deleteGalleryItem);

export default router;