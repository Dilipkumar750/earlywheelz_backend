import Gallery from "../models/Gallery.js";

// @desc Get all gallery items
// @route GET /api/gallery
// @access Public
export const getGalleryItems = async (req, res) => {
  try {
    const galleryItems = await Gallery.find().sort({ createdAt: -1 });
    
    // Convert buffer to base64 for frontend
    const itemsWithImages = galleryItems.map(item => ({
      _id: item._id,
      title: item.title,
      description: item.description,
      category: item.category,
      features: item.features,
      imageUrl: item.image && item.image.data ? 
        `data:${item.image.contentType};base64,${item.image.data.toString('base64')}` : null,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt
    }));
    
    res.status(200).json({
      success: true,
      count: galleryItems.length,
      data: itemsWithImages
    });
  } catch (error) {
    console.error("Error fetching gallery items:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Get single gallery item
// @route GET /api/gallery/:id
// @access Public
export const getGalleryItem = async (req, res) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);
    
    if (!galleryItem) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found"
      });
    }

    // Convert buffer to base64 for frontend
    const itemWithImage = {
      _id: galleryItem._id,
      title: galleryItem.title,
      description: galleryItem.description,
      category: galleryItem.category,
      features: galleryItem.features,
      imageUrl: galleryItem.image && galleryItem.image.data ? 
        `data:${galleryItem.image.contentType};base64,${galleryItem.image.data.toString('base64')}` : null,
      createdAt: galleryItem.createdAt,
      updatedAt: galleryItem.updatedAt
    };
    
    res.status(200).json({
      success: true,
      data: itemWithImage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });
  }
};

// @desc Create new gallery item
// @route POST /api/gallery
// @access Admin
export const createGalleryItem = async (req, res) => {
  try {
    const { title, description, category, features } = req.body;
    
    console.log("Received data:", req.body); // Debug log
    
    // Validation
    if (!title || !category) {
      return res.status(400).json({
        success: false,
        message: "Title and category are required"
      });
    }

    if (!req.files || !req.files.image) {
      return res.status(400).json({
        success: false,
        message: "Image file is required"
      });
    }

    const imageFile = req.files.image;

    // Validate file type
    if (!imageFile.mimetype.startsWith('image/')) {
      return res.status(400).json({
        success: false,
        message: "Only image files are allowed"
      });
    }

    // Validate file size (5MB limit)
    if (imageFile.size > 5 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        message: "Image size should be less than 5MB"
      });
    }

    // Parse features if provided
    let featuresArray = [];
    if (features) {
      featuresArray = typeof features === 'string' 
        ? features.split(',').map(f => f.trim()).filter(f => f)
        : Array.isArray(features) ? features : [];
    }

    const galleryItem = new Gallery({
      title,
      description,
      category,
      features: featuresArray,
      image: {
        data: imageFile.data,
        contentType: imageFile.mimetype,
        filename: imageFile.name
      }
    });

    const savedGalleryItem = await galleryItem.save();
    
    // Convert buffer to base64 for response
    const responseItem = {
      _id: savedGalleryItem._id,
      title: savedGalleryItem.title,
      description: savedGalleryItem.description,
      category: savedGalleryItem.category,
      features: savedGalleryItem.features,
      imageUrl: `data:${savedGalleryItem.image.contentType};base64,${savedGalleryItem.image.data.toString('base64')}`,
      createdAt: savedGalleryItem.createdAt,
      updatedAt: savedGalleryItem.updatedAt
    };
    
    res.status(201).json({
      success: true,
      message: "Gallery item created successfully",
      data: responseItem
    });
  } catch (error) {
    console.error("Error creating gallery item:", error);
    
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
      message: "Error creating gallery item",
      error: error.message
    });
  }
};

// @desc Update gallery item
// @route PUT /api/gallery/:id
// @access Admin
export const updateGalleryItem = async (req, res) => {
  try {
    const { title, description, category, features } = req.body;
    
    const galleryItem = await Gallery.findById(req.params.id);
    
    if (!galleryItem) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found"
      });
    }

    // Parse features if provided
    let featuresArray = galleryItem.features;
    if (features) {
      featuresArray = typeof features === 'string' 
        ? features.split(',').map(f => f.trim()).filter(f => f)
        : Array.isArray(features) ? features : galleryItem.features;
    }

    // Update fields
    galleryItem.title = title || galleryItem.title;
    galleryItem.description = description || galleryItem.description;
    galleryItem.category = category || galleryItem.category;
    galleryItem.features = featuresArray;

    // If new image is uploaded
    if (req.files && req.files.image) {
      const imageFile = req.files.image;

      // Validate file type
      if (!imageFile.mimetype.startsWith('image/')) {
        return res.status(400).json({
          success: false,
          message: "Only image files are allowed"
        });
      }

      // Validate file size (5MB limit)
      if (imageFile.size > 5 * 1024 * 1024) {
        return res.status(400).json({
          success: false,
          message: "Image size should be less than 5MB"
        });
      }

      galleryItem.image = {
        data: imageFile.data,
        contentType: imageFile.mimetype,
        filename: imageFile.name
      };
    }

    const updatedGalleryItem = await galleryItem.save();
    
    // Convert buffer to base64 for response
    const responseItem = {
      _id: updatedGalleryItem._id,
      title: updatedGalleryItem.title,
      description: updatedGalleryItem.description,
      category: updatedGalleryItem.category,
      features: updatedGalleryItem.features,
      imageUrl: `data:${updatedGalleryItem.image.contentType};base64,${updatedGalleryItem.image.data.toString('base64')}`,
      createdAt: updatedGalleryItem.createdAt,
      updatedAt: updatedGalleryItem.updatedAt
    };
    
    res.status(200).json({
      success: true,
      message: "Gallery item updated successfully",
      data: responseItem
    });
  } catch (error) {
    console.error("Error updating gallery item:", error);
    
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
      message: "Error updating gallery item",
      error: error.message
    });
  }
};

// @desc Delete gallery item
// @route DELETE /api/gallery/:id
// @access Admin
export const deleteGalleryItem = async (req, res) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);
    
    if (!galleryItem) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found"
      });
    }
    
    await Gallery.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: "Gallery item deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting gallery item:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting gallery item",
      error: error.message
    });
  }
};