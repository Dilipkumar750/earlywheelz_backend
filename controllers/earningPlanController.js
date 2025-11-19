import EarningPlan from "../models/EarningPlan.js";

// @desc Get all earning plans
// @route GET /api/earning-plans
// @access Public
export const getEarningPlans = async (req, res) => {
  try {
    const plans = await EarningPlan.find();
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc Add a new earning plan
// @route POST /api/earning-plans
// @access Admin
export const addEarningPlan = async (req, res) => {
  try {
    const { type, earnings, icon, vehicles, popular } = req.body;
    const newPlan = new EarningPlan({ type, earnings, icon, vehicles, popular });
    const savedPlan = await newPlan.save();
    res.status(201).json(savedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error adding plan", error: error.message });
  }
};
export const deleteEarningPlan = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await EarningPlan.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.status(200).json({ message: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting plan", error: error.message });
  }
};
export const updateEarningPlan = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedPlan = await EarningPlan.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedPlan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.status(200).json(updatedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error updating plan", error: error.message });
  }
};
