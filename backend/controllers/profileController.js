const Profile = require('../models/Profile');
const cloudinary = require('../config/cloudinary');
const { uploadBufferToCloudinary } = require('../utils/uploadToCloudinary');

// GET /api/profile (public)
const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json(profile);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Failed to fetch profile', error: error.message });
  }
};

// PUT /api/profile (admin)
const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = new Profile();
    }

    const fields = [
      'fullName',
      'headline',
      'bio',
      'phone',
      'whatsappNumber',
      'whatsappMessage',
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        profile[field] = req.body[field];
      }
    });

    if (req.body.socialLinks) {
      profile.socialLinks = {
        ...(profile.socialLinks?.toObject ? profile.socialLinks.toObject() : profile.socialLinks),
        ...req.body.socialLinks,
      };
    }

    await profile.save();
    res.json({ message: 'Profile updated', profile });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Failed to update profile', error: error.message });
  }
};

// POST /api/profile/photo (admin, field: photo)
const uploadPhoto = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'Please select a photo file' });
    }

    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();

    if (profile.photoPublicId) {
      await cloudinary.uploader.destroy(profile.photoPublicId).catch(() => {});
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: 'mern-portfolio/profile',
      resource_type: 'image',
    });

    profile.photoUrl = result.secure_url;
    profile.photoPublicId = result.public_id;
    await profile.save();

    res.json({ message: 'Photo updated', photoUrl: profile.photoUrl, profile });
  } catch (error) {
    console.error('Photo upload error:', error);
    res.status(500).json({ message: 'Photo upload failed', error: error.message });
  }
};

// POST /api/profile/resume (admin, field: resume)
const uploadResume = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'Please select a PDF resume' });
    }

    let profile = await Profile.findOne();
    if (!profile) profile = new Profile();

    if (profile.resumePublicId) {
      await cloudinary.uploader
        .destroy(profile.resumePublicId, { resource_type: 'raw' })
        .catch(() => {});
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      folder: 'mern-portfolio/resume',
      resource_type: 'raw',
      public_id: `resume_${Date.now()}`,
    });

    profile.resumeUrl = result.secure_url;
    profile.resumePublicId = result.public_id;
    await profile.save();

    res.json({ message: 'Resume updated', resumeUrl: profile.resumeUrl, profile });
  } catch (error) {
    console.error('Resume upload error:', error);
    res.status(500).json({ message: 'Resume upload failed', error: error.message });
  }
};


module.exports = {
  getProfile,
  updateProfile,
  uploadPhoto,
  uploadResume,
};