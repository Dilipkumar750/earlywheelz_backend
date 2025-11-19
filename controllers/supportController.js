import SupportRequest from '../models/SupportRequest.js';

// Create new support request
export const createSupportRequest = async (req, res) => {
  try {
    console.log('Received support request:', req.body);
    
    const { name, email, phone, issueType, message } = req.body;

    // Validate required fields
    if (!name || !email || !phone || !issueType || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Create new support request
    const supportRequest = new SupportRequest({
      name,
      email,
      phone,
      issueType,
      message
    });

    await supportRequest.save();

    console.log('Support request saved:', supportRequest);

    res.status(201).json({
      success: true,
      message: 'Support request submitted successfully',
      data: supportRequest
    });

  } catch (error) {
    console.error('Error creating support request:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all support requests
export const getSupportRequests = async (req, res) => {
  try {
    const supportRequests = await SupportRequest.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: supportRequests
    });

  } catch (error) {
    console.error('Error fetching support requests:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get single support request by ID
export const getSupportRequestById = async (req, res) => {
  try {
    const { id } = req.params;
    const supportRequest = await SupportRequest.findById(id);
    
    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: 'Support request not found'
      });
    }

    res.status(200).json({
      success: true,
      data: supportRequest
    });

  } catch (error) {
    console.error('Error fetching support request:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update support request status
export const updateSupportRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const supportRequest = await SupportRequest.findByIdAndUpdate(
      id,
      { status, lastUpdated: new Date() },
      { new: true, runValidators: true }
    );

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: 'Support request not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Support request updated successfully',
      data: supportRequest
    });

  } catch (error) {
    console.error('Error updating support request:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Delete support request
export const deleteSupportRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const supportRequest = await SupportRequest.findByIdAndDelete(id);

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: 'Support request not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Support request deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting support request:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get support statistics
export const getSupportStats = async (req, res) => {
  try {
    const totalRequests = await SupportRequest.countDocuments();
    const pendingRequests = await SupportRequest.countDocuments({ status: 'pending' });
    const resolvedRequests = await SupportRequest.countDocuments({ status: 'resolved' });
    const paymentIssues = await SupportRequest.countDocuments({ issueType: 'payments' });

    res.status(200).json({
      success: true,
      data: {
        totalRequests,
        pendingRequests,
        resolvedRequests,
        paymentIssues
      }
    });

  } catch (error) {
    console.error('Error fetching support statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};