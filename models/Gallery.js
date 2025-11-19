import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    maxlength: [100, "Title cannot be more than 100 characters"]
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, "Description cannot be more than 500 characters"]
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: ["Sedan", "SUV", "Hatchback", "E-Vehicle"]
  },
  features: [{
    type: String,
    trim: true
  }],
  image: {
    data: Buffer,
    contentType: String,
    filename: String
  }
}, {
  timestamps: true
});

// Create indexes for better performance
gallerySchema.index({ category: 1, createdAt: -1 });

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;