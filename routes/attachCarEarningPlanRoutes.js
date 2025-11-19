import express from "express";
import {
  getAttachCarEarningPlans,
  getAttachCarEarningPlan,
  createAttachCarEarningPlan,
  updateAttachCarEarningPlan,
  deleteAttachCarEarningPlan,
  toggleAttachCarEarningPlanStatus
} from "../controllers/attachCarEarningPlanController.js";

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Earning plans route is working!" });
});

// Public routes
router.get("/", getAttachCarEarningPlans);
router.get("/:id", getAttachCarEarningPlan);

// Admin routes
router.post("/", createAttachCarEarningPlan);
router.put("/:id", updateAttachCarEarningPlan);
router.patch("/:id/toggle-status", toggleAttachCarEarningPlanStatus);
router.delete("/:id", deleteAttachCarEarningPlan);

export default router;