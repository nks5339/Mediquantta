const express = require('express');
const router = express.Router();
const companyInfo = require('../data/companyInfo.json');

// Get company information
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      company: companyInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching company information',
      error: error.message
    });
  }
});

// Get contact information
router.get('/contact', (req, res) => {
  try {
    res.json({
      success: true,
      contact: companyInfo.contact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contact information',
      error: error.message
    });
  }
});

// Get about information
router.get('/about', (req, res) => {
  try {
    res.json({
      success: true,
      about: companyInfo.about,
      mission: companyInfo.mission,
      vision: companyInfo.vision,
      coreValues: companyInfo.coreValues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching about information',
      error: error.message
    });
  }
});

// Submit contact form
router.post('/contact', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    // In production, send email or save to database
    console.log('Contact form submission:', { name, email, phone, subject, message });
    
    res.json({
      success: true,
      message: 'Thank you for contacting us. We will get back to you soon!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting contact form',
      error: error.message
    });
  }
});

module.exports = router;