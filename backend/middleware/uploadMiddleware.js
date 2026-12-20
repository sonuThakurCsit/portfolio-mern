const multer = require('multer');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const allowedDocTypes = ['application/pdf'];

  if (file.fieldname === 'photo' && allowedImageTypes.includes(file.mimetype)) {
    return cb(null, true);
  }
  if (file.fieldname === 'resume' && allowedDocTypes.includes(file.mimetype)) {
    return cb(null, true);
  }
  if (file.fieldname === 'image' && allowedImageTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  cb(new Error('Invalid file type. Only JPG/PNG/WEBP images and PDF resumes are allowed.'));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max
});

module.exports = upload;