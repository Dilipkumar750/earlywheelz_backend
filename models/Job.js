import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [100, 'Job title cannot exceed 100 characters']
  },
  department: {
    type: String,
    required: [true, 'Department is required'],
    enum: ['Operations', 'Customer Service', 'Sales', 'Maintenance', 'HR', 'Finance', 'Technology']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    enum: ['Chennai', 'Bangalore', 'Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Kolkata']
  },
  experience: {
    type: String,
    required: [true, 'Experience level is required'],
    enum: ['0-1 Years', '1-3 Years', '3-6 Years', '6+ Years']
  },
  type: {
    type: String,
    required: [true, 'Job type is required'],
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
    default: 'Full-time'
  },
  salary: {
    type: String,
    required: [true, 'Salary information is required'],
    trim: true,
    maxlength: [50, 'Salary cannot exceed 50 characters']
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  requirements: [{
    type: String,
    required: [true, 'At least one requirement is needed']
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'closed'],
    default: 'active'
  },
  applications: {
    type: Number,
    default: 0,
    min: 0
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  deadline: {
    type: Date,
    required: [true, 'Application deadline is required']
  }
}, {
  timestamps: true
});

export default mongoose.model('Job', jobSchema);