import mongoose from 'mongoose';

const supportRequestSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  issueType: {
    type: String,
    required: [true, 'Issue type is required'],
    enum: [
      'car-attachment',
      'payments',
      'technical',
      'vehicle',
      'driver',
      'documentation',
      'other'
    ]
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'resolved'],
    default: 'pending'
  },
  submittedDate: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  submittedTime: {
    type: String,
    default: () => new Date().toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    })
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export default mongoose.model('SupportRequest', supportRequestSchema);