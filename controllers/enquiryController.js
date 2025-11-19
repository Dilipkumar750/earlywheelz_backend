import Enquiry from '../models/Enquiry.js';

// Create new enquiry
export const createEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      carModel,
      carYear,
      carNumber,
      attachmentType = 'monthly'
    } = req.body;

    // Simple validation
    if (!name || !email || !phone || !carModel || !carYear || !carNumber) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const enquiry = new Enquiry({
      name,
      email,
      phone,
      carModel,
      carYear,
      carNumber,
      attachmentType
    });

    await enquiry.save();

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: { enquiry }
    });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get all enquiries
export const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: { enquiries }
    });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Get enquiry statistics
export const getEnquiryStats = async (req, res) => {
  try {
    const total = await Enquiry.countDocuments();
    const pending = await Enquiry.countDocuments({ status: 'pending' });
    const contacted = await Enquiry.countDocuments({ status: 'contacted' });
    const approved = await Enquiry.countDocuments({ status: 'approved' });
    const rejected = await Enquiry.countDocuments({ status: 'rejected' });

    res.json({
      success: true,
      data: {
        total,
        pending,
        contacted,
        approved,
        rejected
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Update enquiry status
export const updateEnquiryStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.json({
      success: true,
      message: 'Status updated',
      data: { enquiry }
    });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Delete enquiry
export const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    const enquiry = await Enquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found'
      });
    }

    res.json({
      success: true,
      message: 'Enquiry deleted'
    });
  } catch (error) {
    console.error('Error deleting enquiry:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};