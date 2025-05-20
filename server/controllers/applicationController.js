// controllers/applicationController.js
const Application = require('../models/Application');

/**
 * Submit a new program application
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.submitApplication = async (req, res) => {
  try {
    const { fullName, email, phone, program, message } = req.body;
    
    // Create new application
    const application = new Application({
      fullName,
      email,
      phone,
      program,
      message: message || ''
    });
    
    // Save application to database
    await application.save();
    
    // Send success response
    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: {
        id: application._id,
        program: application.program
      }
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    // Handle server errors
    console.error('Error submitting application:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing your application'
    });
  }
};

/**
 * Get all applications
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getApplications = async (req, res) => {
  try {
    // In production, this route would be protected by auth middleware
    const applications = await Application.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching applications'
    });
  }
};

/**
 * Get applications by program
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getApplicationsByProgram = async (req, res) => {
  try {
    const { program } = req.params;
    
    // Validate program name
    const validPrograms = ['Computer', 'Hairdressing', 'Tailoring'];
    if (!validPrograms.includes(program)) {
      return res.status(400).json({
        success: false,
        message: `Invalid program. Must be one of: ${validPrograms.join(', ')}`
      });
    }
    
    // Find applications by program
    const applications = await Application.find({ program }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    console.error('Error fetching applications by program:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching applications'
    });
  }
};

/**
 * Update application status
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate status
    const validStatuses = ['pending', 'approved', 'rejected', 'waitlisted'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }
    
    // Find and update application
    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Application status updated',
      data: application
    });
  } catch (error) {
    console.error('Error updating application status:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating application'
    });
  }
};