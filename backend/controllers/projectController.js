const Project = require('../models/Project');
const cloudinary = require('../config/cloudinary');
const { uploadBufferToCloudinary } = require('../utils/uploadToCloudinary');

const parseTechStack = (techStack) => {
  if (!techStack) return [];
  if (Array.isArray(techStack)) return techStack.map((t) => t.trim()).filter(Boolean);
  return String(techStack)
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
};

// GET /api/projects (public)
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
};

// POST /api/projects (admin, optional field: image)
const createProject = async (req, res) => {
  try {
    const { title, description, techStack, liveUrl, githubUrl, featured } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    let imageUrl = '';
    let imagePublicId = '';

    if (req.file) {
      const result = await uploadBufferToCloudinary(req.file.buffer, {
        folder: 'mern-portfolio/projects',
        resource_type: 'image',
      });
      imageUrl = result.secure_url;
      imagePublicId = result.public_id;
    }

    const project = await Project.create({
      title,
      description,
      techStack: parseTechStack(techStack),
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || '',
      imageUrl,
      imagePublicId,
      featured: featured === true || featured === 'true',
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
};

// PUT /api/projects/:id (admin, optional field: image)
const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const { title, description, techStack, liveUrl, githubUrl, featured } = req.body;

    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (techStack !== undefined) project.techStack = parseTechStack(techStack);
    if (liveUrl !== undefined) project.liveUrl = liveUrl;
    if (githubUrl !== undefined) project.githubUrl = githubUrl;
    if (featured !== undefined) {
      project.featured = featured === true || featured === 'true';
    }

    if (req.file) {
      if (project.imagePublicId) {
        await cloudinary.uploader.destroy(project.imagePublicId);
      }
      const result = await uploadBufferToCloudinary(req.file.buffer, {
        folder: 'mern-portfolio/projects',
        resource_type: 'image',
      });
      project.imageUrl = result.secure_url;
      project.imagePublicId = result.public_id;
    }

    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update project', error: error.message });
  }
};

// DELETE /api/projects/:id (admin)
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.imagePublicId) {
      await cloudinary.uploader.destroy(project.imagePublicId);
    }

    await project.deleteOne();
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project', error: error.message });
  }
};

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};