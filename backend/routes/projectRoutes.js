const express = require('express');
const {
  getProjects,
  createProject,
  deleteProject,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/', getProjects);
router.post('/', protect, upload.single('image'), createProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;