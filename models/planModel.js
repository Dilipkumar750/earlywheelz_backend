import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    earnings: { type: String, required: true },
    vehicles: [{ type: String, required: true }],
    popular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Plan", planSchema);
