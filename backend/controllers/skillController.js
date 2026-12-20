const Skill = require('../models/Skill');

// GET /api/skills (public)
const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, createdAt: -1 });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch skills', error: error.message });
  }
};

// POST /api/skills (admin)
const createSkill = async (req, res) => {
  try {
    const { name, category, level, order } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Skill name is required' });
    }

    const skill = await Skill.create({ name, category, level, order });
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create skill', error: error.message });
  }
};

// PUT /api/skills/:id (admin)
const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update skill', error: error.message });
  }
};

// DELETE /api/skills/:id (admin)
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found' });
    }
    res.json({ message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete skill', error: error.message });
  }
};

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };