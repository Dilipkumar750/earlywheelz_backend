import express from "express";
import { getEarningPlans, addEarningPlan } from "../controllers/earningPlanController.js";

const router = express.Router();

router.get("/", getEarningPlans);
router.post("/", addEarningPlan);

export default router;
