const express = require('express');
const router = express.Router();
const adminAuth = require('../../middleware/adminAuth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const SiteSettings = require('../../models/SiteSettings');

// Set up storage for logo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '..', '..', 'uploads', 'logos');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, `logo-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5000000 }, // 5MB limit for logo
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// @route   GET api/settings
// @desc    Get site settings
// @access  Public
router.get('/', async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings();
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/settings
// @desc    Update site settings
// @access  Private Admin
router.put('/', adminAuth, upload.single('logo'), async (req, res) => {
  try {
    const { title, description } = req.body;
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings();
    }

    // Update fields if provided
    if (title) settings.title = title;
    if (description) settings.description = description;

    // Handle logo upload
    if (req.file) {
      // Delete old logo if exists
      if (settings.logoUrl && settings.logoUrl !== '/logo.png') {
        const oldLogoPath = path.join(__dirname, '..', '..', 'uploads', 'logos', path.basename(settings.logoUrl));
        if (fs.existsSync(oldLogoPath)) {
          fs.unlinkSync(oldLogoPath);
        }
      }
      settings.logoUrl = `/uploads/logos/${req.file.filename}`;
    }

    await settings.save();
    res.json(settings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;