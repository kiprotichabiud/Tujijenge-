import express from 'express';
const router = express.Router();
import Application from '../models/application.js';

// Middleware to validate application data
const validateApplicationData = (req, res, next) => {
  const { fullName, email, phone, program } = req.body;
  
  if (!fullName || !email || !phone || !program) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: fullName, email, phone, program'
    });
  }
  
  next();
};

/**
 * @route   POST /api/applications
 * @desc    Submit a new program application
 * @access  Public
 */
router.post('/', validateApplicationData, async (req, res) => {
  try {
    const { fullName, email, phone, program, message } = req.body;
    
    const application = new Application({
      fullName,
      email,
      phone,
      program,
      message: message || '',
      status: 'pending'
    });
    
    await application.save();
    
    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: {
        id: application._id,
        program: application.program,
        status: application.status
      }
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }
    
    console.error('Error submitting application:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing your application'
    });
  }
});

// ... rest of your routes remain the same ...

export default router;