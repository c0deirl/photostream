const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const Photo = require('../../models/Photo');
const User = require('../../models/User');

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

// Check file type
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|mp4|mov|avi/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb('Error: Images and videos only!');
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 20000000 }, // 20MB limit
  fileFilter
});

// @route   POST api/photos
// @desc    Upload a photo
// @access  Private
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    const newPhoto = new Photo({
      user: req.user.id,
      filename: req.file.filename,
      originalname: req.file.originalname,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
      caption: req.body.caption || ''
    });

    const photo = await newPhoto.save();
    res.json(photo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/photos
// @desc    Get all photos
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const photos = await Photo.find().sort({ date: -1 }).populate('user', ['name', 'avatar']);
    res.json(photos);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/photos/:id
// @desc    Get photo by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id).populate('user', ['name', 'avatar']);

    if (!photo) {
      return res.status(404).json({ msg: 'Photo not found' });
    }

    res.json(photo);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Photo not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/photos/:id
// @desc    Delete a photo
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);

    if (!photo) {
      return res.status(404).json({ msg: 'Photo not found' });
    }

    // Check user
    if (photo.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    // Delete file from filesystem
    fs.unlink(photo.path, async (err) => {
      if (err) {
        console.error('Error deleting file:', err);
      }
      
      // Delete from database
      await photo.remove();
      res.json({ msg: 'Photo removed' });
    });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Photo not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;