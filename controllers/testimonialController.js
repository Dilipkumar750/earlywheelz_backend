import Testimonial from "../models/Testimonial.js";

// @desc Get all testimonials
// @route GET /api/testimonials
// @access Public
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: testimonials.length,
      data: testimonials
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Get single testimonial
// @route GET /api/testimonials/:id
// @access Public
export const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found"
      });
    }
    
    res.status(200).json({
      success: true,
      data: testimonial
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Create new testimonial
// @route POST /api/testimonials
// @access Admin
export const createTestimonial = async (req, res) => {
  try {
    const { name, role, comment, rating, vehicle, featured } = req.body;
    
    console.log("Received data:", req.body); // Debug log
    
    // Validation
    if (!name || !role || !comment || !rating || !vehicle) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }
    
    const testimonial = new Testimonial({
      name,
      role,
      comment,
      rating: parseInt(rating),
      vehicle,
      featured: featured || false
    });
    
    const savedTestimonial = await testimonial.save();
    
    res.status(201).json({
      success: true,
      message: "Testimonial created successfully",
      data: savedTestimonial
    });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    res.status(500).json({
      success: false,
      message: "Error creating testimonial",
      error: error.message
    });
  }
};

// @desc Update testimonial
// @route PUT /api/testimonials/:id
// @access Admin
export const updateTestimonial = async (req, res) => {
  try {
    const { name, role, comment, rating, vehicle, featured } = req.body;
    
    // Validation
    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }
    
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found"
      });
    }
    
    // Update fields
    testimonial.name = name || testimonial.name;
    testimonial.role = role || testimonial.role;
    testimonial.comment = comment || testimonial.comment;
    testimonial.rating = rating ? parseInt(rating) : testimonial.rating;
    testimonial.vehicle = vehicle || testimonial.vehicle;
    testimonial.featured = featured !== undefined ? featured : testimonial.featured;
    
    const updatedTestimonial = await testimonial.save();
    
    res.status(200).json({
      success: true,
      message: "Testimonial updated successfully",
      data: updatedTestimonial
    });
  } catch (error) {
    console.error("Error updating testimonial:", error);
    res.status(500).json({
      success: false,
      message: "Error updating testimonial",
      error: error.message
    });
  }
};

// @desc Delete testimonial
// @route DELETE /api/testimonials/:id
// @access Admin
export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found"
      });
    }
    
    await Testimonial.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting testimonial",
      error: error.message
    });
  }
};

// @desc Get testimonials statistics
// @route GET /api/testimonials/stats/summary
// @access Public
export const getTestimonialsStats = async (req, res) => {
  try {
    const totalTestimonials = await Testimonial.countDocuments();
    const featuredTestimonials = await Testimonial.countDocuments({ featured: true });
    
    // Calculate average rating
    const ratingStats = await Testimonial.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalRatings: { $sum: 1 }
        }
      }
    ]);
    
    // Get unique vehicles count
    const uniqueVehicles = await Testimonial.distinct('vehicle');
    
    const stats = {
      totalTestimonials,
      featuredTestimonials,
      uniqueVehicles: uniqueVehicles.length,
      averageRating: ratingStats.length > 0 ? Math.round(ratingStats[0].averageRating * 10) / 10 : 0,
      totalRatings: ratingStats.length > 0 ? ratingStats[0].totalRatings : 0
    };
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error("Error fetching testimonials statistics:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching testimonials statistics",
      error: error.message
    });
  }
};