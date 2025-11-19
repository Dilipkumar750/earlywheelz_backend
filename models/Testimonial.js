import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    maxlength: [100, "Name cannot be more than 100 characters"]
  },
  role: {
    type: String,
    required: [true, "Role is required"],
    trim: true,
    maxlength: [100, "Role cannot be more than 100 characters"]
  },
  comment: {
    type: String,
    required: [true, "Comment is required"],
    trim: true,
    maxlength: [500, "Comment cannot be more than 500 characters"]
  },
  rating: {
    type: Number,
    required: [true, "Rating is required"],
    min: [1, "Rating must be at least 1"],
    max: [5, "Rating cannot be more than 5"]
  },
  vehicle: {
    type: String,
    required: [true, "Vehicle is required"],
    trim: true,
    maxlength: [50, "Vehicle cannot be more than 50 characters"]
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create index for better performance
testimonialSchema.index({ featured: -1, createdAt: -1 });

const Testimonial = mongoose.model("Testimonial", testimonialSchema);

export default Testimonial;