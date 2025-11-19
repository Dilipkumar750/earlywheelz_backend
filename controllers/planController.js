import EarningPlan from "../models/EarningPlan.js";

// @desc Get all earning plans
// @route GET /api/plans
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
// @route POST /api/plans
// @access Admin
export const addEarningPlan = async (req, res) => {
  try {
    const { type, earnings, vehicles, popular } = req.body;
    
    // Validate required fields
    if (!type || !earnings || !vehicles) {
      return res.status(400).json({ message: "Type, earnings, and vehicles are required" });
    }

    const newPlan = new EarningPlan({ 
      type, 
      earnings, 
      vehicles: Array.isArray(vehicles) ? vehicles : [vehicles], 
      popular: popular || false 
    });
    
    const savedPlan = await newPlan.save();
    res.status(201).json(savedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error adding plan", error: error.message });
  }
};

// @desc Update an earning plan
// @route PUT /api/plans/:id
// @access Admin
export const updateEarningPlan = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, earnings, vehicles, popular } = req.body;

    // Validate required fields
    if (!type || !earnings || !vehicles) {
      return res.status(400).json({ message: "Type, earnings, and vehicles are required" });
    }

    const updatedPlan = await EarningPlan.findByIdAndUpdate(
      id,
      { 
        type, 
        earnings, 
        vehicles: Array.isArray(vehicles) ? vehicles : [vehicles], 
        popular: popular || false 
      },
      { new: true, runValidators: true }
    );

    if (!updatedPlan) {
      return res.status(404).json({ message: "Earning plan not found" });
    }

    res.status(200).json(updatedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error updating plan", error: error.message });
  }
};

// @desc Delete an earning plan
// @route DELETE /api/plans/:id
// @access Admin
export const deleteEarningPlan = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPlan = await EarningPlan.findByIdAndDelete(id);

    if (!deletedPlan) {
      return res.status(404).json({ message: "Earning plan not found" });
    }

    res.status(200).json({ message: "Earning plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting plan", error: error.message });
  }
};