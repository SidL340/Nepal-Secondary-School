const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const SchoolInfo = require('../models/SchoolInfo');
const Course = require('../models/Course');
const Teacher = require('../models/Teacher');
const Notice = require('../models/Notice');
const Event = require('../models/Event');
const Contact = require('../models/Contact');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.admin = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Stats Route - for dashboard
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const [courses, teachers, notices, events, contacts] = await Promise.all([
      Course.countDocuments(),
      Teacher.countDocuments(),
      Notice.countDocuments(),
      Event.countDocuments(),
      Contact.countDocuments({ isRead: false })
    ]);
    res.json({ courses, teachers, notices, events, unreadContacts: contacts });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// School Info Routes
router.get('/school-info', authMiddleware, async (req, res) => {
  try {
    const schoolInfo = await SchoolInfo.findOne() || {};
    res.json(schoolInfo);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/school-info', authMiddleware, upload.single('logo'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.logo = req.file.filename;
    }
    // Parse socialLinks if it's a string
    if (data.socialLinks && typeof data.socialLinks === 'string') {
      try { data.socialLinks = JSON.parse(data.socialLinks); } catch(e) {}
    }
    data.updatedAt = new Date();
    const schoolInfo = await SchoolInfo.findOneAndUpdate(
      {},
      data,
      { upsert: true, new: true }
    );
    res.json(schoolInfo);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Upload multiple gallery images
router.post('/school-info/images', authMiddleware, upload.array('images', 20), async (req, res) => {
  try {
    const filenames = req.files.map(f => f.filename);
    const schoolInfo = await SchoolInfo.findOneAndUpdate(
      {},
      { $push: { images: { $each: filenames } } },
      { upsert: true, new: true }
    );
    res.json(schoolInfo);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a gallery image
router.delete('/school-info/images/:filename', authMiddleware, async (req, res) => {
  try {
    const { filename } = req.params;
    await SchoolInfo.findOneAndUpdate(
      {},
      { $pull: { images: filename } }
    );
    // Try to delete the file too
    const filePath = path.join(__dirname, '../uploads', filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


router.get('/courses', authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/courses', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.image = req.file.filename;
    }
    
    const course = new Course(data);
    await course.save();
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/courses/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.image = req.file.filename;
    }
    
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );
    
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/courses/:id', authMiddleware, async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Teacher Routes
router.get('/teachers', authMiddleware, async (req, res) => {
  try {
    const teachers = await Teacher.find().sort({ order: 1, createdAt: -1 });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/teachers', authMiddleware, upload.single('photo'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.photo = req.file.filename;
    }
    
    const teacher = new Teacher(data);
    await teacher.save();
    
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/teachers/:id', authMiddleware, upload.single('photo'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.photo = req.file.filename;
    }
    
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );
    
    res.json(teacher);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/teachers/:id', authMiddleware, async (req, res) => {
  try {
    await Teacher.findByIdAndDelete(req.params.id);
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Notice Routes
router.get('/notices', authMiddleware, async (req, res) => {
  try {
    const notices = await Notice.find().sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/notices', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.file = req.file.filename;
    }
    
    const notice = new Notice(data);
    await notice.save();
    
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/notices/:id', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.file = req.file.filename;
    }
    
    const notice = await Notice.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );
    
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/notices/:id', authMiddleware, async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Event Routes
router.get('/events', authMiddleware, async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/events', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.image = req.file.filename;
    }
    
    const event = new Event(data);
    await event.save();
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/events/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const data = req.body;
    if (req.file) {
      data.image = req.file.filename;
    }
    
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/events/:id', authMiddleware, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Contact Messages Routes
router.get('/contacts', authMiddleware, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/contacts/:id/read', authMiddleware, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    
    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/contacts/:id', authMiddleware, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
