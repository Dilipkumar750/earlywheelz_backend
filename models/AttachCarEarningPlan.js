import mongoose from "mongoose";

const attachCarEarningPlanSchema = new mongoose.Schema({
  plan: {
    type: String,
    required: [true, "Plan name is required"],
    trim: true,
    maxlength: [50, "Plan name cannot be more than 50 characters"]
  },
  amount: {
    type: String,
    required: [true, "Amount is required"],
    trim: true,
    maxlength: [100, "Amount cannot be more than 100 characters"]
  },
  duration: {
    type: String,
    required: [true, "Duration is required"],
    enum: ["Per Month", "Per Week", "Per Day", "Quarterly", "Yearly"]
  },
  features: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  }
}, {
  timestamps: true
});

// Create indexes for better performance
attachCarEarningPlanSchema.index({ status: 1, createdAt: -1 });

const AttachCarEarningPlan = mongoose.model("AttachCarEarningPlan", attachCarEarningPlanSchema);

export default AttachCarEarningPlan;