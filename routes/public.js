const express = require('express');
const SchoolInfo = require('../models/SchoolInfo');
const Course = require('../models/Course');
const Teacher = require('../models/Teacher');
const Notice = require('../models/Notice');
const Event = require('../models/Event');
const Contact = require('../models/Contact');

const router = express.Router();

// Get School Info
router.get('/school-info', async (req, res) => {
  try {
    const schoolInfo = await SchoolInfo.findOne() || {
      name: 'Nepal Secondary School',
      address: 'Bishrampur Brindaban 02 Rautahat Nepal'
    };
    res.json(schoolInfo);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Active Courses
router.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Active Teachers
router.get('/teachers', async (req, res) => {
  try {
    const teachers = await Teacher.find({ isActive: true }).sort({ order: 1, createdAt: -1 });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Active Notices
router.get('/notices', async (req, res) => {
  try {
    const notices = await Notice.find({ 
      isActive: true,
      $or: [
        { expiryDate: { $exists: false } },
        { expiryDate: { $gt: new Date() } }
      ]
    }).sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Splash Notices
router.get('/splash-notices', async (req, res) => {
  try {
    const notices = await Notice.find({ 
      isActive: true,
      isSplash: true,
      $or: [
        { expiryDate: { $exists: false } },
        { expiryDate: { $gt: new Date() } }
      ]
    }).sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Upcoming Events
router.get('/events', async (req, res) => {
  try {
    const events = await Event.find({ 
      isActive: true,
      date: { $gte: new Date() }
    }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit Contact Form
router.post('/contact', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: 'Contact form submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
