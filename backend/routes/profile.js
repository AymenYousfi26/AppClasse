const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (['.pdf', '.docx'].includes(ext)) cb(null, true);
    else cb(new Error('Seuls PDF et DOCX sont acceptés'));
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// GET /api/profile/me
router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

// PUT /api/profile/me
router.put('/me', protect, async (req, res) => {
  try {
    const { nom, prenom, telephone, adresse, competences, experience, formation } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { nom, prenom, telephone, adresse, competences, experience, formation },
      { new: true, runValidators: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/profile/cv
router.post('/cv', protect, upload.single('cv'), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { cv: req.file.path },
      { new: true }
    ).select('-password');
    res.json({ message: 'CV uploadé avec succès', cv: user.cv });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
