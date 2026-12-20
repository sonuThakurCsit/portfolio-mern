const express = require('express');
const {
  getProfile,
  updateProfile,
  uploadPhoto,
  uploadResume,
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getProfile);
router.put('/', protect, updateProfile);
router.post('/photo', protect, upload.single('photo'), uploadPhoto);
router.post('/resume', protect, upload.single('resume'), uploadResume);

module.exports = router;