import AttachCarEarningPlan from "../models/AttachCarEarningPlan.js";

// @desc Get all earning plans
// @route GET /api/earning-plans
// @access Public
export const getAttachCarEarningPlans = async (req, res) => {
  try {
    const plans = await AttachCarEarningPlan.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    console.error("Error fetching earning plans:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Get single earning plan
// @route GET /api/earning-plans/:id
// @access Public
export const getAttachCarEarningPlan = async (req, res) => {
  try {
    const plan = await AttachCarEarningPlan.findById(req.params.id);
    
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Earning plan not found"
      });
    }
    
    res.status(200).json({
      success: true,
      data: plan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Create new earning plan
// @route POST /api/earning-plans
// @access Admin
export const createAttachCarEarningPlan = async (req, res) => {
  try {
    const { plan, amount, duration, features } = req.body;
    
    // Validation
    if (!plan || !amount || !duration) {
      return res.status(400).json({
        success: false,
        message: "Plan name, amount and duration are required"
      });
    }

    // Parse features if provided
    let featuresArray = [];
    if (features) {
      featuresArray = Array.isArray(features) ? features : 
        features.split(',').map(f => f.trim()).filter(f => f);
    }

    const attachCarEarningPlan = new AttachCarEarningPlan({
      plan,
      amount,
      duration,
      features: featuresArray
    });

    const savedPlan = await attachCarEarningPlan.save();
    
    res.status(201).json({
      success: true,
      message: "Earning plan created successfully",
      data: savedPlan
    });
  } catch (error) {
    console.error("Error creating earning plan:", error);
    
    // Mongoose validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Error creating earning plan",
      error: error.message
    });
  }
};

// @desc Update earning plan
// @route PUT /api/earning-plans/:id
// @access Admin
export const updateAttachCarEarningPlan = async (req, res) => {
  try {
    const { plan, amount, duration, features } = req.body;
    
    const existingPlan = await AttachCarEarningPlan.findById(req.params.id);
    
    if (!existingPlan) {
      return res.status(404).json({
        success: false,
        message: "Earning plan not found"
      });
    }

    // Parse features if provided
    let featuresArray = existingPlan.features;
    if (features) {
      featuresArray = Array.isArray(features) ? features : 
        features.split(',').map(f => f.trim()).filter(f => f);
    }

    // Update fields
    const updateData = {
      plan: plan || existingPlan.plan,
      amount: amount || existingPlan.amount,
      duration: duration || existingPlan.duration,
      features: featuresArray
    };

    const updatedPlan = await AttachCarEarningPlan.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      message: "Earning plan updated successfully",
      data: updatedPlan
    });
  } catch (error) {
    console.error("Error updating earning plan:", error);
    
    // Mongoose validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    res.status(500).json({
      success: false,
      message: "Error updating earning plan",
      error: error.message
    });
  }
};

// @desc Delete earning plan
// @route DELETE /api/earning-plans/:id
// @access Admin
export const deleteAttachCarEarningPlan = async (req, res) => {
  try {
    const plan = await AttachCarEarningPlan.findById(req.params.id);
    
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Earning plan not found"
      });
    }
    
    await AttachCarEarningPlan.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: "Earning plan deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting earning plan:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting earning plan",
      error: error.message
    });
  }
};

// @desc Toggle plan status
// @route PATCH /api/earning-plans/:id/toggle-status
// @access Admin
export const toggleAttachCarEarningPlanStatus = async (req, res) => {
  try {
    const plan = await AttachCarEarningPlan.findById(req.params.id);
    
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: "Earning plan not found"
      });
    }

    const newStatus = plan.status === "active" ? "inactive" : "active";
    
    const updatedPlan = await AttachCarEarningPlan.findByIdAndUpdate(
      req.params.id,
      { status: newStatus },
      { new: true }
    );
    
    res.status(200).json({
      success: true,
      message: `Plan ${newStatus} successfully`,
      data: updatedPlan
    });
  } catch (error) {
    console.error("Error toggling plan status:", error);
    res.status(500).json({
      success: false,
      message: "Error toggling plan status",
      error: error.message
    });
  }
};