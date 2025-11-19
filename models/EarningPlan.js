import mongoose from "mongoose";

const earningPlanSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
  },
  earnings: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: "🚗",
  },
  vehicles: [
    {
      type: String,
    },
  ],
  popular: {
    type: Boolean,
    default: false,
  },
});

const EarningPlan = mongoose.model("EarningPlan", earningPlanSchema);

export default EarningPlan;
