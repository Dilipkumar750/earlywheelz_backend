import express from "express";
import { 
  getEarningPlans, 
  addEarningPlan, 
  updateEarningPlan, 
  deleteEarningPlan 
} from "../controllers/earningPlanController.js";

const router = express.Router();

router.get("/", getEarningPlans);
router.post("/", addEarningPlan);
router.put("/:id", updateEarningPlan);
router.delete("/:id", deleteEarningPlan);

export default router;